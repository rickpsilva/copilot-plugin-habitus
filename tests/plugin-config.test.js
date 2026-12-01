const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const agentDirectory = path.join(root, 'agents');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const agentFiles = fs.readdirSync(agentDirectory).filter((file) => file.endsWith('.agent.md'));

test('orchestrator delegates to declared agent names', () => {
  const names = agentFiles.map((file) => {
    const match = read(`agents/${file}`).match(/^name:\s*"([^"]+)"$/m);
    assert.ok(match, `${file} must declare a name`);
    return match[1];
  });
  assert.equal(new Set(names).size, names.length, 'agent names must be unique');

  const orchestrator = read('agents/orchestrator.agent.md');
  const match = orchestrator.match(/^agents:\s*(\[.*\])$/m);
  assert.ok(match, 'orchestrator must declare its delegated agents');
  const delegates = JSON.parse(match[1]);
  assert.deepEqual([...delegates].sort(), names.filter((name) => name !== 'Orchestrator').sort());
  for (const delegate of delegates) {
    assert.ok(names.includes(delegate), `unknown agent: ${delegate}`);
    assert.ok(read('skills/pipeline-orchestration/SKILL.md').includes(`\`${delegate}\``));
  }
});

test('orchestrator has a bounded fallback when subagents return no usable output', () => {
  const orchestrator = read('agents/orchestrator.agent.md');
  assert.match(orchestrator, /retry once/i);
  assert.match(orchestrator, /orchestrator fallback/i);
  assert.match(orchestrator, /empty, intent-only, incomplete, or tool-error responses/i);
  assert.doesNotMatch(orchestrator, /DO NOT silently absorb a stage's work yourself/);
  assert.doesNotMatch(orchestrator, /DO NOT skip a stage or reorder the pipeline\./);
});

test('orchestrator selects only the workflow stages needed for the request', () => {
  const orchestrator = read('agents/orchestrator.agent.md');
  assert.match(orchestrator, /Workflow Selection/);
  assert.match(orchestrator, /For an isolated bug/);
  assert.match(orchestrator, /For a backend-only request/);
  assert.match(orchestrator, /For requirements-only or design-only requests/);
  assert.doesNotMatch(orchestrator, /You run the 5-stage pipeline in strict order/);
});

test('agents explicitly reference existing skills', () => {
  for (const file of agentFiles) {
    const agent = read(`agents/${file}`);
    const match = agent.match(/^skills:\s*\[([^\]]*)\]$/m);
    assert.ok(match, `${file} must declare its skills in frontmatter`);
    for (const skill of match[1].split(',').map((value) => value.trim())) {
      assert.ok(fs.existsSync(path.join(root, 'skills', skill, 'SKILL.md')), `${file}: unknown skill ${skill}`);
    }
  }
});

test('plugin does not ship an MCP config that the runtime rejects', () => {
  assert.ok(!fs.existsSync(path.join(root, '.mcp.json')));
  assert.equal(JSON.parse(read('plugin.json')).mcpServers, undefined);
});

test('agents avoid the search alias that exposes the reserved file_search tool', () => {
  for (const file of agentFiles) {
    const tools = read(`agents/${file}`).match(/^tools:\s*\[([^\]]*)\]$/m)[1].split(',').map((value) => value.trim());
    assert.ok(!tools.includes('search'), `${file} must list search tools explicitly`);
    assert.ok(!tools.includes('search/fileSearch'), `${file} must not use fileSearch`);
  }
});

test('agents and skills use paths relative to the Habitus repository root', () => {
  const files = [
    ...agentFiles.map((file) => `agents/${file}`),
    ...fs.readdirSync(path.join(root, 'skills')).map((name) => `skills/${name}/SKILL.md`),
  ];
  for (const file of files) {
    assert.doesNotMatch(read(file), /habitus\/(src|docs|tests|tools|README)/, `${file} uses a habitus/ path prefix`);
  }
  assert.doesNotMatch(read('.github/copilot-instructions.md'), /habitus\/(src|docs|tests|tools)/);
});

test('requirements agent can execute validation', () => {
  assert.match(read('agents/requirements-architect.agent.md'), /^tools:.*\bexecute\b/m);
});
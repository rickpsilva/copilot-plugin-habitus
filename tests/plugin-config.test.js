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

test('agent MCP tool namespaces match configured servers', () => {
  const servers = JSON.parse(read('.mcp.json')).servers;
  for (const file of agentFiles) {
    const tools = read(`agents/${file}`).match(/^tools:\s*\[([^\]]*)\]$/m);
    assert.ok(tools, `${file} must declare tools`);
    for (const tool of tools[1].split(',').map((value) => value.trim())) {
      if (tool.endsWith('/*')) {
        const server = tool.slice(0, -2);
        assert.ok(Object.hasOwn(servers, server), `${file}: unknown MCP server ${server}`);
      }
    }
  }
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
});

test('requirements agent can execute validation', () => {
  assert.match(read('agents/requirements-architect.agent.md'), /^tools:.*\bexecute\b/m);
});
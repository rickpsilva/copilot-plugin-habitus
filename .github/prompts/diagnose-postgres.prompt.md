---
description: "Diagnose PostgreSQL issues for the Habitus local/dev setup using docker compose, app settings, and migration state."
agent: "Bug Hunter"
---

# Diagnose PostgreSQL

Goal: identify why the Habitus API cannot read/write PostgreSQL and propose the smallest safe fix.

Checklist:

1. Confirm the PostgreSQL container/service is healthy.
2. Compare connection strings across compose file and app settings.
3. Validate DB credentials, host, and exposed port.
4. Check migration status and pending migrations.
5. Check API startup logs for DB-specific errors.
6. Propose the minimal fix and verification commands.

Output format:

1. Root cause hypothesis.
2. Exact evidence.
3. Fix steps.
4. Validation commands.

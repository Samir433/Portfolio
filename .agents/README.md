# Agent instructions and documentation maintenance

## Entry points

- Start with the repository-root `AGENTS.md`; it is the shared source of project conventions and validation guidance.
- `.agents/AGENTS.md` defines documentation updates required as part of a change.
- Claude Code uses `CLAUDE.md`. The additional `.claude.md` file points Claude-oriented tools to the same shared instructions.
- GitHub Copilot uses `.github/copilot-instructions.md`.
- Keep tool-specific files brief and point them to the shared instructions rather than maintaining competing copies.

import type { ProductDocs } from '../types';

export const dotagenDocs: ProductDocs = {
  productId: 'dotagen',
  groups: [
    {
      label: 'Getting Started',
      pages: [
        {
          slug: 'quick-start',
          title: 'Quick Start',
          lead: 'Stop rewriting the same instructions for every AI coding tool. Define your sub-agents and skills once in Markdown inside `.dotagen/`, and `dotagen` keeps all 8 platforms in sync automatically.',
          blocks: [
            { type: 'h2', id: 'why', text: 'Why dotagen?' },
            {
              type: 'p',
              text: 'If you switch between tools like Claude Code, Cursor, Codex, or Gemini CLI, you usually end up copying and tweaking config files in multiple folders. `dotagen` gives you **one source of truth** and handles the formatting and symlinks for you.',
            },
            {
              type: 'table',
              headers: ['Common headache', 'How dotagen helps'],
              rows: [
                ['Rewriting rules for each editor or CLI', 'Write once in Markdown; `dotagen` renders each platform format'],
                ['Drifting config folders across tools', 'Manage everything in a single `.dotagen/` directory'],
                ['Manual setup when trying a new tool', 'Run `dotagen sync` and every configured target updates together'],
                ['Not knowing what is actually active', 'Run `dotagen status` to see synced, outdated, missing, or broken links'],
              ],
            },
            { type: 'h2', id: 'installation', text: '1. Install dotagen' },
            {
              type: 'p',
              text: 'On **Linux or macOS** (amd64 / arm64), run the one-line installer. It detects your OS and architecture and installs to `/usr/local/bin` (falling back to `~/.local/bin` if needed).',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Linux & macOS',
              code: 'curl -fsSL https://raw.githubusercontent.com/enolalab/dotagen/main/install.sh | sh',
            },
            {
              type: 'p',
              text: 'Prefer Go? With **Go 1.26+**, you can install directly from source:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Install with Go',
              code: 'go install github.com/enolalabs/dotagen/cmd/dotagen@latest',
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Updating later',
              text: 'Run `dotagen update` anytime to check for the latest release and update the binary in place.',
            },
            { type: 'h2', id: 'first-sync', text: '2. Your first sync (3 minutes)' },
            {
              type: 'ol',
              items: [
                '**Initialize**: run `dotagen init` in your project (or home directory) to create `.dotagen/` with 847 built-in skills from 62 vendors and 203 built-in agents.',
                '**Choose what to enable**: open `.dotagen/config.yaml`. Every built-in skill starts disabled (`targets: []`), so nothing is injected until you opt in.',
                '**Sync**: run `dotagen sync` to render the files and create symlinks for each enabled platform.',
                '**Verify**: run `dotagen status` to confirm everything is green and linked properly.',
              ],
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Folder created by dotagen init',
              code: `.dotagen/
├── config.yaml       # Choose your platforms and active skills/agents
├── agents/           # Your custom agent Markdown files
├── skills/           # 847 built-in skill directories (disabled by default)
├── .generated/       # Rendered platform outputs (git-ignored)
└── .gitignore`,
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Run your first workflow',
              code: `dotagen init
dotagen sync
dotagen status`,
            },
            { type: 'h2', id: 'status-guide', text: 'Understanding status icons' },
            {
              type: 'table',
              headers: ['Status', 'What it means', 'What to do'],
              rows: [
                ['synced', 'Up to date and linked correctly', 'Nothing — ready to use'],
                ['out-of-date', 'Your Markdown source changed since the last sync', 'Run `dotagen sync`'],
                ['missing', 'Enabled in config, not yet created on disk', 'Run `dotagen sync`'],
                ['broken', 'Symlink points to a missing or moved target', 'Run `dotagen sync` (or Fix Broken in `dotagen serve`)'],
              ],
            },
            { type: 'h2', id: 'platforms', text: 'Supported Platforms' },
            {
              type: 'table',
              headers: ['Platform', 'ID (for config.yaml)', 'Agent Path', 'Skill Path'],
              rows: [
                ['Antigravity', 'antigravity', '.agents/{name}.md', '.agent/skills/{name}/'],
                ['Claude Code', 'claude-code', '.claude/agents/{name}.md', '.claude/skills/{name}/'],
                ['Codex', 'codex', '.codex/agents/{name}.md', '.agents/skills/{name}/'],
                ['Cursor', 'cursor', '.cursor/rules/{name}.mdc', '.cursor/skills/{name}/'],
                ['Gemini CLI', 'gemini-cli', '.gemini/agents/{name}.md', '.gemini/skills/{name}/'],
                ['GitHub Copilot', 'github-copilot', '.github/agents/{name}.md', '.github/skills/{name}/'],
                ['OpenCode', 'opencode', '.config/opencode/agents/{name}.md', '.opencode/skills/{name}/'],
                ['Windsurf', 'windsurf', '.windsurf/rules/{name}.md', '.windsurf/skills/{name}/'],
              ],
            },
          ],
        },
        {
          slug: 'configuration',
          title: 'Configuration',
          lead: 'A short guide to enabling skills, targeting specific editors, and writing your own reusable agents and skills.',
          blocks: [
            { type: 'h2', id: 'config-yaml', text: 'Editing .dotagen/config.yaml' },
            {
              type: 'p',
              text: 'List the platforms you use under `targets`, then decide where each agent or skill should be active. Setting `targets: []` keeps a skill installed without cluttering any tool.',
            },
            {
              type: 'code',
              lang: 'yaml',
              title: '.dotagen/config.yaml',
              code: `# Platforms you use day to day
targets:
  - claude-code
  - cursor
  - gemini-cli
  - opencode

agents:
  # Enable custom or built-in agents here

skills:
  dotagent-anthropics-pdf:
    targets: all                    # Active on all listed platforms
  dotagent-openai-doc:
    targets: all
  dotagent-microsoft-csharp:
    targets:
      - claude-code                 # Active on Claude Code only`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Quick tip',
              text: 'Use `disabled: true` on any entry if you want to pause an agent or skill temporarily without deleting its target list.',
            },
            { type: 'h2', id: 'custom-agent', text: 'Writing a Custom Agent' },
            {
              type: 'p',
              text: 'Create a Markdown file inside `.dotagen/agents/`. Frontmatter is optional — when provided, `description` is used by platform adapters that support it.',
            },
            {
              type: 'code',
              lang: 'markdown',
              title: '.dotagen/agents/reviewer.md',
              code: `---
description: Careful code reviewer focusing on correctness and tests
category: engineering
---

# Code Reviewer

Review the diff and flag bugs, missing edge cases, and unclear naming.`,
            },
            { type: 'h2', id: 'custom-skill', text: 'Writing a Custom Skill' },
            {
              type: 'p',
              text: 'Skills live in their own folder with a required `SKILL.md` file. You can also include optional `references/` and `examples/` subdirectories to keep instructions clean and modular.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Scaffold a new skill',
              code: 'dotagen skill create my-skill',
            },
            {
              type: 'code',
              lang: 'markdown',
              title: '.dotagen/skills/my-skill/SKILL.md',
              code: `---
name: my-skill
description: Short summary of when to use this skill
category: engineering
---

# My Skill

Step-by-step instructions for the agent...`,
            },
            { type: 'h2', id: 'naming', text: 'Built-in Skill Naming' },
            {
              type: 'ul',
              items: [
                'Directory name: `dotagent-{vendor}-{skill-name}/`',
                'Frontmatter name: `dotagent:{vendor}:{skill-name}`',
                'Example: `dotagent-anthropics-pdf/` maps to `dotagent:anthropics:pdf`',
              ],
            },
          ],
        },
      ],
    },
    {
      label: 'Guides & Reference',
      pages: [
        {
          slug: 'cli-reference',
          title: 'CLI & MCP Reference',
          lead: 'Every `dotagen` command at a glance, plus how to keep your context window light with the built-in MCP server.',
          blocks: [
            { type: 'h2', id: 'commands', text: 'CLI Commands' },
            {
              type: 'table',
              headers: ['Command', 'What it does'],
              rows: [
                ['dotagen init', 'Create `.dotagen/` with 847 built-in skills (all disabled until you opt in)'],
                ['dotagen sync [target]', 'Render and symlink agents & skills for all platforms or just one'],
                ['dotagen status', 'Inspect sync state across every platform'],
                ['dotagen clean', 'Remove generated outputs and symlinks (keeps your source files)'],
                ['dotagen skill list', 'List available skills with their category and enabled targets'],
                ['dotagen skill create <name>', 'Scaffold a new skill folder with `SKILL.md`'],
                ['dotagen skill delete <name>', 'Delete a skill folder and remove it from `config.yaml`'],
                ['dotagen serve', 'Launch the local web dashboard at `http://localhost:7890`'],
                ['dotagen mcp', 'Start the stdio MCP server for on-demand discovery'],
                ['dotagen update', 'Update `dotagen` to the latest release'],
                ['dotagen version', 'Print the installed version'],
              ],
            },
            { type: 'h2', id: 'dashboard', text: 'Web Dashboard' },
            {
              type: 'p',
              text: 'If you prefer clicking over editing YAML, run `dotagen serve` to open a local matrix view where you can toggle agents and skills across platforms, filter by category/vendor, preview rendered output, and fix broken symlinks.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Dashboard options',
              code: `dotagen serve                 # Starts at http://localhost:7890
dotagen serve --port 8080     # Use a different port
dotagen serve --open=false    # Don't open the browser automatically`,
            },
            { type: 'h2', id: 'mcp-server', text: 'Lazy Loading with MCP' },
            {
              type: 'p',
              text: 'Loading hundreds of skills into a prompt wastes tokens. `dotagen mcp` exposes a tiny stdio MCP server (~464 tokens upfront) so your agent searches and fetches only the skill or agent it actually needs.',
            },
            {
              type: 'code',
              lang: 'json',
              title: 'Add to your MCP config',
              code: `{
  "mcpServers": {
    "dotagen": {
      "command": "dotagen",
      "args": ["mcp"]
    }
  }
}`,
            },
            {
              type: 'ul',
              items: [
                '`search_skills` / `get_skill` — find and load one `SKILL.md` (plus its `references/` list) on demand',
                '`search_agents` / `get_agent` — find and load one sub-agent definition on demand',
                '`enable_item` — enable a skill or agent on a platform (or `all`) and create its symlink',
              ],
            },
          ],
        },
        {
          slug: 'rest-api',
          title: 'Dashboard REST API',
          lead: 'Everything the local `dotagen serve` dashboard does is powered by a straightforward REST API you can script directly.',
          blocks: [
            { type: 'h2', id: 'endpoints', text: 'Endpoints' },
            {
              type: 'table',
              headers: ['Method', 'Endpoint', 'Description'],
              rows: [
                ['GET / PUT', '/api/config', 'Read or update `.dotagen/config.yaml`'],
                ['GET / POST', '/api/agents', 'List all agents or create a new one'],
                ['GET / PUT / DELETE', '/api/agents/{name}', 'Inspect, update, or delete an agent'],
                ['GET / POST', '/api/skills', 'List all skills or create a new one'],
                ['GET / PUT / DELETE', '/api/skills/{name}', 'Inspect, update, or delete a skill'],
                ['GET', '/api/targets', 'List available target platforms'],
                ['GET', '/api/preview/{agent}/{target}', 'Preview rendered output for one platform'],
                ['POST', '/api/sync', 'Trigger a full sync across all targets'],
                ['POST', '/api/sync/{target}', 'Trigger sync for a single platform'],
                ['POST', '/api/clean', 'Remove generated outputs and symlinks'],
                ['GET', '/api/status', 'Fetch overall sync and symlink health'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

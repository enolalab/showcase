import type { ProductDocs } from '../types';

export const linearCliDocs: ProductDocs = {
  productId: 'linear-cli',
  groups: [
    {
      label: 'Getting Started',
      pages: [
        {
          slug: 'quick-start',
          title: 'Quick Start',
          lead: 'Use Linear from any terminal, shell script, or AI agent. Every command is stateless, non-interactive, and returns predictable JSON with clear exit codes.',
          blocks: [
            { type: 'h2', id: 'why', text: 'Why a CLI instead of MCP?' },
            {
              type: 'table',
              headers: ['Aspect', 'Linear MCP', 'linear-cli'],
              rows: [
                ['Connection', 'Persistent (stdio/SSE)', 'Stateless per command'],
                ['Setup overhead', 'Handshake + negotiation', 'Zero — run a command'],
                ['Compatibility', 'MCP clients only', 'Any shell, CI job, or agent'],
                ['Composability', 'Limited', 'Pipes, `xargs`, `jq`, scripts'],
                ['Debugging', 'Harder to replay', 'Copy and run directly in terminal'],
              ],
            },
            { type: 'h2', id: 'install', text: '1. Install' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Install with Go',
              code: 'go install github.com/enolalab/linear-cli@latest',
            },
            {
              type: 'p',
              text: 'Prefer a pre-built binary? Download one from GitHub Releases (`github.com/enolalab/linear-cli/releases`).',
            },
            { type: 'h2', id: 'setup', text: '2. Connect your Linear account' },
            {
              type: 'p',
              text: 'Grab a personal API key from **Linear Settings → API**. Credentials are resolved in this order: `--api-key` flag > `LINEAR_API_KEY` env var > `~/.config/linear-cli/config.yaml`.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Verify setup in 60 seconds',
              code: `export LINEAR_API_KEY=lin_api_xxxxx

linear-cli auth whoami
linear-cli team list
linear-cli issue list --team ENG --limit 5
linear-cli issue get ENG-123`,
            },
            { type: 'h2', id: 'workflow', text: 'Example: AI Agent Workflow' },
            {
              type: 'p',
              text: 'Because each command is atomic and returns JSON, an agent can chain simple calls to manage a sprint:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Create tasks in the Engineering team',
              code: `linear-cli team list                          # Find the team key
linear-cli cycle list --team ENG              # Inspect the active cycle
linear-cli status list --team ENG             # Check valid workflow states
linear-cli issue create --title "Fix login bug" --team ENG`,
            },
            { type: 'h2', id: 'exit-codes', text: 'Output Format & Exit Codes' },
            {
              type: 'p',
              text: 'Success responses return `{ "success": true, "data": ..., "pagination": ... }`. Errors return `{ "success": false, "error": { "code", "message" } }`. Pass `--pretty` when reading output yourself.',
            },
            {
              type: 'table',
              headers: ['Code', 'Meaning', 'Common cause'],
              rows: [
                ['0', 'Success', 'Operation completed'],
                ['1', 'General error', 'Unexpected error'],
                ['2', 'Usage error', 'Missing or invalid flag'],
                ['3', 'Auth error', 'Missing or invalid API key'],
                ['4', 'Not found', 'Issue, team, or ID does not exist'],
                ['5', 'Rate limited', 'API quota exceeded — retry later'],
                ['6', 'Network error', 'Connection failure'],
                ['7', 'Permission denied', 'API key lacks access to resource'],
              ],
            },
          ],
        },
        {
          slug: 'configuration',
          title: 'Configuration & Pagination',
          lead: 'Save defaults so you type less, and iterate large lists cleanly with cursor pagination.',
          blocks: [
            { type: 'h2', id: 'config-file', text: 'Config file' },
            {
              type: 'p',
              text: 'Settings live in `~/.config/linear-cli/config.yaml`. Running `linear-cli config list` automatically redacts your API key.',
            },
            {
              type: 'table',
              headers: ['Key', 'Description', 'Example'],
              rows: [
                ['api_key', 'Linear personal API key', 'lin_api_xxxxx'],
                ['default_team', 'Skip `--team` on every command', 'ENG'],
              ],
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Set a default team & paginate',
              code: `linear-cli config set default_team ENG

# First page
linear-cli issue list --limit 10

# Next page (use pagination.endCursor from the previous output)
linear-cli issue list --limit 10 --cursor "abc123"`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Helpful filter tip',
              text: 'Use `--assignee me` to query your own work, e.g. `linear-cli issue list --assignee me --status "In Progress"`.',
            },
          ],
        },
      ],
    },
    {
      label: 'Reference',
      pages: [
        {
          slug: 'command-reference',
          title: 'Command Reference',
          lead: 'Quick lookup of all commands and flags grouped by resource.',
          blocks: [
            { type: 'h2', id: 'auth-config', text: 'Auth & Config' },
            {
              type: 'table',
              headers: ['Command', 'Description'],
              rows: [
                ['auth login --token <key>', 'Save your API key to config'],
                ['auth whoami', 'Show the authenticated Linear user'],
                ['config set <key> <value>', 'Save a config key'],
                ['config get <key>', 'Read a config key'],
                ['config list', 'List all keys (API key redacted)'],
              ],
            },
            { type: 'h2', id: 'issues-comments', text: 'Issues & Comments' },
            {
              type: 'table',
              headers: ['Command', 'Key Flags'],
              rows: [
                ['issue list', '--team, --assignee, --status, --priority, --label, --limit, --cursor'],
                ['issue get <ID>', 'Identifier such as `ENG-123`'],
                ['issue create', '--title (req), --team, --description, --description-file, --priority, --assignee, --label, --estimate, --cycle, --project'],
                ['issue update <ID>', '--title, --status, --priority, --assignee, --label, --description, --description-file'],
                ['issue search <query>', '--limit'],
                ['comment list', '--issue (required)'],
                ['comment create', '--issue (req), --body or --body-file'],
              ],
            },
            { type: 'h2', id: 'org-workflow', text: 'Teams, Users, Status & Labels' },
            {
              type: 'table',
              headers: ['Command', 'Key Flags'],
              rows: [
                ['team list / team get <key>', '--limit, --cursor'],
                ['user list / user get <id> / user me', '--limit, --cursor'],
                ['status list / status get <id>', '--team (required for list)'],
                ['label list / label create', '--team, --name (req), --color'],
              ],
            },
            { type: 'h2', id: 'planning-docs', text: 'Projects, Cycles, Docs & Attachments' },
            {
              type: 'table',
              headers: ['Command', 'Key Flags'],
              rows: [
                ['project list / get / create / update', '--team, --limit, --cursor, --name, --description, --description-file, --state'],
                ['cycle list / cycle get <id>', '--team (required for list), --limit, --cursor'],
                ['doc list / get / search', '--limit, --cursor'],
                ['attachment upload', '--issue (req), --file (req), --title'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

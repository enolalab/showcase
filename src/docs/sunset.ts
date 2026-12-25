import type { ProductDocs } from '../types';

export const sunsetDocs: ProductDocs = {
  productId: 'sunset',
  groups: [
    {
      label: 'Getting Started',
      pages: [
        {
          slug: 'quick-start',
          title: 'Quick Start',
          lead: 'Turn any Go, JavaScript, TypeScript, or Python codebase into clean, structured Markdown docs powered by Tree-sitter — great for onboarding, docs, and AI context.',
          blocks: [
            { type: 'h2', id: 'what-it-does', text: 'What Sunset does for you' },
            {
              type: 'ul',
              items: [
                '**Accurate parsing**: uses Tree-sitter concrete syntax trees (CST) instead of fragile regexes.',
                '**Structured Markdown**: writes YAML frontmatter plus functions, types, imports, and docstrings for each file.',
                '**Fast incremental updates**: caches SHA-256 hashes so unchanged files are skipped on re-runs.',
                '**Two detail levels**: choose `summary` for a clean overview or `full` for the entire syntax tree.',
              ],
            },
            { type: 'h2', id: 'install', text: '1. Choose how to install' },
            {
              type: 'callout',
              tone: 'warning',
              title: 'Stable vs draft releases',
              text: 'Use the public **v1.0.0** release from GitHub Releases (`github.com/enolalabs/sunset/releases`) for stable installs. `v1.0.1` is a draft-validation build and not a public install source. Note that SHA-256 checksums verify file integrity but do not authenticate the publisher.',
            },
            {
              type: 'p',
              text: 'To follow the `main` branch for development, clone and install with Go:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Install from source',
              code: `git clone https://github.com/enolalabs/sunset.git
cd sunset
go install ./cmd/sunset
sunset version`,
            },
            { type: 'h2', id: 'first-run', text: '2. Parse your first project' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Common workflows',
              code: `# Parse the current directory (summary mode)
sunset parse .

# Skip test files
sunset parse . --exclude "*_test.go,*.test.ts"

# Re-parse only files that changed
sunset update

# Dump the full concrete syntax tree
sunset parse . --detail full

# Remove generated docs and cache
sunset clean`,
            },
            { type: 'h2', id: 'output', text: 'What you get' },
            {
              type: 'p',
              text: 'Sunset writes everything under `.sunset/` so it stays neatly separated from your source code:',
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Generated output folder',
              code: `your-project/
└── .sunset/
    ├── output/
    │   ├── index.md              # Project overview
    │   └── files/
    │       ├── main.go.md        # Per-file structured docs
    │       ├── handler_user.go.md
    │       └── utils_helper.py.md
    └── cache/
        └── cache.json            # File hashes for incremental runs`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Tip: parse vs update',
              text: 'Run `sunset parse` the first time (or when changing flags like `--detail` or `--exclude`). For day-to-day edits, run `sunset update` to re-parse only changed files.',
            },
          ],
        },
        {
          slug: 'languages',
          title: 'Supported Languages',
          lead: 'Four languages work out of the box, with automatic docstring extraction and YAML frontmatter.',
          blocks: [
            { type: 'h2', id: 'matrix', text: 'Language Matrix' },
            {
              type: 'table',
              headers: ['Language', 'Extensions', 'Docstring Style'],
              rows: [
                ['Go', '.go', '// Comment above declarations'],
                ['JavaScript', '.js, .jsx', '/** JSDoc */'],
                ['TypeScript', '.ts, .tsx', '/** JSDoc */'],
                ['Python', '.py', '"""docstring""" inside body'],
              ],
            },
            { type: 'h2', id: 'sample-output', text: 'Sample per-file output' },
            {
              type: 'code',
              lang: 'yaml',
              title: '.sunset/output/files/main.go.md (frontmatter)',
              code: `---
file: main.go
language: go
package: main
lines: 28
function_count: 2
type_count: 0
import_count: 3
tags:
  - has-functions
  - has-imports
---`,
            },
            {
              type: 'p',
              text: 'Below the frontmatter, Sunset renders readable Markdown sections for **Functions** (signature, line range, docstring), **Types**, and **Imports**.',
            },
          ],
        },
      ],
    },
    {
      label: 'Reference',
      pages: [
        {
          slug: 'cli-reference',
          title: 'CLI Reference',
          lead: 'All commands and flags supported by `sunset`.',
          blocks: [
            { type: 'h2', id: 'commands', text: 'Commands' },
            {
              type: 'table',
              headers: ['Command', 'Description'],
              rows: [
                ['sunset parse <path>', 'Parse source files and generate Markdown docs'],
                ['sunset update [path]', 'Incrementally re-parse only modified files'],
                ['sunset languages', 'Print the list of supported languages'],
                ['sunset version', 'Print the installed version'],
                ['sunset clean [path]', 'Delete `.sunset/` cache and output'],
              ],
            },
            { type: 'h2', id: 'flags', text: 'Parse Flags' },
            {
              type: 'table',
              headers: ['Flag', 'Default', 'Description'],
              rows: [
                ['--output', '<path>/.sunset/output', 'Custom directory for generated Markdown'],
                ['--detail', 'summary', 'Use `summary` for docs or `full` for full CST output'],
                ['--exclude', '—', 'Comma-separated glob patterns to ignore'],
                ['--concurrency', 'NumCPU', 'Number of parallel parser workers'],
                ['--max-depth', '0 (unlimited)', 'Maximum tree depth when using `--detail full`'],
                ['--no-cache', 'false', 'Ignore cached hashes and re-parse every file'],
                ['--quiet', 'false', 'Hide progress messages and print errors only'],
              ],
            },
          ],
        },
        {
          slug: 'go-library',
          title: 'Go Library',
          lead: 'Want to inspect syntax trees inside your own Go tool? Import `github.com/enolalabs/sunset/pkg/sunset` directly.',
          blocks: [
            { type: 'h2', id: 'example', text: 'Parse and walk a file' },
            {
              type: 'code',
              lang: 'go',
              title: 'main.go',
              code: `package main

import (
    "fmt"
    "github.com/enolalabs/sunset/pkg/sunset"
)

func main() {
    result, err := sunset.ParseFile("main.go")
    if err != nil {
        panic(err)
    }
    defer result.Close()

    root := result.Tree.RootNode()
    fmt.Printf("Language: %s\\n", result.Language)
    fmt.Printf("Root: %s (%d children)\\n", root.Type(), root.ChildCount())

    result.Tree.Walk(func(node *sunset.Node, depth int) bool {
        if node.Type() == "function_declaration" {
            pos := node.Position()
            fmt.Printf("Function at %d:%d\\n", pos.Row, pos.Column)
        }
        return true
    })
}`,
            },
          ],
        },
      ],
    },
  ],
};

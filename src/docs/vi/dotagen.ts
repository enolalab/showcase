import type { ProductDocs } from '../../types';

export const dotagenDocsVi: ProductDocs = {
  productId: 'dotagen',
  groups: [
    {
      label: 'Bắt đầu',
      pages: [
        {
          slug: 'quick-start',
          title: 'Bắt đầu nhanh',
          lead: 'Không cần viết lại cùng một bộ hướng dẫn cho từng công cụ AI coding. Định nghĩa sub-agent và skill một lần bằng Markdown trong `.dotagen/`, `dotagen` sẽ tự động đồng bộ sang cả 8 nền tảng.',
          blocks: [
            { type: 'h2', id: 'why', text: 'Tại sao nên dùng dotagen?' },
            {
              type: 'p',
              text: 'Nếu bạn thường chuyển đổi giữa Claude Code, Cursor, Codex hay Gemini CLI, bạn dễ phải sao chép và chỉnh sửa cấu hình ở nhiều thư mục khác nhau. `dotagen` tạo ra **một nguồn chân lý duy nhất** và tự xử lý định dạng lẫn symlink.',
            },
            {
              type: 'table',
              headers: ['Vấn đề thường gặp', 'Cách dotagen giải quyết'],
              rows: [
                ['Viết lại cùng một rule cho từng IDE/CLI', 'Viết một lần bằng Markdown; `dotagen` tự render theo từng nền tảng'],
                ['Cấu hình bị lệch giữa các công cụ', 'Quản lý tập trung tại một thư mục `.dotagen/` duy nhất'],
                ['Cài đặt lại thủ công khi đổi công cụ', 'Chạy `dotagen sync` để cập nhật tất cả nền tảng cùng lúc'],
                ['Không rõ agent/skill nào đang hoạt động', 'Chạy `dotagen status` để xem chi tiết trạng thái symlink'],
              ],
            },
            { type: 'h2', id: 'installation', text: '1. Cài đặt dotagen' },
            {
              type: 'p',
              text: 'Trên **Linux hoặc macOS** (amd64 / arm64), dùng lệnh cài nhanh. Script tự nhận diện hệ điều hành và cài vào `/usr/local/bin` (hoặc `~/.local/bin`).',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Linux & macOS',
              code: 'curl -fsSL https://raw.githubusercontent.com/enolalab/dotagen/main/install.sh | sh',
            },
            {
              type: 'p',
              text: 'Hoặc cài bằng **Go 1.26+** từ mã nguồn:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Cài bằng Go',
              code: 'go install github.com/enolalabs/dotagen/cmd/dotagen@latest',
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Cập nhật phiên bản mới',
              text: 'Chạy `dotagen update` bất cứ lúc nào để kiểm tra bản mới nhất và tự cập nhật tại chỗ.',
            },
            { type: 'h2', id: 'first-sync', text: '2. Đồng bộ lần đầu (3 phút)' },
            {
              type: 'ol',
              items: [
                '**Khởi tạo**: chạy `dotagen init` để tạo thư mục `.dotagen/` kèm 847 skill dựng sẵn (từ 62 vendor) và 203 agent. Mặc định mọi skill đều tắt (`targets: []`).',
                '**Chọn mục muốn bật**: mở `.dotagen/config.yaml` và điền `targets` cho những skill/agent bạn muốn dùng.',
                '**Đồng bộ**: chạy `dotagen sync` để render file và tạo symlink cho từng nền tảng đã bật.',
                '**Kiểm tra**: chạy `dotagen status` để xác nhận tất cả đã được liên kết đúng.',
              ],
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Cấu trúc thư mục .dotagen/',
              code: `.dotagen/
├── config.yaml       # Chọn nền tảng và bật/tắt skill, agent
├── agents/           # Định nghĩa agent tùy chỉnh của bạn
├── skills/           # 847 skill dựng sẵn (tắt mặc định)
├── .generated/       # File đã render (git-ignored)
└── .gitignore`,
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Workflow cơ bản',
              code: `dotagen init
dotagen sync
dotagen status`,
            },
            { type: 'h2', id: 'status-guide', text: 'Ý nghĩa các trạng thái' },
            {
              type: 'table',
              headers: ['Trạng thái', 'Ý nghĩa', 'Cách xử lý'],
              rows: [
                ['synced', 'Đã đồng bộ và liên kết chính xác', 'Không cần làm gì thêm'],
                ['out-of-date', 'File nguồn đã thay đổi sau lần sync trước', 'Chạy `dotagen sync`'],
                ['missing', 'Đã bật trong config nhưng chưa có file trên đĩa', 'Chạy `dotagen sync`'],
                ['broken', 'Symlink trỏ đến đường dẫn không còn tồn tại', 'Chạy `dotagen sync` (hoặc Fix Broken trong `dotagen serve`)'],
              ],
            },
            { type: 'h2', id: 'platforms', text: 'Nền tảng hỗ trợ' },
            {
              type: 'table',
              headers: ['Nền tảng', 'ID (trong config.yaml)', 'Đường dẫn Agent', 'Đường dẫn Skill'],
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
          title: 'Cấu hình',
          lead: 'Hướng dẫn ngắn gọn cách bật skill, chọn nền tảng đích và tự viết agent/skill dùng lại.',
          blocks: [
            { type: 'h2', id: 'config-yaml', text: 'Chỉnh sửa .dotagen/config.yaml' },
            {
              type: 'p',
              text: 'Liệt kê các nền tảng bạn sử dụng trong `targets`, sau đó chọn nơi áp dụng cho từng agent hoặc skill. Để `targets: []` nếu bạn muốn giữ skill lại mà chưa kích hoạt.',
            },
            {
              type: 'code',
              lang: 'yaml',
              title: '.dotagen/config.yaml',
              code: `# Các nền tảng bạn đang dùng
targets:
  - claude-code
  - cursor
  - gemini-cli
  - opencode

agents:
  # Bật agent dựng sẵn hoặc tùy chỉnh tại đây

skills:
  dotagent-anthropics-pdf:
    targets: all                    # Áp dụng cho tất cả nền tảng
  dotagent-openai-doc:
    targets: all
  dotagent-microsoft-csharp:
    targets:
      - claude-code                 # Chỉ bật trên Claude Code`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Mẹo nhanh',
              text: 'Thêm `disabled: true` nếu muốn tạm tắt một agent hoặc skill mà không phải xóa danh sách `targets`.',
            },
            { type: 'h2', id: 'custom-agent', text: 'Viết agent tùy chỉnh' },
            {
              type: 'p',
              text: 'Tạo một file Markdown trong `.dotagen/agents/`. Phần frontmatter là tùy chọn — nếu có, trường `description` sẽ được các adapter hỗ trợ sử dụng.',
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
            { type: 'h2', id: 'custom-skill', text: 'Viết skill tùy chỉnh' },
            {
              type: 'p',
              text: 'Mỗi skill nằm trong một thư mục riêng với file bắt buộc `SKILL.md`. Bạn có thể thêm thư mục `references/` hoặc `examples/` để tài liệu gọn gàng hơn.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Tạo khung skill mới',
              code: 'dotagen skill create my-skill',
            },
            { type: 'h2', id: 'naming', text: 'Quy ước đặt tên skill dựng sẵn' },
            {
              type: 'ul',
              items: [
                'Tên thư mục: `dotagent-{vendor}-{skill-name}/`',
                'Tên trong frontmatter: `dotagent:{vendor}:{skill-name}`',
                'Ví dụ: `dotagent-anthropics-pdf/` tương ứng `dotagent:anthropics:pdf`',
              ],
            },
          ],
        },
      ],
    },
    {
      label: 'Tham chiếu',
      pages: [
        {
          slug: 'cli-reference',
          title: 'CLI & MCP',
          lead: 'Tổng hợp toàn bộ lệnh `dotagen` và cách dùng MCP server để tiết kiệm token context.',
          blocks: [
            { type: 'h2', id: 'commands', text: 'Các lệnh CLI' },
            {
              type: 'table',
              headers: ['Lệnh', 'Chức năng'],
              rows: [
                ['dotagen init', 'Khởi tạo `.dotagen/` với 847 skill dựng sẵn (tắt mặc định)'],
                ['dotagen sync [target]', 'Render và tạo symlink cho tất cả hoặc một nền tảng'],
                ['dotagen status', 'Xem trạng thái đồng bộ trên mọi nền tảng'],
                ['dotagen clean', 'Xóa file render và symlink (giữ nguyên file nguồn)'],
                ['dotagen skill list', 'Liệt kê skill kèm category và target'],
                ['dotagen skill create <name>', 'Tạo thư mục skill mới với `SKILL.md` mẫu'],
                ['dotagen skill delete <name>', 'Xóa thư mục skill và mục tương ứng trong config'],
                ['dotagen serve', 'Mở web dashboard tại `http://localhost:7890`'],
                ['dotagen mcp', 'Chạy stdio MCP server để tải skill/agent theo nhu cầu'],
                ['dotagen update', 'Cập nhật `dotagen` lên bản mới nhất'],
                ['dotagen version', 'Hiển thị phiên bản đang cài'],
              ],
            },
            { type: 'h2', id: 'dashboard', text: 'Web Dashboard' },
            {
              type: 'p',
              text: 'Nếu thích thao tác trực quan thay vì sửa YAML, chạy `dotagen serve` để mở giao diện ma trận: bật/tắt skill theo từng nền tảng, lọc theo category/vendor, xem trước output và sửa symlink lỗi.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Tùy chọn dashboard',
              code: `dotagen serve                 # Chạy tại http://localhost:7890
dotagen serve --port 8080     # Đổi cổng
dotagen serve --open=false    # Không tự mở trình duyệt`,
            },
            { type: 'h2', id: 'mcp-server', text: 'Tải theo nhu cầu với MCP' },
            {
              type: 'p',
              text: 'Nạp hàng trăm skill cùng lúc vào system prompt sẽ rất tốn token. `dotagen mcp` mở một stdio MCP server nhẹ (~464 token ban đầu) để agent chỉ tìm và tải đúng skill/agent cần dùng.',
            },
            {
              type: 'code',
              lang: 'json',
              title: 'Cấu hình MCP client',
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
                '`search_skills` / `get_skill` — tìm và tải một `SKILL.md` (kèm danh sách `references/`) khi cần',
                '`search_agents` / `get_agent` — tìm và tải định nghĩa một sub-agent khi cần',
                '`enable_item` — bật skill hoặc agent cho một nền tảng (hoặc `all`) và tạo symlink',
              ],
            },
          ],
        },
        {
          slug: 'rest-api',
          title: 'Dashboard REST API',
          lead: 'Toàn bộ tính năng của `dotagen serve` chạy trên REST API rõ ràng, dễ gọi từ script.',
          blocks: [
            { type: 'h2', id: 'endpoints', text: 'Endpoints' },
            {
              type: 'table',
              headers: ['Method', 'Endpoint', 'Mô tả'],
              rows: [
                ['GET / PUT', '/api/config', 'Đọc hoặc cập nhật `.dotagen/config.yaml`'],
                ['GET / POST', '/api/agents', 'Liệt kê hoặc tạo agent mới'],
                ['GET / PUT / DELETE', '/api/agents/{name}', 'Xem, sửa hoặc xóa agent'],
                ['GET / POST', '/api/skills', 'Liệt kê hoặc tạo skill mới'],
                ['GET / PUT / DELETE', '/api/skills/{name}', 'Xem, sửa hoặc xóa skill'],
                ['GET', '/api/targets', 'Danh sách nền tảng hỗ trợ'],
                ['GET', '/api/preview/{agent}/{target}', 'Xem trước output đã render cho một nền tảng'],
                ['POST', '/api/sync', 'Chạy sync toàn bộ nền tảng'],
                ['POST', '/api/sync/{target}', 'Chạy sync cho một nền tảng'],
                ['POST', '/api/clean', 'Xóa file render và symlink'],
                ['GET', '/api/status', 'Xem tổng quan trạng thái sync và symlink'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

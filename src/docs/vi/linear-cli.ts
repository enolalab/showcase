import type { ProductDocs } from '../../types';

export const linearCliDocsVi: ProductDocs = {
  productId: 'linear-cli',
  groups: [
    {
      label: 'Bắt đầu',
      pages: [
        {
          slug: 'quick-start',
          title: 'Bắt đầu nhanh',
          lead: 'Tương tác với Linear từ terminal, script hoặc AI agent. Mọi lệnh đều stateless, non-interactive, trả về JSON chuẩn kèm exit code rõ ràng.',
          blocks: [
            { type: 'h2', id: 'why', text: 'Tại sao chọn CLI thay vì MCP?' },
            {
              type: 'table',
              headers: ['Tiêu chí', 'Linear MCP', 'linear-cli'],
              rows: [
                ['Kết nối', 'Giữ phiên (stdio/SSE)', 'Stateless từng lệnh'],
                ['Chi phí khởi tạo', 'Handshake + negotiation', 'Không có — chạy ngay'],
                ['Tương thích', 'Chỉ client hỗ trợ MCP', 'Mọi shell, CI hoặc agent'],
                ['Kết hợp công cụ', 'Hạn chế', 'Pipe, `xargs`, `jq`, script'],
                ['Gỡ lỗi', 'Khó tái hiện', 'Chạy lại trực tiếp trên terminal'],
              ],
            },
            { type: 'h2', id: 'install', text: '1. Cài đặt' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Cài bằng Go',
              code: 'go install github.com/enolalab/linear-cli@latest',
            },
            {
              type: 'p',
              text: 'Hoặc tải binary dựng sẵn tại GitHub Releases (`github.com/enolalab/linear-cli/releases`).',
            },
            { type: 'h2', id: 'setup', text: '2. Kết nối tài khoản Linear' },
            {
              type: 'p',
              text: 'Lấy API key tại **Linear Settings → API**. Thứ tự ưu tiên: cờ `--api-key` > biến môi trường `LINEAR_API_KEY` > file `~/.config/linear-cli/config.yaml`.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Kiểm tra trong 60 giây',
              code: `export LINEAR_API_KEY=lin_api_xxxxx

linear-cli auth whoami
linear-cli team list
linear-cli issue list --team ENG --limit 5
linear-cli issue get ENG-123`,
            },
            { type: 'h2', id: 'workflow', text: 'Ví dụ: Workflow cho AI Agent' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Tạo task cho sprint hiện tại',
              code: `linear-cli team list                          # Tìm mã team
linear-cli cycle list --team ENG              # Xem cycle đang chạy
linear-cli status list --team ENG             # Xem các trạng thái hợp lệ
linear-cli issue create --title "Fix login bug" --team ENG`,
            },
            { type: 'h2', id: 'exit-codes', text: 'Định dạng JSON & Exit Codes' },
            {
              type: 'p',
              text: 'Khi thành công, CLI trả về `{ "success": true, "data": ..., "pagination": ... }`. Khi lỗi sẽ trả `{ "success": false, "error": { "code", "message" } }`. Thêm `--pretty` khi muốn dễ đọc trên terminal.',
            },
            {
              type: 'table',
              headers: ['Mã', 'Ý nghĩa', 'Nguyên nhân thường gặp'],
              rows: [
                ['0', 'Success', 'Hoàn tất thành công'],
                ['1', 'General error', 'Lỗi không xác định'],
                ['2', 'Usage error', 'Thiếu hoặc sai tham số/cờ'],
                ['3', 'Auth error', 'Thiếu hoặc sai API key'],
                ['4', 'Not found', 'Không tìm thấy issue, team hoặc ID'],
                ['5', 'Rate limited', 'Chạm giới hạn API — thử lại sau'],
                ['6', 'Network error', 'Lỗi kết nối mạng'],
                ['7', 'Permission denied', 'API key không đủ quyền truy cập'],
              ],
            },
          ],
        },
        {
          slug: 'configuration',
          title: 'Cấu hình & Phân trang',
          lead: 'Lưu giá trị mặc định để gõ ngắn hơn và duyệt danh sách lớn bằng cursor.',
          blocks: [
            { type: 'h2', id: 'config-file', text: 'File cấu hình' },
            {
              type: 'p',
              text: 'Lưu tại `~/.config/linear-cli/config.yaml`. Lệnh `linear-cli config list` tự động ẩn bớt API key.',
            },
            {
              type: 'table',
              headers: ['Khóa', 'Mô tả', 'Ví dụ'],
              rows: [
                ['api_key', 'Personal API key của Linear', 'lin_api_xxxxx'],
                ['default_team', 'Team mặc định (khỏi cần `--team`)', 'ENG'],
              ],
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Đặt team mặc định & phân trang',
              code: `linear-cli config set default_team ENG

# Trang đầu
linear-cli issue list --limit 10

# Trang tiếp theo (dùng pagination.endCursor)
linear-cli issue list --limit 10 --cursor "abc123"`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Mẹo lọc nhanh',
              text: 'Dùng `--assignee me` để lọc việc của chính bạn, ví dụ `linear-cli issue list --assignee me --status "In Progress"`.',
            },
          ],
        },
      ],
    },
    {
      label: 'Tham chiếu',
      pages: [
        {
          slug: 'command-reference',
          title: 'Danh sách lệnh',
          lead: 'Tra cứu nhanh các lệnh và cờ chính theo từng nhóm tài nguyên.',
          blocks: [
            { type: 'h2', id: 'auth-config', text: 'Auth & Config' },
            {
              type: 'table',
              headers: ['Lệnh', 'Mô tả'],
              rows: [
                ['auth login --token <key>', 'Lưu API key vào file cấu hình'],
                ['auth whoami', 'Xem user đang đăng nhập'],
                ['config set <key> <value>', 'Ghi giá trị cấu hình'],
                ['config get <key>', 'Đọc giá trị cấu hình'],
                ['config list', 'Liệt kê cấu hình (ẩn API key)'],
              ],
            },
            { type: 'h2', id: 'issues-comments', text: 'Issues & Comments' },
            {
              type: 'table',
              headers: ['Lệnh', 'Cờ chính'],
              rows: [
                ['issue list', '--team, --assignee, --status, --priority, --label, --limit, --cursor'],
                ['issue get <ID>', 'Mã issue như `ENG-123`'],
                ['issue create', '--title (bắt buộc), --team, --description, --description-file, --priority, --assignee, --label, --estimate, --cycle, --project'],
                ['issue update <ID>', '--title, --status, --priority, --assignee, --label, --description, --description-file'],
                ['issue search <query>', '--limit'],
                ['comment list', '--issue (bắt buộc)'],
                ['comment create', '--issue (bắt buộc), --body hoặc --body-file'],
              ],
            },
            { type: 'h2', id: 'org-workflow', text: 'Teams, Users, Status & Labels' },
            {
              type: 'table',
              headers: ['Lệnh', 'Cờ chính'],
              rows: [
                ['team list / team get <key>', '--limit, --cursor'],
                ['user list / user get <id> / user me', '--limit, --cursor'],
                ['status list / status get <id>', '--team (bắt buộc khi list)'],
                ['label list / label create', '--team, --name (bắt buộc), --color'],
              ],
            },
            { type: 'h2', id: 'planning-docs', text: 'Projects, Cycles, Docs & Attachments' },
            {
              type: 'table',
              headers: ['Lệnh', 'Cờ chính'],
              rows: [
                ['project list / get / create / update', '--team, --limit, --cursor, --name, --description, --description-file, --state'],
                ['cycle list / cycle get <id>', '--team (bắt buộc khi list), --limit, --cursor'],
                ['doc list / get / search', '--limit, --cursor'],
                ['attachment upload', '--issue (bắt buộc), --file (bắt buộc), --title'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

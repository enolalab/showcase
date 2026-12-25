import type { ProductDocs } from '../../types';

export const sunsetDocsVi: ProductDocs = {
  productId: 'sunset',
  groups: [
    {
      label: 'Bắt đầu',
      pages: [
        {
          slug: 'quick-start',
          title: 'Bắt đầu nhanh',
          lead: 'Chuyển codebase Go, JavaScript, TypeScript hoặc Python thành tài liệu Markdown có cấu trúc bằng Tree-sitter — phù hợp cho onboarding, viết docs và cấp ngữ cảnh cho AI.',
          blocks: [
            { type: 'h2', id: 'what-it-does', text: 'Sunset làm được gì?' },
            {
              type: 'ul',
              items: [
                '**Phân tích chính xác**: dùng cây cú pháp Tree-sitter (CST) thay vì regex.',
                '**Xuất Markdown có cấu trúc**: kèm YAML frontmatter, danh sách hàm, kiểu dữ liệu, import và docstring.',
                '**Cập nhật tăng dần (incremental)**: lưu hash SHA-256 để chỉ phân tích lại file có thay đổi.',
                '**Hai mức chi tiết**: `summary` gọn nhẹ hoặc `full` (toàn bộ cây cú pháp).',
              ],
            },
            { type: 'h2', id: 'install', text: '1. Cài đặt' },
            {
              type: 'callout',
              tone: 'warning',
              title: 'Lưu ý bản phát hành',
              text: 'Bản ổn định công khai hiện tại là **v1.0.0** trên GitHub Releases (`github.com/enolalabs/sunset/releases`). `v1.0.1` là bản draft-validation, không dùng làm nguồn cài đặt công khai. Checksum SHA-256 chỉ kiểm tra toàn vẹn file, chưa xác thực người phát hành.',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Cài từ mã nguồn (nhánh main)',
              code: `git clone https://github.com/enolalabs/sunset.git
cd sunset
go install ./cmd/sunset
sunset version`,
            },
            { type: 'h2', id: 'first-run', text: '2. Quét project đầu tiên' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Các lệnh thường dùng',
              code: `# Quét thư mục hiện tại (chế độ summary)
sunset parse .

# Bỏ qua file test
sunset parse . --exclude "*_test.go,*.test.ts"

# Chỉ phân tích lại file đã thay đổi
sunset update

# Xuất toàn bộ cây CST
sunset parse . --detail full

# Xóa output và cache
sunset clean`,
            },
            { type: 'h2', id: 'output', text: 'Kết quả đầu ra' },
            {
              type: 'p',
              text: 'Toàn bộ tài liệu và cache được lưu gọn trong `.sunset/`:',
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Thư mục .sunset/',
              code: `your-project/
└── .sunset/
    ├── output/
    │   ├── index.md              # Tổng quan dự án
    │   └── files/
    │       ├── main.go.md        # Tài liệu từng file
    │       ├── handler_user.go.md
    │       └── utils_helper.py.md
    └── cache/
        └── cache.json            # Hash file phục vụ cập nhật nhanh`,
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Mẹo: khi nào dùng parse vs update',
              text: 'Dùng `sunset parse` cho lần đầu hoặc khi đổi cờ (`--detail`, `--exclude`). Hằng ngày chỉ cần chạy `sunset update` để tiết kiệm thời gian.',
            },
          ],
        },
        {
          slug: 'languages',
          title: 'Ngôn ngữ hỗ trợ',
          lead: 'Hỗ trợ sẵn 4 ngôn ngữ phổ biến kèm trích xuất docstring và YAML frontmatter.',
          blocks: [
            { type: 'h2', id: 'matrix', text: 'Danh sách ngôn ngữ' },
            {
              type: 'table',
              headers: ['Ngôn ngữ', 'Phần mở rộng', 'Định dạng Docstring'],
              rows: [
                ['Go', '.go', '// Comment phía trên khai báo'],
                ['JavaScript', '.js, .jsx', '/** JSDoc */'],
                ['TypeScript', '.ts, .tsx', '/** JSDoc */'],
                ['Python', '.py', '"""docstring""" trong thân hàm/class'],
              ],
            },
            { type: 'h2', id: 'sample-output', text: 'Ví dụ frontmatter' },
            {
              type: 'code',
              lang: 'yaml',
              title: '.sunset/output/files/main.go.md',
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
          ],
        },
      ],
    },
    {
      label: 'Tham chiếu',
      pages: [
        {
          slug: 'cli-reference',
          title: 'CLI Reference',
          lead: 'Tất cả lệnh và cờ của `sunset`.',
          blocks: [
            { type: 'h2', id: 'commands', text: 'Lệnh' },
            {
              type: 'table',
              headers: ['Lệnh', 'Mô tả'],
              rows: [
                ['sunset parse <path>', 'Phân tích mã nguồn và sinh tài liệu Markdown'],
                ['sunset update [path]', 'Cập nhật tăng dần cho file đã thay đổi'],
                ['sunset languages', 'Liệt kê các ngôn ngữ được hỗ trợ'],
                ['sunset version', 'Hiển thị phiên bản đang cài'],
                ['sunset clean [path]', 'Xóa thư mục `.sunset/` (cache & output)'],
              ],
            },
            { type: 'h2', id: 'flags', text: 'Cờ của parse' },
            {
              type: 'table',
              headers: ['Cờ', 'Mặc định', 'Mô tả'],
              rows: [
                ['--output', '<path>/.sunset/output', 'Thư mục xuất Markdown'],
                ['--detail', 'summary', '`summary` hoặc `full` (toàn bộ CST)'],
                ['--exclude', '—', 'Các mẫu glob bỏ qua, cách nhau bằng dấu phẩy'],
                ['--concurrency', 'NumCPU', 'Số worker chạy song song'],
                ['--max-depth', '0 (không giới hạn)', 'Giới hạn độ sâu cây khi dùng `--detail full`'],
                ['--no-cache', 'false', 'Bỏ qua cache và quét lại toàn bộ'],
                ['--quiet', 'false', 'Chỉ in thông báo lỗi'],
              ],
            },
          ],
        },
        {
          slug: 'go-library',
          title: 'Thư viện Go',
          lead: 'Nhúng Sunset trực tiếp vào ứng dụng Go qua `github.com/enolalabs/sunset/pkg/sunset`.',
          blocks: [
            { type: 'h2', id: 'example', text: 'Ví dụ duyệt cây cú pháp' },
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

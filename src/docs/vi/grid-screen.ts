import type { ProductDocs } from '../../types';

export const gridScreenDocsVi: ProductDocs = {
  productId: 'grid-screen',
  groups: [
    {
      label: 'Bắt đầu',
      pages: [
        {
          slug: 'quick-start',
          title: 'Tổng quan & Sử dụng',
          lead: 'Sắp xếp cửa sổ desktop Linux X11 vào các vùng màn hình trực quan bằng thao tác kéo-thả, không cần học phím tắt tiling WM. Xây dựng trên Rust, Tauri 2 và Svelte 5.',
          blocks: [
            { type: 'h2', id: 'who', text: 'Phù hợp với ai?' },
            {
              type: 'p',
              text: 'Grid Screen dành cho người dùng desktop muốn không gian làm việc gọn gàng bằng kéo-thả trực quan. Ứng dụng hoạt động hoàn toàn local — **không telemetry, không analytics, không kết nối mạng**.',
            },
            {
              type: 'callout',
              tone: 'warning',
              title: 'Lưu ý quan trọng (đang phát triển)',
              text: 'Lệnh sắp xếp đã được gửi qua X11 adapter nhưng việc di chuyển/đổi kích thước cửa sổ thực tế hiện chưa được xác minh do giới hạn giao thức X11 đã ghi nhận. Adapter Wayland hiện chỉ đọc (chỉ liệt kê cửa sổ, chưa sắp xếp được) và tính năng dò nhiều màn hình XRandR đang tạm hoãn.',
            },
            { type: 'h2', id: 'requirements', text: 'Yêu cầu hệ thống' },
            {
              type: 'ul',
              items: [
                '**Linux** chạy phiên **X11** (Xorg)',
                'Window manager hỗ trợ **EWMH** (GNOME, KDE Plasma, Xfce...)',
              ],
            },
            { type: 'h2', id: 'arrange', text: 'Sắp xếp cửa sổ' },
            {
              type: 'ol',
              items: [
                'Mở Grid Screen. Tab **Arrange** hiển thị các cửa sổ đang chạy bên trái.',
                'Chọn **màn hình** và **layout preset** trên thanh công cụ.',
                'Kéo thẻ cửa sổ vào các vùng (zone) trên canvas.',
                'Nhấn **Arrange N windows** để gửi lệnh sắp xếp.',
              ],
            },
            {
              type: 'p',
              text: 'Có sẵn 5 preset: **Two Columns**, **Three Columns**, **Focus + Stack**, **Main + Sidebar**, và **3 Wide Center**.',
            },
            { type: 'h2', id: 'status', text: 'Trạng thái tính năng hiện tại' },
            {
              type: 'table',
              headers: ['Tính năng', 'Trạng thái'],
              rows: [
                ['Canvas kéo-thả & 5 layout preset', 'Hoạt động trong tab Arrange'],
                ['Tạo layout tùy chỉnh (2 hoặc 3 vùng)', 'Lưu JSON tại `~/.config/grid-screen/`'],
                ['System Status', 'Hiển thị thông tin session & EWMH'],
                ['Di chuyển/resize cửa sổ X11', 'Đã nối adapter; hành vi thực tế chưa xác minh'],
                ['Hỗ trợ Wayland', 'Chỉ đọc (read-only)'],
                ['Snap modifier / Start at Login', 'Mới lưu tùy chọn, chưa gắn hook hệ thống'],
                ['Minimize to Tray', 'Ẩn cửa sổ khi đóng; chưa hoàn thiện vòng đời tray'],
              ],
            },
          ],
        },
        {
          slug: 'development',
          title: 'Build từ mã nguồn',
          lead: 'Thiết lập môi trường Rust + Tauri + Svelte trên Linux để chạy thử hoặc đóng góp.',
          blocks: [
            { type: 'h2', id: 'prereqs', text: '1. Cài dependencies' },
            {
              type: 'p',
              text: 'Cần **Rust 1.96+**, **Node.js 20+** và các thư viện hệ thống cho Tauri:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Ubuntu / Debian',
              code: `sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev \\
  librsvg2-dev patchelf libx11-dev libxrandr-dev`,
            },
            { type: 'h2', id: 'run', text: '2. Chạy dev hoặc build bundle' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Dev & Build',
              code: `git clone https://github.com/enolalabs/grid-screen.git
cd grid-screen
npm install

# Chạy chế độ phát triển
npm run tauri dev

# Đóng gói .deb và .AppImage
npm run tauri build`,
            },
            { type: 'h2', id: 'stack', text: 'Kiến trúc & Công nghệ' },
            {
              type: 'table',
              headers: ['Tầng', 'Công nghệ'],
              rows: [
                ['Desktop shell', 'Tauri 2'],
                ['Core logic', 'Rust (`app_shell.rs`, `layout_engine.rs`, `arrange_orchestrator.rs`)'],
                ['UI frontend', 'Svelte 5 + TypeScript'],
                ['X11 adapter', '`x11rb` với EWMH'],
                ['Lưu cấu hình', 'JSON tại `~/.config/grid-screen/`'],
                ['Logging', '`tracing`'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

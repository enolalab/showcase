import type { ProductDocs } from '../types';

export const gridScreenDocs: ProductDocs = {
  productId: 'grid-screen',
  groups: [
    {
      label: 'Getting Started',
      pages: [
        {
          slug: 'quick-start',
          title: 'Overview & Usage',
          lead: 'Organize desktop windows into visual screen zones without memorizing tiling shortcuts. Built for Linux X11 with Rust, Tauri 2, and Svelte 5.',
          blocks: [
            { type: 'h2', id: 'who', text: 'Who is Grid Screen for?' },
            {
              type: 'p',
              text: 'Grid Screen is designed for desktop users who want a clean multi-window workspace with simple drag-and-drop instead of switching to a keyboard-driven tiling window manager. Everything runs locally — **no telemetry, no analytics, and no network requests**.',
            },
            {
              type: 'callout',
              tone: 'warning',
              title: 'Good to know before you try it (in development)',
              text: 'Window assignments are submitted to the X11 adapter, but actual window move/resize behavior is currently unverified due to a documented X11 protocol limitation. The Wayland adapter is read-only (it can list some windows but cannot arrange them), and multi-monitor XRandR discovery is deferred.',
            },
            { type: 'h2', id: 'requirements', text: 'System Requirements' },
            {
              type: 'ul',
              items: [
                '**Linux** running an **X11** session (Xorg)',
                'An **EWMH-compatible** window manager (GNOME, KDE Plasma, Xfce, and most modern WMs)',
              ],
            },
            { type: 'h2', id: 'arrange', text: 'Arrange your windows' },
            {
              type: 'ol',
              items: [
                'Open Grid Screen. The **Arrange** tab shows your running windows on the left.',
                'Pick a **screen** and a **layout preset** from the toolbar.',
                'Drag window cards from the list into zones on the visual canvas.',
                'Click **Arrange N windows** to submit those window assignments.',
              ],
            },
            {
              type: 'p',
              text: 'Five built-in presets are included: **Two Columns**, **Three Columns**, **Focus + Stack**, **Main + Sidebar**, and **3 Wide Center**.',
            },
            { type: 'h2', id: 'status', text: 'What works today' },
            {
              type: 'table',
              headers: ['Feature', 'Current status'],
              rows: [
                ['Drag-and-drop zone canvas & 5 presets', 'Available in the Arrange tab'],
                ['Custom 2- or 3-zone layouts', 'Saved as atomic JSON in `~/.config/grid-screen/`'],
                ['System Status diagnostics', 'Shows adapter-reported session & EWMH info'],
                ['X11 window move/resize', 'Submitted to adapter; actual movement unverified'],
                ['Wayland support', 'Read-only enumeration only'],
                ['Snap modifier / Start at Login', 'Preferences stored; OS wiring not implemented yet'],
                ['Minimize to Tray', 'Hides window on close; tray lifecycle not implemented yet'],
              ],
            },
          ],
        },
        {
          slug: 'development',
          title: 'Build from Source',
          lead: 'Set up the Rust + Tauri + Svelte dev environment on Linux to run or contribute to Grid Screen.',
          blocks: [
            { type: 'h2', id: 'prereqs', text: '1. Install prerequisites' },
            {
              type: 'p',
              text: 'You need **Rust 1.96+**, **Node.js 20+**, and the Linux WebKit/X11 libraries required by Tauri:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Ubuntu / Debian dependencies',
              code: `sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev \\
  librsvg2-dev patchelf libx11-dev libxrandr-dev`,
            },
            { type: 'h2', id: 'run', text: '2. Run locally or build bundles' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Dev server & production build',
              code: `git clone https://github.com/enolalabs/grid-screen.git
cd grid-screen
npm install

# Run in development mode
npm run tauri dev

# Build .deb and .AppImage bundles
npm run tauri build`,
            },
            { type: 'h2', id: 'stack', text: 'How it is structured' },
            {
              type: 'table',
              headers: ['Layer', 'Technology'],
              rows: [
                ['Desktop shell', 'Tauri 2'],
                ['Core logic', 'Rust (`app_shell.rs`, `layout_engine.rs`, `arrange_orchestrator.rs`)'],
                ['Frontend UI', 'Svelte 5 + TypeScript (pointer-event drag-and-drop)'],
                ['X11 adapter', '`x11rb` with EWMH metadata'],
                ['Config storage', 'Atomic JSON in `~/.config/grid-screen/`'],
                ['Diagnostics', '`tracing` file-based logging'],
              ],
            },
          ],
        },
      ],
    },
  ],
};

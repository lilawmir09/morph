# Morph — Universal File Converter

<p align="center">
  <img src="logo.png" width="120" alt="Morph logo">
</p>

<p align="center">
  <strong>Transform any file into anything.</strong><br>
  A 100% local, private, universal file converter for Windows — made by <strong>SALVA</strong>.
</p>

<p align="center">
  <img src="ui.png" width="860" alt="Morph app interface">
</p>

---

## What is Morph?

Morph is a desktop file converter that works entirely on your own computer. Drop a Word document, PDF, Excel sheet, PowerPoint deck, image, or data file into Morph and it detects the file instantly, shows you what it can become, and converts it locally — **no uploads, no account, no server, no activation key**.

Most online converters ask you to upload your documents to a stranger's server and wait in a queue. Morph does the opposite: your files never leave your machine.

## Highlights

- **100% local & private** — conversion happens on your computer. Files are never uploaded to third-party conversion servers.
- **Built-in Telegram Bot** — paste your `@BotFather` token right inside Morph, send any file or photo to your bot on Telegram, pick the target format from inline buttons, and receive the converted file back directly.
- **Smart auto-detection** — Morph inspects each file and instantly offers the right output formats.
- **Zero uploads, zero accounts** — no sign-in, no license key, no activation. Install and convert.
- **Drag & drop** — drop files into the big drop zone, or click *browse* to pick them.
- **Sample files built in** — try Morph instantly with sample Word, Excel, PowerPoint, PDF, and Image files.
- **Dark & light themes** — a polished interface that matches your mood, with the signature Morph indigo → fuchsia → cyan gradient.
- **Real Windows app** — a proper installer and a Desktop shortcut with the Morph icon, plus a portable build.

## Supported formats

| Category | Formats |
|---|---|
| Documents | Word (.docx), PDF (.pdf), Text (.txt), Markdown (.md), HTML (.html) |
| Spreadsheets | Excel (.xlsx, .xls), CSV (.csv) |
| Presentations | PowerPoint (.pptx) |
| Images | PNG, JPG/JPEG, WebP, GIF, BMP, SVG |
| Data | JSON (.json) |

Convert between documents, spreadsheets, presentations, images, and data files — for example Word to PDF, Excel to CSV, images to PNG/WebP, Markdown to HTML, and more, depending on the file you drop in.

## How to use

1. Open **Morph** from the Desktop icon.
2. Drag your file into the drop zone, or click **browse** and select it.
3. Morph detects the file type automatically and shows the available output formats.
4. Choose the format you want.
5. Click convert and save the new file on your computer.

No account, no activation, no waiting room. If you just want to see it work, press one of the sample buttons — Sample Word, Sample Excel, Sample PowerPoint, Sample PDF, or Sample Image.

## Telegram Bot Integration (v1.1.0)

Morph can run your own private Telegram converter bot directly from your desktop:

1. Create a bot with [@BotFather](https://t.me/BotFather) and copy the bot token.
2. Open **Morph** and click **Telegram Bot** in the top navigation bar.
3. Paste your token (stored locally on your computer), optionally restrict **Allowed Chat IDs**, and click **Connect Bot**.
4. Send any supported file or photo to your bot on Telegram — Morph replies with inline buttons for every compatible output format and sends the converted file straight back.

- Respects your system proxy/VPN automatically via Electron's `net.fetch`.
- Optional **Auto-connect on launch** and live **Activity Log**.
- Keep Morph open while the bot is running. Telegram Bot API limits downloads to 20 MB and uploads to 50 MB.

## Installation

### Installer (recommended)

1. Download **`Morph-Setup-1.1.0.exe`** from the [Releases](https://github.com/lilawmir09/morph/releases/latest) page.
2. Follow the installer steps and choose where Morph should be installed.
3. When it finishes, the Morph icon appears on your Desktop.
4. Open Morph from the Desktop icon.

### Portable

Download **`Morph-1.1.0-portable.exe`** (or run **`Morph.exe`**) directly — no installation needed.

### The blue Windows warning

Morph is a new app and is not code-signed yet, so Windows SmartScreen may show a blue warning. Click **"More info"** and then **"Run anyway"**. This is normal for new independent apps.

### Activation

There is none. Morph is free, with no license key, no account, and no sign-in.

## Privacy

Your files stay yours:

- Conversion is performed locally on your own computer.
- Morph does not upload your files to any server.
- There is no account system and no tracking of your documents.
- Morph keeps no copy of anything you convert.

## Tech

- **Electron** desktop shell for Windows (installer + portable builds via electron-builder / NSIS).
- Client-side conversion libraries: Mammoth (Word), SheetJS (Excel/CSV), PDF.js and jsPDF (PDF), PptxGenJS (PowerPoint), Marked (Markdown), JSZip.
- Interface: hand-built HTML/CSS/JS with the Morph gradient identity (indigo `#6366F1` → fuchsia `#D946EF` → cyan `#06B6D4`) on a near-black background, with dark/light themes.

## Project structure

```
morph/
├── index.html          # The Morph app interface and converter
├── logo.png            # Morph logo
├── ui.png              # App screenshot
└── app/
    ├── main.js         # Electron main process + Telegram Bot API IPC bridge
    ├── preload.js      # Secure contextBridge preload script
    ├── package.json    # Build configuration (NSIS installer + portable)
    ├── index.html      # App entry (converter UI + Telegram Bot logic)
    └── build/
        ├── icon.png    # App icon
        └── icon.ico    # Windows icon
```

## Roadmap

- Bundle conversion libraries fully offline.
- Batch conversion queue with per-file progress.
- More formats and smarter document layout preservation.
- Code-signed releases.

## About

Morph is built by **SALVA** — one builder making local-first tools that people actually own: TubeGrab, Leitner, Color counter, JARVIS, and now Morph.

- Telegram: https://t.me/salva239
- X: https://x.com/lilawmir09

## License

MIT — free to use.

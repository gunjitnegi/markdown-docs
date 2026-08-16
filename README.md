# 📖 VitePress Markdown Engine

A lightning-fast, zero-config Markdown viewer engine built on top of [VitePress](https://vitepress.dev/). 

This project is designed to instantly serve any local directory of Markdown files as a beautiful, searchable, and responsive documentation website. It features an automated sidebar that dynamically updates based on your folder structure—no manual routing required.

> **Note**: This repository contains only the engine and configuration. The actual Markdown documents (`docs/`) are intentionally ignored via `.gitignore` to keep personal notes private.

## ✨ Features
* **Auto-Generating Sidebar**: Drop any folder of `.md` files into the `docs/` directory, and the custom script will automatically build a nested, collapsible navigation menu.
* **Robust Vue Compilation**: Includes custom `markdown-it` hooks to ensure complex syntax (like Go templates or unclosed HTML tags) is safely rendered as raw text without breaking the Vue compiler.
* **Mermaid Support**: Natively supports rendering `mermaid` diagrams.
* **Blazing Fast**: Powered by Vite and Vue 3 for instant hot-module replacement (HMR).

## 🚀 Getting Started

### 1. Installation
Clone this repository and install the dependencies:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
npm install
```

### 2. Add Your Content
Create a `docs/` folder in the root directory (if it doesn't exist) and drop your Markdown files or folders inside:
```text
├── docs/
│   ├── My-Course/
│   │   ├── lesson-1.md
│   │   └── lesson-2.md
│   └── Notes/
│       └── ideas.md
```

### 3. Run the Server
Start the local development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your browser. The sidebar will automatically detect your folders and files!

## 🛠 Configuration
* **Global Settings**: Edit `.vitepress/config.mjs` to change the site title, theme, and markdown parsing rules.
* **Sidebar Logic**: Edit `.vitepress/sidebar.mjs` to customize how folders and files are sorted or formatted in the navigation.
# markdown-docs

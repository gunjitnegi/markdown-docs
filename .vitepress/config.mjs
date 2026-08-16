import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';
import { generateSidebar } from './sidebar.mjs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const docsDir = path.resolve(__dirname, '../docs');

const sidebar = generateSidebar(docsDir);

export default withMermaid(
  defineConfig({
    srcDir: './docs',
    title: "Markdown Viewer",
    description: "Universal Markdown Viewer",
    markdown: {
      config: (md) => {
        // Automatically add v-pre to all inline code
        const defaultCodeInline = md.renderer.rules.code_inline;
        md.renderer.rules.code_inline = (tokens, idx, options, env, slf) => {
          tokens[idx].attrJoin('v-pre', '');
          return defaultCodeInline(tokens, idx, options, env, slf);
        };
      }
    },
    themeConfig: {
      nav: [
        { text: 'Home', link: '/' }
      ],
      sidebar: sidebar,
      search: {
        provider: 'local'
      },
      outline: 'deep'
    }
  })
);

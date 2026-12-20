import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import expressiveCode from 'astro-expressive-code';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCallouts from './src/lib/rehype-callouts.ts';
import rehypeMermaid from './src/lib/rehype-mermaid.ts';

export default defineConfig({
  site: 'https://miilk.hse.tw',
  integrations: [
    expressiveCode({
      themes: ['github-dark'],
      useDarkModeMediaQuery: false,
      plugins: [pluginCollapsibleSections(), pluginLineNumbers()],
      defaultProps: {
        wrap: true,
        showLineNumbers: true,
        collapseStyle: 'collapsible-auto',
        overridesByLang: {
          'ansi,bat,bash,batch,cmd,console,powershell,ps,ps1,sh,shell,text,zsh': {
            showLineNumbers: false,
          },
        },
      },
      styleOverrides: {
        codeFontFamily: 'var(--mono)',
        codeFontSize: '.95rem',
        codeBackground: 'var(--bg-deep)',
        borderColor: 'var(--line)',
        borderRadius: '0',
        uiFontFamily: 'var(--mono)',
        lineNumbers: { foreground: 'var(--muted)' },
        frames: {
          editorActiveTabBackground: 'var(--surface-raised)',
          editorActiveTabForeground: 'var(--muted-light)',
          editorActiveTabIndicatorBottomColor: 'transparent',
          editorActiveTabIndicatorTopColor: 'transparent',
          editorTabBarBackground: 'var(--surface-raised)',
          editorTabBarBorderBottomColor: 'var(--line)',
          editorTabBorderRadius: '0',
          frameBoxShadowCssValue: 'none',
          terminalBackground: 'var(--bg-deep)',
          terminalTitlebarBackground: 'var(--surface-raised)',
          terminalTitlebarBorderBottomColor: 'var(--line)',
          terminalTitlebarForeground: 'var(--muted-light)',
        },
        textMarkers: {
          backgroundOpacity: '24%',
          borderOpacity: '45%',
          defaultChroma: '45',
          lineMarkerLabelColor: 'var(--fg)',
        },
        collapsibleSections: { closedFontFamily: 'var(--mono)' },
      },
    }),
    mdx(),
  ],
  markdown: {
    processor: unified({
      syntaxHighlight: false,
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeCallouts, rehypeMermaid, rehypeKatex],
    }),
  },
});

import { createHash } from 'node:crypto';
import { createMermaid, type InitializeConfig } from 'mermaid';
import { fromHtml } from 'hast-util-from-html';
import type { Element, ElementContent, Parent, Root } from 'hast';

const MERMAID_CONFIG: InitializeConfig = {
  theme: 'base',
  output: { cssVariables: false },
  flowchart: {
    nodeSpacing: 30,
    rankSpacing: 38,
    padding: 12,
    wrappingWidth: 210,
  },
  sequence: {
    wrap: true,
    width: 190,
    actorMargin: 36,
    diagramMarginX: 20,
  },
  themeVariables: {
    darkMode: true,
    background: '#1d2021',
    fontFamily: "'Fantasque', 'Courier New', monospace",
    fontSize: '16px',
    primaryColor: '#32302f',
    primaryTextColor: '#ebdbb2',
    primaryBorderColor: '#fabd2f',
    secondaryColor: '#3c3836',
    secondaryTextColor: '#ebdbb2',
    secondaryBorderColor: '#8ec07c',
    tertiaryColor: '#282828',
    tertiaryTextColor: '#ebdbb2',
    tertiaryBorderColor: '#504945',
    mainBkg: '#32302f',
    nodeBorder: '#fabd2f',
    nodeTextColor: '#ebdbb2',
    clusterBkg: '#282828',
    clusterBorder: '#504945',
    lineColor: '#a89984',
    textColor: '#ebdbb2',
    titleColor: '#fabd2f',
    edgeLabelBackground: '#1d2021',
    actorBkg: '#32302f',
    actorBorder: '#fabd2f',
    actorTextColor: '#ebdbb2',
    actorLineColor: '#504945',
    signalColor: '#ebdbb2',
    signalTextColor: '#ebdbb2',
    labelBoxBkgColor: '#32302f',
    labelBoxBorderColor: '#504945',
    labelTextColor: '#ebdbb2',
    loopTextColor: '#fabd2f',
    noteBkgColor: '#3c3836',
    noteBorderColor: '#83a598',
    noteTextColor: '#ebdbb2',
    activationBkgColor: '#3c3836',
    activationBorderColor: '#8ec07c',
    sequenceNumberColor: '#1d2021',
    pie1: '#fabd2f',
    pie2: '#8ec07c',
    pie3: '#83a598',
    pie4: '#d3869b',
    pie5: '#fe8019',
    pie6: '#b8bb26',
    pie7: '#fb4934',
    pieStrokeColor: '#1d2021',
    pieOuterStrokeColor: '#504945',
    pieTitleTextColor: '#fabd2f',
    pieLegendTextColor: '#ebdbb2',
    git0: '#fabd2f',
    git1: '#8ec07c',
    git2: '#83a598',
    git3: '#d3869b',
    git4: '#fe8019',
    git5: '#b8bb26',
    git6: '#fb4934',
    git7: '#a89984',
    gitBranchLabel0: '#1d2021',
    gitBranchLabel1: '#1d2021',
    gitBranchLabel2: '#1d2021',
    gitBranchLabel3: '#1d2021',
    gitBranchLabel4: '#1d2021',
    gitBranchLabel5: '#1d2021',
    gitBranchLabel6: '#1d2021',
    gitBranchLabel7: '#1d2021',
    xyChart: {
      backgroundColor: '#1d2021',
      titleColor: '#fabd2f',
      xAxisTitleColor: '#c2b59a',
      xAxisLabelColor: '#c2b59a',
      xAxisTickColor: '#504945',
      xAxisLineColor: '#504945',
      yAxisTitleColor: '#c2b59a',
      yAxisLabelColor: '#c2b59a',
      yAxisTickColor: '#504945',
      yAxisLineColor: '#504945',
      plotColorPalette: '#fabd2f,#8ec07c,#83a598,#d3869b,#fe8019,#b8bb26,#fb4934',
    },
  },
};

const mermaid = createMermaid();
mermaid.initialize(MERMAID_CONFIG);

interface MermaidMatch {
  parent: Parent;
  index: number;
  source: string;
  caption?: string;
}

interface VFileLike {
  path?: string;
  message?: (reason: string, options?: Record<string, unknown>) => unknown;
}

function getClassList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string') return value.split(/\s+/).filter(Boolean);
  return [];
}

function extractText(node: ElementContent): string {
  if (node.type === 'text') return node.value;
  if ('children' in node && Array.isArray(node.children)) {
    return node.children.map(extractText).join('');
  }
  return '';
}

function parseCaption(meta: string): string | undefined {
  const match = meta.match(/(?:^|\s)(?:title|caption)=(?:"([^"]+)"|'([^']+)')/);
  return match?.[1] ?? match?.[2];
}

function getMermaidBlock(node: Element): { source: string; caption?: string } | undefined {
  if (node.tagName !== 'pre' || node.children.length !== 1) return undefined;
  const code = node.children[0];
  if (code.type !== 'element' || code.tagName !== 'code') return undefined;

  const classes = getClassList(code.properties?.className);
  if (!classes.includes('language-mermaid')) return undefined;

  const source = extractText(code).trim();
  if (!source) return undefined;

  const meta = String(
    (code.data as { meta?: unknown } | undefined)?.meta ??
      code.properties?.metastring ??
      '',
  );

  return { source, caption: parseCaption(meta) };
}

function collectMermaidBlocks(node: Parent, matches: MermaidMatch[]): void {
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type !== 'element') continue;

    const block = getMermaidBlock(child);
    if (block) {
      matches.push({ parent: node, index: i, ...block });
    } else {
      collectMermaidBlocks(child, matches);
    }
  }
}

function buildErrorFigure(source: string, message: string): Element {
  return {
    type: 'element',
    tagName: 'figure',
    properties: { className: ['mermaid-error'] },
    children: [
      {
        type: 'element',
        tagName: 'p',
        properties: { className: ['mermaid-error-message'] },
        children: [{ type: 'text', value: `Mermaid diagram error: ${message}` }],
      },
      {
        type: 'element',
        tagName: 'pre',
        properties: {},
        children: [{ type: 'text', value: source }],
      },
    ],
  };
}

export default function rehypeMermaid() {
  return async function transform(tree: Root, file: VFileLike): Promise<void> {
    const matches: MermaidMatch[] = [];
    collectMermaidBlocks(tree, matches);
    if (!matches.length) return;

    for (let occurrence = 0; occurrence < matches.length; occurrence++) {
      const { parent, index, source, caption } = matches[occurrence];
      const hash = createHash('sha256')
        .update(`${file.path ?? ''}:${occurrence}:${source}`)
        .digest('hex')
        .slice(0, 10);
      const id = `mermaid-${hash}`;

      try {
        const { svg } = await mermaid.render(id, source);
        const svgNodes = fromHtml(svg, { fragment: true }).children.filter(
          (child): child is Element => child.type === 'element',
        );

        for (const svgEl of svgNodes) {
          if (svgEl.tagName !== 'svg') continue;
          const viewBox = String(svgEl.properties?.viewBox ?? '')
            .trim()
            .split(/\s+/)
            .map(Number);
          if (viewBox.length === 4 && viewBox[2] > 0 && viewBox[3] > 0) {
            svgEl.properties = {
              ...svgEl.properties,
              width: String(Math.ceil(viewBox[2])),
              height: String(Math.ceil(viewBox[3])),
            };
            delete svgEl.properties.style;
          }
        }

        const figureChildren: ElementContent[] = [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['mermaid-frame'] },
            children: svgNodes,
          },
        ];

        if (caption) {
          figureChildren.push({
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: caption }],
          });
        }

        const figure: Element = {
          type: 'element',
          tagName: 'figure',
          properties: { className: ['mermaid-diagram'] },
          children: figureChildren,
        };

        parent.children[index] = figure;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        file.message?.(`Could not render Mermaid diagram: ${message}`, {
          source: 'rehype-mermaid',
          cause: error,
        });
        parent.children[index] = buildErrorFigure(source, message);
      }
    }
  };
}

import type { Element, ElementContent, Parent, Root } from 'hast';

type CalloutStyle = 'normal' | 'formal';

interface CalloutDef {
  style: CalloutStyle;
  label: string;
}

const CALLOUTS: Record<string, CalloutDef> = {
  note: { style: 'normal', label: 'Note' },
  aside: { style: 'normal', label: 'Aside' },
  remark: { style: 'normal', label: 'Remark' },
  formal: { style: 'formal', label: 'Note' },
  important: { style: 'formal', label: 'Important' },
  info: { style: 'formal', label: 'Info' },
  tip: { style: 'formal', label: 'Tip' },
  warning: { style: 'formal', label: 'Warning' },
  caution: { style: 'formal', label: 'Caution' },
};

const MARKER_RE = /^\[!([a-zA-Z-]+)\](?:[ \t]+([^\n]+))?(?:\r?\n|$)/;

function isWhitespaceText(node: ElementContent): boolean {
  return node.type === 'text' && !node.value.trim();
}

function transformBlockquote(node: Element): Element | undefined {
  const firstElIndex = node.children.findIndex((child) => child.type === 'element');
  if (firstElIndex === -1) return undefined;

  const firstEl = node.children[firstElIndex];
  if (firstEl.type !== 'element' || firstEl.tagName !== 'p') return undefined;

  const firstText = firstEl.children[0];
  if (!firstText || firstText.type !== 'text') return undefined;

  const match = firstText.value.match(MARKER_RE);
  if (!match) return undefined;

  const type = match[1].toLowerCase();
  const def = CALLOUTS[type];
  if (!def) return undefined;

  const title = match[2]?.trim() || def.label;
  const remainingFirstText = firstText.value.slice(match[0].length);

  const updatedFirstParagraphChildren: ElementContent[] = remainingFirstText
    ? [{ type: 'text', value: remainingFirstText }, ...firstEl.children.slice(1)]
    : firstEl.children.slice(1);

  const bodyChildren: ElementContent[] = [];

  if (updatedFirstParagraphChildren.some((child) => !isWhitespaceText(child))) {
    bodyChildren.push({
      ...firstEl,
      children: updatedFirstParagraphChildren,
    });
  }

  for (const child of node.children.slice(firstElIndex + 1)) {
    if (!isWhitespaceText(child)) {
      bodyChildren.push(child);
    }
  }

  return {
    type: 'element',
    tagName: 'aside',
    properties: {
      className: ['callout', `callout-${def.style}`],
      'data-callout': type,
    },
    children: [
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout-title'] },
        children: [{ type: 'text', value: title }],
      },
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout-body'] },
        children: bodyChildren,
      },
    ],
  };
}

function walk(parent: Parent): void {
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children[i];
    if (child.type !== 'element') continue;

    if (child.tagName === 'blockquote') {
      const replacement = transformBlockquote(child);
      if (replacement) {
        parent.children[i] = replacement;
        walk(replacement);
        continue;
      }
    }

    walk(child);
  }
}

export default function rehypeCallouts() {
  return function transform(tree: Root): void {
    walk(tree);
  };
}

// 段落の末尾の「——Research」などを、小札（span.ev）に変える。
const LABELS = ['Research', 'Standard', 'Convention', 'Draft'];
const RE = new RegExp(`\\s*——(${LABELS.join('|')})\\s*$`);

export default function rehypeEvidence() {
  const walk = (node) => {
    if (!node.children || node.tagName === 'pre' || node.tagName === 'code') return;
    const last = node.children[node.children.length - 1];
    if (node.type === 'element' && last?.type === 'text') {
      const m = last.value.match(RE);
      if (m) {
        last.value = last.value.slice(0, m.index);
        node.children.push({
          type: 'element',
          tagName: 'span',
          properties: { className: ['ev', `ev-${m[1].toLowerCase()}`], title: '根拠の印' },
          children: [{ type: 'text', value: m[1] }],
        });
      }
    }
    node.children.forEach(walk);
  };
  return walk;
}

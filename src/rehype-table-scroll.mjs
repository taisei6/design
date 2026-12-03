// 表を div.table-scroll で包む。表が本文の列より広いとき、ページではなく表の中を横に動かすため（Atlassian の Dynamic table と同じ考え方）。
export default function rehypeTableScroll() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'table') {
        return { type: 'element', tagName: 'div', properties: { className: ['table-scroll'] }, children: [child] };
      }
      walk(child);
      return child;
    });
  };
  return walk;
}

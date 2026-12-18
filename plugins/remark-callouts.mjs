// Turns "> [!NOTE] text" blockquotes into <div class="callout"> (no dependencies).
const LABELS = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Warning', TRY: 'Try it', DEFINITION: 'Definition' };
export default function remarkCallouts() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      for (const child of node.children) {
        if (child.type === 'blockquote') {
          const p = child.children?.[0];
          const t = p?.type === 'paragraph' ? p.children?.[0] : null;
          const m = t?.type === 'text' && t.value.match(/^\[!(NOTE|TIP|WARNING|TRY|DEFINITION)\]\s*/i);
          if (m) {
            const kind = m[1].toUpperCase();
            t.value = t.value.slice(m[0].length);
            p.children.unshift({ type: 'strong', children: [{ type: 'text', value: LABELS[kind] + '. ' }] });
            child.data = { hName: 'div', hProperties: { className: ['callout', `callout-${kind.toLowerCase()}`] } };
          }
        }
        walk(child);
      }
    };
    walk(tree);
    // Highlight [VERIFY] markers so unverified claims are visible on the page.
    const mark = (node) => {
      if (!node.children) return;
      const out = [];
      for (const c of node.children) {
        if (c.type === 'text' && /\[VERIFY[^\]]*\]/.test(c.value)) {
          const re = /\[VERIFY[^\]]*\]/g; let last = 0, m;
          while ((m = re.exec(c.value))) {
            if (m.index > last) out.push({ type: 'text', value: c.value.slice(last, m.index) });
            out.push({ type: 'html', value: '<span class="verify">' + m[0].replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>' });
            last = m.index + m[0].length;
          }
          if (last < c.value.length) out.push({ type: 'text', value: c.value.slice(last) });
        } else { mark(c); out.push(c); }
      }
      node.children = out;
    };
    mark(tree);
  };
}

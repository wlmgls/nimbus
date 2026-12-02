import { useState } from "react";

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const FolderIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2l1.2 1.5h5.8A1.5 1.5 0 0 1 14 6v5.5A1.5 1.5 0 0 1 12.5 13h-9A1.5 1.5 0 0 1 2 11.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
);
const FileIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8.5 2H4.5A1.5 1.5 0 0 0 3 3.5v9A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5V6.5z M8.5 2v4.5H13" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
);

function Node({ node, depth, expanded, toggle, selected, setSelected, onSelect }) {
  const has = node.children && node.children.length > 0;
  const open = expanded.has(node.id);
  const isSel = selected === node.id;
  const activate = () => { if (has) toggle(node.id); setSelected(node.id); onSelect?.(node); };
  return (
    <div>
      <div className={`tree-row${isSel ? " selected" : ""}`} style={{ paddingLeft: depth * 16 + 6 }}
        role="treeitem" aria-expanded={has ? open : undefined} aria-selected={isSel} tabIndex={0}
        onClick={activate}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } }}>
        <span className={`tree-toggle${has ? (open ? " open" : "") : " leaf"}`}><Chevron /></span>
        <span className="tree-icon">{has ? <FolderIcon /> : <FileIcon />}</span>
        <span className="tree-label">{node.label}</span>
      </div>
      {has && open && node.children.map((c) => (
        <Node key={c.id} node={c} depth={depth + 1} expanded={expanded} toggle={toggle}
          selected={selected} setSelected={setSelected} onSelect={onSelect} />
      ))}
    </div>
  );
}

/**
 * Tree — expandable hierarchy.
 * @param {{id:string,label:string,children?:Node[]}[]} data
 * @param {string[]} defaultExpanded
 * @param {(node)=>void} onSelect
 */
export default function Tree({ data = [], defaultExpanded = [], onSelect }) {
  const [expanded, setExpanded] = useState(new Set(defaultExpanded));
  const [selected, setSelected] = useState(null);
  const toggle = (id) => setExpanded((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  return (
    <div className="tree" role="tree">
      {data.map((n) => (
        <Node key={n.id} node={n} depth={0} expanded={expanded} toggle={toggle}
          selected={selected} setSelected={setSelected} onSelect={onSelect} />
      ))}
    </div>
  );
}

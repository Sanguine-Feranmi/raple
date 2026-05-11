import { FileText, Folder } from 'lucide-react';

function FileTreeNode({ node, depth = 0 }) {
  return (
    <div style={{ paddingLeft: `${depth * 16}px` }}>
      <div className="flex items-center gap-2 py-1">
        {node.type === 'folder'
          ? <Folder   size={14} className="text-amber-500 flex-shrink-0" style={{ fill: '#fef3c7' }} />
          : <FileText size={14} className="text-blue-500 flex-shrink-0" />}
        <span className="text-sm text-gray-700">{node.name}</span>
      </div>
      {node.children?.map((child, i) => (
        <FileTreeNode key={i} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}

export default function FileTree({ nodes }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5">
      {nodes.map((node, i) => (
        <FileTreeNode key={i} node={node} />
      ))}
    </div>
  );
}

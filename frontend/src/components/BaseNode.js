import { Handle, Position } from "reactflow";
import { useState } from "react";
import FieldRenderer from "./FieldRenderer";
import { X } from "lucide-react";
import { useStore } from "../store";

export const BaseNode = ({
  id,
  label,
  data = {},
  customFields = [],
  inputHandles = [],
  outputHandles = [],
  children,
}) => {
  const [nodeData, setNodeData] = useState(data);
  const deleteNode = useStore((state) => state.deleteNode);
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleInputChange = (name, val) => {
    setNodeData((prev) => ({ ...prev, [name]: val }));
    updateNodeField(id, name, val);
  };

  return (
    <div className="group relative min-w-[260px] bg-[var(--node-bg)] border-2 border-[var(--node-border)] rounded-2xl shadow-xl transition-all hover:border-[var(--node-accent)] overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[var(--input-bg)] border-b border-[var(--node-border)]">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--node-accent)] animate-pulse shadow-[0_0_8px_var(--node-accent)]" />
          <span className="text-[11px] font-black uppercase tracking-widest text-default-500">{label}</span>
        </div>
        
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
          <button 
            onClick={() => deleteNode(id)} 
            className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors group/btn"
          >
            <X className="w-4 h-4 text-slate-400 group-hover/btn:text-red-500 cursor-pointer" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-4">
        {/* Node ID Badge */}
        <div className="bg-[var(--node-accent)]/10 px-3 py-1.5 rounded-lg text-center font-mono text-[10px] text-[var(--node-accent)] font-bold border border-[var(--node-accent)]/20 shadow-inner">
          {nodeData.inputName || nodeData.textName || id}
        </div>

        <div className="flex flex-col gap-4">
          {customFields?.map((field, index) => (
            <FieldRenderer
              key={index}
              field={field}
              value={nodeData[field.name]}
              onChange={handleInputChange}
              label={field.label}
            />
          ))}
        </div>
        {children}
      </div>

      {/* Target Handles (Left) */}
      {inputHandles.map((h, i) => (
        <Handle 
          key={i} 
          type="target" 
          position={Position.Left} 
          id={h.id} 
          // Spacing logic: Uses h.style if provided, otherwise defaults to equal spacing
          style={{ 
            ...h.style, 
            top: h.style?.top || `${(i + 1) * (100 / (inputHandles.length + 1))}%` 
          }}
          className="!w-3.5 !h-3.5 !bg-[var(--node-bg)] !border-2 !border-[var(--node-accent)] !-left-2 hover:!scale-125 transition-transform shadow-sm" 
        />
      ))}
      
      {/* Source Handles (Right) */}
      {outputHandles.map((h, i) => (
        <Handle 
          key={i} 
          type="source" 
          position={Position.Right} 
          id={h.id} 
          style={{ 
            ...h.style, 
            top: h.style?.top || `${(i + 1) * (100 / (outputHandles.length + 1))}%` 
          }}
          className="!w-3.5 !h-3.5 !bg-[var(--node-bg)] !border-2 !border-[var(--node-accent)] !-right-2 hover:!scale-125 transition-transform shadow-sm" 
        />
      ))}
    </div>
  );
};
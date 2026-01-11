import { useState, useEffect, useCallback, useRef } from "react";
import { Handle, Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const [handles, setHandles] = useState([]);

  const textareaRef = useRef(null);
  const updateNodeField = useStore((state) => state.updateNodeField);

  const updateHandlesForVariables = useCallback(
    (text) => {
      const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
      const matches = [...text.matchAll(regex)];
      const uniqueVars = [...new Set(matches.map((m) => m[1]))];

      const newHandles = uniqueVars.map((name, index) => ({
        id: `${id}-${name}`,
        variable: name,
        top: 25 + index * 18,
      }));

      setHandles(newHandles);
    },
    [id]
  );

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleTextChange = (name, value) => {
    setCurrText(value);
    updateNodeField(id, name, value);
    updateHandlesForVariables(value);
  };

  useEffect(() => {
    updateHandlesForVariables(currText);
    resizeTextarea();
  }, []);

  useEffect(() => {
    resizeTextarea();
  }, [currText]);

  const customFields = [
    {
      label: "Text Content",
      name: "text",
      type: "textarea",
      value: currText,
      inputRef: textareaRef,
    },
  ];

  return (
    <BaseNode
      id={id}
      label="Text Node"
      data={data}
      customFields={customFields}
      inputHandles={[]}
      outputHandles={[{ id: `${id}-output` }]}
      onChange={handleTextChange}
    >
      {handles.map((handle) => (
        <div
          key={handle.id}
          className="absolute left-0 w-full"
          style={{ top: `${handle.top}%` }}
        >
          <Handle
            type="target"
            position={Position.Left}
            id={handle.id}
            className="!w-3 !h-3 !bg-[var(--node-bg)] !border-2 !border-orange-400 !-left-2 hover:!scale-125 transition-transform"
          />

          <div className="absolute -left-10 -top-1 px-1 bg-[var(--node-bg)] border border-[var(--node-border)] rounded text-[9px] font-bold text-orange-500 shadow-sm pointer-events-none">
            {handle.variable}
          </div>
        </div>
      ))}

      <div className="mt-2 text-[10px] text-default-400 italic leading-tight">
        Tip: Use <span className="font-mono text-orange-400">{"{{variable}}"}</span>{" "}
        to create inputs.
      </div>
    </BaseNode>
  );
};

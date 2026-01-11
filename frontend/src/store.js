import { create } from "zustand";
import { addEdge, applyNodeChanges, applyEdgeChanges, getBezierPath, EdgeLabelRenderer } from "reactflow";
import React from "react";
import { FiX } from "react-icons/fi";

// Zustand store
export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    newIDs[type] = (newIDs[type] || 0) + 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
    });
  },

  deleteEdge: (edgeId) => {
    set({ edges: get().edges.filter((e) => e.id !== edgeId) });
  },

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          id: `${connection.source}-${connection.target}-${Date.now()}`,
          type: "deletable",
          animated: true,
          style: { strokeWidth: 2, stroke: "#6366f1" },
          markerEnd: { type: "arrowclosed", color: "#6366f1" },
        },
        get().edges
      ),
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }
        return node;
      }),
    });
  },
}));

// Inline deletable edge component (like n8n) - can be used in ReactFlow edgeTypes
export const DeletableEdge = (props) => {
  const { id, sourceX, sourceY, targetX, targetY } = props;
  const deleteEdge = useStore((s) => s.deleteEdge);

  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <>
      <path
        d={path}
        fill="none"
        stroke="#6366f1"
        strokeWidth={2}
        className="react-flow__edge-path"
      />

      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "all",
          }}
        >
          <button
            onClick={() => deleteEdge(id)}
            className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center shadow-md hover:scale-110 transition"
          >
            <FiX size={12} />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};

// Usage example in ReactFlow
export const edgeTypes = { deletable: DeletableEdge };

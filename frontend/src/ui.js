'use client';

import { useState, useRef, useCallback } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

// Import Node Components
import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";
import { NumberInputNode } from "./nodes/numberInputNode";
import { CheckboxNode } from "./nodes/checkBoxNode";
import { ColorPickerNode } from "./nodes/colorPickerNode";
import { MultiplierNode } from "./nodes/multiplierNode";
import { StringConcatenateNode } from "./nodes/stringConcatenateNode";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

// Map node type strings to custom node components
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  numberInput: NumberInputNode,
  checkboxNode: CheckboxNode,
  stringConcatenate: StringConcatenateNode,
  colorPicker: ColorPickerNode,
  multiplierNode: MultiplierNode,
};

// Zustand selector for store
const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  // Handle dropping a node from the toolbar onto the canvas
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      if (!reactFlowWrapper.current || !reactFlowInstance) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const rawData = event.dataTransfer.getData("application/reactflow");

      if (!rawData) return;

      const appData = JSON.parse(rawData);
      const type = appData?.nodeType;

      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);

      const newNode = {
        id: nodeID,
        type,
        position,
        data: { id: nodeID, nodeType: type },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  // Allow drag over
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div
      ref={reactFlowWrapper}
      className="relative w-full h-[calc(100vh-140px)] bg-[var(--bg-main)] transition-colors duration-300"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapToGrid={true}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        connectionLineStyle={{
          stroke: "var(--node-accent)",
          strokeWidth: 2,
        }}
        className="w-full h-full" // ensure full size
      >
        {/* Grid Background */}
        <Background
          color="var(--node-accent)"
          gap={gridSize}
          size={1}
          opacity={0.1}
          className="pointer-events-none"
        />

        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
};

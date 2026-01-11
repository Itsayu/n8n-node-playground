import { BaseNode } from "../components/BaseNode";

export const NumberInputNode = (props) => {
  const { id, data } = props;

  const customFields = [
    { 
      label: "Initial Value", 
      name: "numberValue", 
      type: "number", 
      default: data?.numberValue || 0 
    },
    { 
      label: "Variable Name", 
      name: "inputName", 
      type: "text", 
      default: data?.inputName || id.replace("numberInput-", "num_") 
    },
  ];

  // Output handle on the right to send the number to math or LLM nodes
  const outputHandles = [
    { 
      id: `${id}-output`,
      style: { top: '50%' } 
    }
  ];

  return (
    <BaseNode
      id={id}
      label="Number Input"
      data={data}
      customFields={customFields}
      inputHandles={[]} // No inputs for a source node
      outputHandles={outputHandles}
    >
      {/* Decorative slider icon or helper text to make it unique */}
      <div className="flex items-center justify-between mt-1 px-1">
        <span className="text-[9px] text-default-400 font-medium italic">
          Numeric Constant
        </span>
        <div className="flex gap-1">
          <div className="w-1 h-1 rounded-full bg-default-300"></div>
          <div className="w-1 h-1 rounded-full bg-default-300"></div>
          <div className="w-1 h-1 rounded-full bg-default-300"></div>
        </div>
      </div>
    </BaseNode>
  );
};
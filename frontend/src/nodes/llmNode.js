import { BaseNode } from "../components/BaseNode";

export const LLMNode = (props) => {
  const { id, data } = props;

  // Custom fields for configuration
  const customFields = [
    {
      label: "Model",
      name: "model",
      type: "select",
      options: ["GPT-4o", "Claude 3.5 Sonnet", "Gemini 1.5 Pro"],
      default: "GPT-4o",
    },
  ];

  // Logic for handles with significant gaps
  const inputHandles = [
    { 
      id: `${id}-system`, 
      style: { top: `${100 / 3}%` } 
    },
    { 
      id: `${id}-prompt`, 
      style: { top: `${200 / 3}%` } 
    },
  ];

  const outputHandles = [
    { 
      id: `${id}-response`, 
      style: { top: '50%' } 
    }
  ];

  return (
    <BaseNode
      id={id}
      label="LLM Engine"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    >
      <div className="mt-2 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_5px_rgba(99,102,241,0.5)]" />
          <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">AI Logic</span>
        </div>
        <p className="text-[10px] text-default-400 leading-relaxed italic">
          Processes system and prompt inputs to generate a response.
        </p>
      </div>
    </BaseNode>
  );
};
import { BaseNode } from "../components/BaseNode";

export const OutputNode = (props) => {
  const { id, data } = props;

  // Modern field definitions for NextUI FieldRenderer
  const customFields = [
    {
      label: "Field Name",
      name: "outputName",
      type: "text",
      // Provides a cleaner default name if one isn't already in data
      default: data?.outputName || id.replace("customOutput-", "out_"),
    },
    {
      label: "Output Type",
      name: "outputType",
      type: "select",
      options: ["Text", "Image", "File", "Video"],
      default: "Text",
    },
  ];

  // Logic for handles
  // Input on the left to receive data from other nodes
  const inputHandles = [
    { 
      id: `${id}-value`, 
      style: { top: '50%' } // Centered vertically
    }
  ];

  // Outputs are usually empty for a terminal "Output" node
  const outputHandles = [];

  return (
    <BaseNode
      id={id}
      label="Output"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    >
      {/* Optional: Add a small preview area or status indicator inside the node */}
      <div className="mt-2 p-2 border border-dashed border-default-300 rounded-lg bg-default-50/50">
        <p className="text-[9px] text-center text-default-400 italic">
          Terminal Node: Data ends here
        </p>
      </div>
    </BaseNode>
  );
};
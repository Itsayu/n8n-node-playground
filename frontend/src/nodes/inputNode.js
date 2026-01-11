import { BaseNode } from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const customFields = [
    {
      label: "Name",
      name: "inputName",
      type: "text",
      placeholder: "Enter input name",
      default: data?.inputName || "",
    },
    {
      label: "Type",
      name: "inputType",
      type: "select",
      options: ["Text", "File"],
      default: data?.inputType || "Text",
    },
  ];

  const inputHandles = [];
  const outputHandles = [{ id: `${id}-output` }];

  return (
    <BaseNode
      id={id}
      label="Input Node"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
    />
  );
};

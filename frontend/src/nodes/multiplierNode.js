import { BaseNode } from "../components/BaseNode";

export const MultiplierNode = (props: any) => {
  const { id, data } = props;

  // Custom fields for multiplier node
  const customFields = [
    { label: "Multiplier 1", name: "multiplier1", type: "number", default: 1 },
    { label: "Multiplier 2", name: "multiplier2", type: "number", default: 1 },
  ];

  // Input handles positions (evenly spaced)
  const inputHandles = [
    { id: `${id}-input1`, style: { top: "30%" } },
    { id: `${id}-input2`, style: { top: "60%" } },
  ];

  // Single output handle at bottom
  const outputHandles = [{ id: `${id}-output`, style: { bottom: "10%" } }];

  return (
    <BaseNode
      id={id}
      label="Multiplier"
      data={data}
      customFields={customFields}
      inputHandles={inputHandles}
      outputHandles={outputHandles}
      className="bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 shadow-md rounded-lg"
    />
  );
};

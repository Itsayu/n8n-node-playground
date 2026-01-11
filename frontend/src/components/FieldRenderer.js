import React from "react";
import { Checkbox, Input, Select, SelectItem, Textarea } from "@nextui-org/react";

const FieldRenderer = ({ field, value, onChange, label }) => {
  const handleInputChange = (e) => {
    // Handling both event objects and direct values from NextUI components
    const val = e.target ? e.target.value : e;
    onChange(field.name, val);
  };

  const sharedProps = {
    label: label,
    variant: "flat", // Using 'flat' gives a modern, soft look that works well with dark mode
    labelPlacement: "outside",
    placeholder: `Enter ${label.toLowerCase()}...`,
    radius: "lg",
    classNames: {
      label: "text-[10px] font-bold uppercase tracking-wider text-default-500 ml-1",
      inputWrapper: "bg-default-100 dark:bg-default-50/50 group-data-[focus=true]:border-indigo-500 group-data-[focus=true]:ring-1 group-data-[focus=true]:ring-indigo-500",
      input: "text-sm",
    },
  };

  switch (field.type) {
    case "select":
      return (
        <Select
          {...sharedProps}
          selectedKeys={value ? [value] : []}
          onSelectionChange={(keys) => onChange(field.name, Array.from(keys)[0])}
        >
          {field.options.map((option) => (
            <SelectItem key={option} value={option} className="text-default-700">
              {option}
            </SelectItem>
          ))}
        </Select>
      );

    case "textarea":
      return (
        <Textarea
          {...sharedProps}
          value={value}
          onChange={handleInputChange}
          minRows={3}
          maxRows={6}
        />
      );

    case "number":
      return (
        <Input
          {...sharedProps}
          type="number"
          value={value}
          onChange={handleInputChange}
        />
      );

    case "checkbox":
      return (
        <div className="flex items-center px-1 py-2">
          <Checkbox
            isSelected={!!value}
            onValueChange={(isSelected) => onChange(field.name, isSelected)}
            color="primary"
            classNames={{
              label: "text-xs font-bold uppercase text-default-500",
            }}
          >
            {label}
          </Checkbox>
        </div>
      );

    case "text":
    default:
      return (
        <Input
          {...sharedProps}
          type="text"
          value={value}
          onChange={handleInputChange}
        />
      );
  }
};

export default FieldRenderer;
import React from "react";
import { applyMask } from "../../utils/format";
import { fieldClass } from "./fieldStyles";

const Input = ({
  required,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  maxLength,
  mask,
  className = "",
  ...rest
}) => {
  const handleChange = (e) => {
    onChange({
      target: {
        name,
        value: applyMask(e.target.value, mask),
      },
    });
  };

  return (
    <input
      id={name}
      required={required}
      maxLength={maxLength}
      type={type}
      value={value}
      onChange={handleChange}
      name={name}
      placeholder={placeholder}
      className={`${fieldClass} ${className}`}
      {...rest}
    />
  );
};

export default Input;

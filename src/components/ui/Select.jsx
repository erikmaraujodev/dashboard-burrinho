import { fieldClass } from "./fieldStyles";

const Select = ({
  name,
  value,
  onChange,
  required,
  options = [],
  placeholder = "Selecione...",
  className = "",
}) => {
  return (
    <select
      id={name}
      name={name}
      value={value}
      required={required}
      onChange={onChange}
      className={`${fieldClass} ${className}`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;

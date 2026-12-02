import { fieldClass } from "./fieldStyles";

const Textarea = ({ name, value, onChange, placeholder, required, rows = 3, className = "" }) => {
  return (
    <textarea
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      rows={rows}
      className={`${fieldClass} ${className}`}
    />
  );
};

export default Textarea;

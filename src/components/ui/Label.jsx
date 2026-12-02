const Label = ({ htmlFor, children, required = false }) => {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-semibold text-ink dark:text-slate-200"
    >
      {children}
      {required && <span className="ml-1 text-brand">*</span>}
    </label>
  );
};

export default Label;

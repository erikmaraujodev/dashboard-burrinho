const variants = {
  primary: "bg-brand text-white hover:bg-brand-hover shadow-sm",
  secondary: "bg-navy text-white hover:bg-navy-hover shadow-sm",
  outline:
    "border border-line text-ink hover:bg-mist dark:border-night-line dark:text-white dark:hover:bg-white/5",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const Button = ({
  variant = "primary",
  className = "",
  children,
  type = "button",
  onClick,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-semibold cursor-pointer ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

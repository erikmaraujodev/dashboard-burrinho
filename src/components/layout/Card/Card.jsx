import { Link } from "react-router-dom";

const Card = ({ title, button, children, className = "" }) => {
  return (
    <div
      className={`
        rounded-2xl border border-line bg-white shadow-sm shadow-navy/5
        dark:border-night-line dark:bg-night-card dark:text-white
        ${className}
      `}
    >
      {title && (
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 dark:border-night-line">
          <h3 className="text-lg font-bold text-ink dark:text-white">{title}</h3>
          {button && (
            <Link
              className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover"
              to={`/${button}/novo`}
            >
              Novo
            </Link>
          )}
        </div>
      )}

      <div className="p-6">{children}</div>
    </div>
  );
};

export default Card;

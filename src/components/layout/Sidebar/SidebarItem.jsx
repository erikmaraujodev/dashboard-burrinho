import { NavLink } from "react-router-dom";

export default function SidebarItem({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      title={label}
      className={({ isActive }) => `
        flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 font-semibold md:justify-start
        ${
          isActive
            ? "bg-brand-soft text-brand-deep dark:bg-brand/15 dark:text-brand"
            : "text-muted hover:bg-mist hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
        }
      `}
    >
      <Icon size={22} strokeWidth={1.75} className="shrink-0" />
      <span className="hidden md:inline">{label}</span>
    </NavLink>
  );
}

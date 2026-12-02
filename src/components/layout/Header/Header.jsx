import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import UserDropdown from "./UserDropdown";
import mascote from "../../../assets/mascote.png";

const Header = () => {
  return (
    <header className="flex items-center justify-between border-b border-line bg-white/90 px-4 py-2 backdrop-blur md:px-8 dark:border-night-line dark:bg-night-card">
      <Link to="/" className="flex items-center gap-3" aria-label="Voltar para o início">
        <img src={mascote} alt="" className="h-10 w-auto" />
        <span className="font-display text-lg font-bold text-ink dark:text-white">
          Cupom do <span className="text-brand">Burrinho</span>
        </span>
        <span className="hidden rounded-full bg-mist-deep/70 px-2.5 py-0.5 text-xs font-semibold text-navy sm:inline dark:bg-white/10 dark:text-sky-200">
          Painel
        </span>
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <UserDropdown />
      </div>
    </header>
  );
};

export default Header;

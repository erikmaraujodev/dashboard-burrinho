const POSITIVOS = ["ativo", "ativa", "disponivel", "disponível"];

const StatusBadge = ({ value }) => {
  if (!value) return "–";
  const positivo = POSITIVOS.includes(String(value).toLowerCase());

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        positivo
          ? "bg-mist-deep/70 text-navy dark:bg-white/10 dark:text-sky-200"
          : "bg-slate-100 text-muted dark:bg-white/5 dark:text-slate-300"
      }`}
    >
      {value}
    </span>
  );
};

export default StatusBadge;

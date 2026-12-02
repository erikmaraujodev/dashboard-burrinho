import Button from "./Button";

export default function Modal({
  open = false,
  title = "Excluir item?",
  description = "Tem certeza de que deseja excluir este item? Essa ação não pode ser desfeita.",
  confirmLabel = "Excluir",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel?.();
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-xl dark:border-night-line dark:bg-night-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-description"
      >
        <h2
          id="delete-modal-title"
          className="text-lg font-bold text-ink dark:text-white"
        >
          {title}
        </h2>

        <p
          id="delete-modal-description"
          className="mt-2 text-sm text-muted dark:text-slate-300"
        >
          {description}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

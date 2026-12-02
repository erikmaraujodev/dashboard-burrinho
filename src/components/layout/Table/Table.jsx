import mascote from "../../../assets/mascote.png";

const Table = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = "Nada por aqui ainda.",
}) => {
  if (!loading && data.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <img src={mascote} alt="" className="h-24 w-auto opacity-90" />
        <p className="text-sm text-muted dark:text-slate-300">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-line dark:border-night-line">
            {columns.map((column) => (
              <th
                key={column.accessor}
                className="px-4 py-3 text-left text-sm font-semibold text-muted dark:text-slate-300"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="border-b border-line/70 hover:bg-mist dark:border-night-line/70 dark:hover:bg-white/5"
            >
              {columns.map((column) => (
                <td
                  key={column.accessor}
                  className="px-4 py-3 text-sm text-ink dark:text-slate-100"
                >
                  {column.render ? column.render(row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/layout/Card/Card";
import Table from "../components/layout/Table/Table";
import Modal from "../components/ui/Modal";
import SearchInput from "../components/ui/SearchInput";
import StatusBadge from "../components/ui/StatusBadge";
import { loadRelations, relationLabel } from "../services/resources";
import { applyMask, formatDate, formatMoney } from "../utils/format";

const ResourceList = ({ config }) => {
  const [rows, setRows] = React.useState([]);
  const [lookups, setLookups] = React.useState({});
  const [loading, setLoading] = React.useState(true);
  const [erro, setErro] = React.useState("");
  const [busca, setBusca] = React.useState("");
  const [alvo, setAlvo] = React.useState(null);

  const carregar = React.useCallback(async () => {
    try {
      setErro("");
      const [dados, relacionados] = await Promise.all([
        config.service.getAll(),
        loadRelations(config),
      ]);
      setRows(dados);
      setLookups(relacionados);
    } catch (e) {
      setRows([]);
      setErro(e.message);
    } finally {
      setLoading(false);
    }
  }, [config]);

  React.useEffect(() => {
    carregar();
  }, [carregar]);

  const nomeDe = (row) => row[config.displayField] ?? `#${row[config.idField]}`;

  const confirmarExclusao = async () => {
    const row = alvo;
    setAlvo(null);
    try {
      await config.service.remove(row[config.idField]);
      await carregar();
    } catch (e) {
      setErro(e.message);
    }
  };

  const renderCelula = (col) => (row) => {
    const valor = row[col.accessor];
    switch (col.type) {
      case "status":
        return <StatusBadge value={valor} />;
      case "date":
        return formatDate(valor);
      case "datetime":
        return formatDate(valor, true);
      case "money":
        return formatMoney(valor);
      case "desconto": {
        if (valor === null || valor === undefined || valor === "") return "–";
        const percentual = String(row.TIPO_DESCONTO || "").toLowerCase().startsWith("perc");
        return percentual ? `${Number(valor)}%` : formatMoney(valor);
      }
      case "mask":
        return valor ? applyMask(valor, col.mask) : "–";
      case "relation":
        return relationLabel(col.relation, lookups, valor);
      default:
        return valor === null || valor === undefined || valor === "" ? "–" : String(valor);
    }
  };

  const columns = [
    ...config.columns.map((col) => ({
      header: col.header,
      accessor: col.accessor,
      render: renderCelula(col),
    })),
    {
      header: "Ações",
      accessor: "acoes",
      render: (row) => (
        <div className="flex gap-2">
          <Link
            to={`/${config.slug}/edit/${row[config.idField]}`}
            className="rounded-full bg-navy px-4 py-1 text-sm font-semibold text-white hover:bg-navy-hover cursor-pointer"
          >
            Editar
          </Link>
          <button
            type="button"
            onClick={() => setAlvo(row)}
            className="rounded-full border border-line px-4 py-1 text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer dark:border-night-line dark:text-red-400 dark:hover:bg-white/5"
          >
            Excluir
          </button>
        </div>
      ),
    },
  ];

  const termo = busca.trim().toLowerCase();
  const filtradas = !termo
    ? rows
    : rows.filter((row) => {
        const textos = Object.values(row).map(String);
        config.columns.forEach((col) => {
          if (col.relation) textos.push(String(relationLabel(col.relation, lookups, row[col.accessor])));
        });
        return textos.join(" ").toLowerCase().includes(termo);
      });

  return (
    <>
      <Card title={`Lista de ${config.label}`} button={config.slug}>
        {erro && (
          <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
            {erro}
          </p>
        )}
        <div className="mb-4 max-w-sm">
          <SearchInput value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
        <Table
          data={filtradas}
          columns={columns}
          loading={loading}
          emptyMessage={
            termo
              ? "Nenhum resultado para essa pesquisa."
              : "Nenhum registro por aqui ainda. Use o botão Novo para cadastrar."
          }
        />
      </Card>

      <Modal
        open={Boolean(alvo)}
        title={`Excluir ${config.singular.toLowerCase()}?`}
        description={
          alvo
            ? `Tem certeza de que deseja excluir "${nomeDe(alvo)}"? Essa ação não pode ser desfeita.`
            : ""
        }
        onConfirm={confirmarExclusao}
        onCancel={() => setAlvo(null)}
      />
    </>
  );
};

export default ResourceList;

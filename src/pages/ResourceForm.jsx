import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Card from "../components/layout/Card/Card";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import Select from "../components/ui/Select";
import Textarea from "../components/ui/Textarea";
import { loadRelations } from "../services/resources";
import { toInputValue, toPayloadValue } from "../utils/format";

const valoresIniciais = (config) =>
  Object.fromEntries(
    config.fields.map((f) => [
      f.name,
      f.type === "select" && f.options ? String(f.options[0]) : "",
    ])
  );

const ResourceForm = ({ config }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const editando = Boolean(id);

  const [valores, setValores] = React.useState(() => valoresIniciais(config));
  const [lookups, setLookups] = React.useState({});
  const [erro, setErro] = React.useState("");
  const [salvando, setSalvando] = React.useState(false);

  React.useEffect(() => {
    const carregar = async () => {
      try {
        const relacionados = await loadRelations(config);
        setLookups(relacionados);

        if (!editando) return;

        const registro = await config.service.getById(id);
        if (!registro) throw new Error(`${config.singular} não encontrado(a).`);

        const carregados = {};
        config.fields.forEach((f) => {
          // A senha nunca volta da API
          carregados[f.name] =
            f.type === "password" ? "" : toInputValue(f, registro[f.column ?? f.name]);
        });
        setValores(carregados);
      } catch (e) {
        setErro(e.message);
      }
    };
    carregar();
  }, [config, id, editando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValores((atual) => ({ ...atual, [name]: value }));
  };

  const handleSubmit = async (e) => {
    // Desativar função de mudar de página ao clicar no Salvar
    e.preventDefault();
    setErro("");
    setSalvando(true);

    try {
      const payload = {};
      config.fields.forEach((f) => {
        // Na edição, senha em branco = manter a atual
        if (f.type === "password" && !valores[f.name]) return;
        payload[f.name] = toPayloadValue(f, valores[f.name]);
      });

      const response = editando
        ? await config.service.update(id, payload)
        : await config.service.create(payload);

      navigate(`/${config.slug}`);
      alert(
        response?.message ||
          (editando ? "Registro atualizado com sucesso!" : "Registro cadastrado com sucesso!")
      );
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  };

  const opcoesDe = (f) => {
    let opcoes = f.relation
      ? (lookups[f.relation.resource] || []).map((row) => ({
          value: String(row[f.relation.value]),
          label: row[f.relation.label],
        }))
      : (f.options || []).map((o) => ({ value: String(o), label: String(o) }));

    // Se o valor salvo não estiver na lista (ex.: status diferente), mantém para não perder
    const atual = valores[f.name];
    if (atual && !opcoes.some((o) => o.value === String(atual))) {
      opcoes = [...opcoes, { value: String(atual), label: String(atual) }];
    }
    return opcoes;
  };

  const renderCampo = (f) => {
    const obrigatorio = f.required || (f.requiredOnCreate && !editando);
    const comum = { name: f.name, value: valores[f.name] ?? "", onChange: handleChange, required: obrigatorio };

    if (f.type === "select") {
      return <Select {...comum} options={opcoesDe(f)} />;
    }
    if (f.type === "textarea") {
      return <Textarea {...comum} placeholder={f.placeholder} />;
    }
    return (
      <>
        <Input
          {...comum}
          type={f.type}
          mask={f.mask}
          maxLength={f.maxLength}
          placeholder={f.placeholder}
          step={f.step}
          min={f.min}
          minLength={f.minLength}
          list={f.suggestions ? `${f.name}-opcoes` : undefined}
          autoComplete={f.type === "password" ? "new-password" : undefined}
        />
        {f.suggestions && (
          <datalist id={`${f.name}-opcoes`}>
            {f.suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        )}
      </>
    );
  };

  return (
    <Card title={`Informações de ${config.label}`}>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {config.fields.map((f) => {
          const obrigatorio = f.required || (f.requiredOnCreate && !editando);
          return (
            <div key={f.name} className={f.span === 2 ? "md:col-span-2" : ""}>
              <Label htmlFor={f.name} required={obrigatorio}>
                {editando && f.editLabel ? f.editLabel : f.label}
              </Label>
              {renderCampo(f)}
            </div>
          );
        })}

        {erro && (
          <p className="md:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
            {erro}
          </p>
        )}

        <div className="md:col-span-2 flex justify-end gap-3">
          <Link
            to={`/${config.slug}`}
            className="rounded-full border border-line px-5 py-2 text-sm font-semibold text-ink hover:bg-mist cursor-pointer dark:border-night-line dark:text-white dark:hover:bg-white/5"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={salvando}
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover cursor-pointer disabled:opacity-60"
          >
            {salvando ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </Card>
  );
};

export default ResourceForm;

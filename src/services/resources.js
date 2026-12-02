import { Users, Store, Ticket, Crown, BadgeCheck, Gift } from "lucide-react";
import { createService } from "./crud";

// =====================================================================
// Configuração dos recursos da API Cupom do Burrinho.
// Cada recurso gera automaticamente: menu, lista, formulário e atalho
// na página inicial. Para ajustar campos/colunas, mexa só aqui.
//
// field:  name = chave enviada à API | column = chave lida da API (se diferente)
//         type = text | email | password | number | date | datetime-local
//                | select | textarea | tel | url
//         relation = { resource, value, label }  -> vira select com dados de outro recurso
// column: type = status | date | datetime | money | mask | relation
// =====================================================================

const STATUS = ["Ativo", "Inativo"];

export const resources = {
  usuarios: {
    slug: "usuarios",
    endpoint: "/usuarios/",
    label: "Usuários",
    singular: "Usuário",
    icon: Users,
    idField: "ID_USUARIO",
    displayField: "NOME",
    fields: [
      { name: "NOME", label: "Nome", required: true, span: 2 },
      { name: "CPF", label: "CPF", required: true, mask: "999.999.999-99", maxLength: 14, placeholder: "000.000.000-00" },
      { name: "TELEFONE", label: "Telefone", type: "tel", mask: "(99) 99999-9999", maxLength: 15, placeholder: "(00) 00000-0000" },
      { name: "EMAIL", label: "E-mail", type: "email", required: true },
      { name: "STATUS", label: "Status", type: "select", options: ["ATIVO", "INATIVO"], required: true },
      {
        name: "SENHA",
        label: "Senha",
        editLabel: "Nova senha (opcional)",
        type: "password",
        requiredOnCreate: true,
        minLength: 6,
        placeholder: "Mínimo de 6 caracteres",
      },
    ],
    columns: [
      { header: "Nome", accessor: "NOME" },
      { header: "CPF", accessor: "CPF", type: "mask", mask: "999.999.999-99" },
      { header: "E-mail", accessor: "EMAIL" },
      { header: "Telefone", accessor: "TELEFONE", type: "mask", mask: "(99) 99999-9999" },
      { header: "Cadastro", accessor: "DATA_CADASTRO", type: "date" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },

  lojas: {
    slug: "lojas",
    endpoint: "/lojas/",
    label: "Lojas",
    singular: "Loja",
    icon: Store,
    idField: "ID_LOJA",
    displayField: "NOME",
    fields: [
      { name: "NOME", label: "Nome", required: true, span: 2 },
      { name: "CATEGORIA", label: "Categoria", placeholder: "Ex.: Restaurante" },
      { name: "STATUS", label: "Status", type: "select", options: STATUS, required: true },
      { name: "DESCRICAO", label: "Descrição", type: "textarea", span: 2 },
      { name: "LOGRADOURO", label: "Logradouro", span: 2 },
      { name: "NUMERO", label: "Número" },
      { name: "COMPLEMENTO", label: "Complemento" },
      { name: "BAIRRO", label: "Bairro" },
      { name: "CIDADE", label: "Cidade" },
      { name: "ESTADO", label: "Estado (UF)", maxLength: 2, placeholder: "SP" },
      { name: "SITE", label: "Site", type: "url", placeholder: "https://" },
    ],
    columns: [
      { header: "Nome", accessor: "NOME" },
      { header: "Categoria", accessor: "CATEGORIA" },
      { header: "Cidade", accessor: "CIDADE" },
      { header: "UF", accessor: "ESTADO" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },

  cupons: {
    slug: "cupons",
    endpoint: "/cupons/",
    label: "Cupons",
    singular: "Cupom",
    icon: Ticket,
    idField: "ID_CUPOM",
    displayField: "TITULO",
    fields: [
      { name: "TITULO", label: "Título", required: true, span: 2 },
      { name: "DESCRICAO", label: "Descrição", type: "textarea", span: 2 },
      {
        name: "FK_LOJAS_ID_LOJA",
        label: "Loja",
        type: "select",
        required: true,
        relation: { resource: "lojas", value: "ID_LOJA", label: "NOME" },
      },
      {
        name: "TIPO_DESCONTO",
        label: "Tipo de desconto",
        required: true,
        suggestions: ["Percentual", "Valor fixo"],
      },
      { name: "VALOR_DESCONTO", label: "Valor do desconto", type: "number", step: "0.01", min: "0", required: true },
      { name: "VALOR_MINIMO", label: "Valor mínimo da compra (R$)", type: "number", step: "0.01", min: "0" },
      { name: "DATA_INICIO", label: "Início", type: "date", required: true },
      { name: "DATA_FIM", label: "Fim", type: "date", required: true },
      { name: "STATUS", label: "Status", type: "select", options: STATUS, required: true },
    ],
    columns: [
      { header: "Título", accessor: "TITULO" },
      { header: "Loja", accessor: "FK_LOJAS_ID_LOJA", type: "relation", relation: { resource: "lojas", value: "ID_LOJA", label: "NOME" } },
      { header: "Tipo", accessor: "TIPO_DESCONTO" },
      { header: "Desconto", accessor: "VALOR_DESCONTO", type: "desconto" },
      { header: "Mínimo", accessor: "VALOR_MINIMO", type: "money" },
      { header: "Início", accessor: "DATA_INICIO", type: "date" },
      { header: "Fim", accessor: "DATA_FIM", type: "date" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },

  planos: {
    slug: "planos",
    endpoint: "/planos/",
    label: "Planos",
    singular: "Plano",
    icon: Crown,
    idField: "ID_PLANO",
    displayField: "NOME",
    fields: [
      { name: "NOME", label: "Nome", required: true, span: 2 },
      { name: "DESCRICAO", label: "Descrição", type: "textarea", span: 2 },
      { name: "PRECO", label: "Preço (R$)", type: "number", step: "0.01", min: "0" },
      { name: "DURACAO", label: "Duração (dias)", type: "number", min: "1" },
      { name: "STATUS", label: "Status", type: "select", options: STATUS, required: true },
    ],
    columns: [
      { header: "Nome", accessor: "NOME" },
      { header: "Preço", accessor: "PRECO", type: "money" },
      { header: "Duração (dias)", accessor: "DURACAO" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },

  assinaturas: {
    slug: "assinaturas",
    endpoint: "/assinaturas/",
    label: "Assinaturas",
    singular: "Assinatura",
    icon: BadgeCheck,
    idField: "ID_ASSINATURA",
    fields: [
      {
        name: "FK_PLANOS_ID_PLANO",
        label: "Plano",
        type: "select",
        required: true,
        span: 2,
        relation: { resource: "planos", value: "ID_PLANO", label: "NOME" },
      },
      { name: "DATA_INICIO", label: "Início", type: "date", required: true },
      { name: "DATA_FIM", label: "Fim", type: "date", required: true },
      { name: "STATUS", label: "Status", type: "select", options: STATUS, required: true },
    ],
    columns: [
      { header: "Código", accessor: "ID_ASSINATURA" },
      { header: "Plano", accessor: "FK_PLANOS_ID_PLANO", type: "relation", relation: { resource: "planos", value: "ID_PLANO", label: "NOME" } },
      { header: "Início", accessor: "DATA_INICIO", type: "date" },
      { header: "Fim", accessor: "DATA_FIM", type: "date" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },

  // Atenção: a API de resgates recebe as chaves em minúsculas
  // (id_usuario, id_cupom, data_resgate) e devolve em maiúsculas.
  resgates: {
    slug: "resgates",
    endpoint: "/resgate_cupom/",
    label: "Resgates",
    singular: "Resgate",
    icon: Gift,
    idField: "ID_RESGATE",
    fields: [
      {
        name: "id_usuario",
        column: "ID_USUARIO",
        label: "Usuário",
        type: "select",
        required: true,
        relation: { resource: "usuarios", value: "ID_USUARIO", label: "NOME" },
      },
      {
        name: "id_cupom",
        column: "ID_CUPOM",
        label: "Cupom",
        type: "select",
        required: true,
        relation: { resource: "cupons", value: "ID_CUPOM", label: "TITULO" },
      },
      {
        name: "data_resgate",
        column: "DATA_RESGATE",
        label: "Data do resgate (opcional)",
        type: "datetime-local",
        span: 2,
      },
    ],
    columns: [
      { header: "Código", accessor: "ID_RESGATE" },
      { header: "Usuário", accessor: "ID_USUARIO", type: "relation", relation: { resource: "usuarios", value: "ID_USUARIO", label: "NOME" } },
      { header: "Cupom", accessor: "ID_CUPOM", type: "relation", relation: { resource: "cupons", value: "ID_CUPOM", label: "TITULO" } },
      { header: "Resgatado em", accessor: "DATA_RESGATE", type: "datetime" },
      { header: "Código do cupom", accessor: "CODIGO" },
      { header: "Usado em", accessor: "DATA_USO", type: "datetime" },
      { header: "Status", accessor: "STATUS", type: "status" },
    ],
  },
};

// Cada recurso ganha seu serviço (getAll, getById, create, update, remove)
Object.values(resources).forEach((r) => {
  r.service = createService(r.endpoint);
});

export const resourceList = Object.values(resources);

// Carrega os registros dos recursos relacionados (para selects e nomes nas tabelas)
export const loadRelations = async (config) => {
  const slugs = new Set();
  config.fields.forEach((f) => f.relation && slugs.add(f.relation.resource));
  config.columns.forEach((c) => c.relation && slugs.add(c.relation.resource));

  const entries = await Promise.all(
    [...slugs].map(async (slug) => {
      try {
        return [slug, await resources[slug].service.getAll()];
      } catch {
        return [slug, []];
      }
    })
  );
  return Object.fromEntries(entries);
};

export const relationLabel = (relation, lookups, id) => {
  if (id === null || id === undefined || id === "") return "–";
  const item = (lookups[relation.resource] || []).find(
    (row) => String(row[relation.value]) === String(id)
  );
  return item ? item[relation.label] : `#${id}`;
};

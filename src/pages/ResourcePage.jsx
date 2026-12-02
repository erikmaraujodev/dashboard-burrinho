import { Navigate, useParams } from "react-router-dom";
import { resources } from "../services/resources";
import ResourceList from "./ResourceList";
import ResourceForm from "./ResourceForm";

// Escolhe o recurso pela URL (/lojas, /cupons/novo, /planos/edit/3 ...)
const ResourcePage = ({ mode }) => {
  const { resource, id } = useParams();
  const config = Object.hasOwn(resources, resource) ? resources[resource] : null;

  if (!config) return <Navigate to="/" replace />;

  // key remonta a tela ao trocar de recurso/registro (zera estados antigos)
  const key = `${resource}-${id ?? mode}`;
  return mode === "list" ? (
    <ResourceList key={key} config={config} />
  ) : (
    <ResourceForm key={key} config={config} />
  );
};

export default ResourcePage;

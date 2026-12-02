import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Card from "../components/layout/Card/Card";
import { resourceList } from "../services/resources";
import mascote from "../assets/mascote.png";

const Home = () => {
  const [totais, setTotais] = React.useState({});

  React.useEffect(() => {
    const carregar = async () => {
      const resultados = await Promise.allSettled(
        resourceList.map((r) => r.service.getAll())
      );
      const novos = {};
      resourceList.forEach((r, i) => {
        novos[r.slug] = resultados[i].status === "fulfilled" ? resultados[i].value.length : null;
      });
      setTotais(novos);
    };
    carregar();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <section className="flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-line bg-white px-6 py-6 shadow-sm shadow-navy/5 md:px-10 dark:border-night-line dark:bg-night-card">
        <div className="max-w-lg">
          <h2 className="text-2xl font-extrabold leading-tight text-ink md:text-3xl dark:text-white">
            Painel do clube do Burrinho
          </h2>
          <p className="mt-2 text-muted dark:text-slate-300">
            Gerencie usuários, lojas parceiras, cupons, planos, assinaturas e resgates do clube.
          </p>
        </div>
        <img src={mascote} alt="" className="hidden h-36 w-auto drop-shadow-lg sm:block" />
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {resourceList.map(({ slug, label, icon: Icon }) => (
          <Link key={slug} to={`/${slug}`} className="group">
            <Card className="group-hover:border-brand">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-peach text-brand-deep">
                  <Icon size={22} />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-muted dark:text-slate-300">{label}</p>
                  <p className="font-display text-2xl font-extrabold text-ink dark:text-white">
                    {totais[slug] ?? "–"}
                  </p>
                </div>
                <ArrowRight size={20} className="text-muted group-hover:text-brand" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;

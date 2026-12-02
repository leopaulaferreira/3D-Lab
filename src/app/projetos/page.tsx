import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/catalog";
import { canonical } from "@/lib/seo";

export const metadata = {
  ...canonical("/projetos"),
  title: "Laboratório de design",
  description:
    "Conheça os estudos de forma, superfície e fabricação digital da LeoMaker.",
};

export default async function Laboratory({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const categories = [...new Set(projects.map((project) => project.category))];
  const filtered = projects.filter(
    (project) => !categoria || project.category === categoria,
  );
  return (
    <section className="lab-archive">
      <div className="lab-masthead">
        <h1>
          Laboratório<span>.</span>
        </h1>
        <p>
          Estudos de forma, textura e fabricação digital do estúdio LeoMaker.
        </p>
      </div>
      <nav
        className="lab-filters"
        aria-label="Filtrar estudos por categoria"
      >
        <Link href="/projetos" aria-current={!categoria ? "page" : undefined}>
          Todos
        </Link>
        {categories.map((name) => (
          <Link
            key={name}
            href={`/projetos?categoria=${encodeURIComponent(name)}`}
            aria-current={categoria === name ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      {filtered.map((project) => (
        <article className="lab-feature" key={project.id}>
          <Link
            href={`/projetos/${project.slug}`}
            className="lab-visual"
            aria-label={`Ver estudo: ${project.title}`}
          >
            <Image
              src={project.images[0]}
              width={1536}
              height={1024}
              sizes="(max-width:760px) 90vw, 58vw"
              alt="Composição conceitual de vasos com relevos em espiral"
              preload
            />
            <span className="lab-caption">Imagem conceitual · IA</span>
          </Link>
          <div className="lab-feature-text">
            <span className="lab-kicker">
              {project.category} / Estudo de forma
            </span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <dl className="lab-spec">
              <dt>Material em estudo</dt>
              <dd>{project.materials.join(", ")}</dd>
              <dt>Etapa</dt>
              <dd>Conceito visual</dd>
            </dl>
            <Link className="lab-action" href={`/projetos/${project.slug}`}>
              Abrir estudo <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
        </article>
      ))}
      {!filtered.length && (
        <div className="empty">
          <h2>Nenhum estudo nesta categoria.</h2>
          <Link href="/projetos">Ver todos os estudos</Link>
        </div>
      )}
    </section>
  );
}

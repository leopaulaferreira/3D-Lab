import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/catalog";
import { Gallery } from "@/components/gallery";
import { canonical } from "@/lib/seo";
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    ...canonical(`/projetos/${slug}`),
    title: project.title,
    description: project.summary,
  };
}
export default async function Study({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <section className="lab-archive">
      <Link className="lab-back" href="/projetos">
        <ArrowLeft size={16} aria-hidden /> Laboratório
      </Link>
      <div className="lab-study-title">
        <span className="lab-kicker">
          {project.category} / Estudo de forma
        </span>
        <h1>{project.title}</h1>
      </div>
      <div className="lab-study">
        <div>
          <Gallery images={project.images} name={project.title} />
        </div>
        <div className="lab-notes">
          <h2>O desenho</h2>
          <p>{project.description}</p>
          <h2>Material e prototipagem</h2>
          <p>
            {project.materials.join(", ")}. {project.challenges}
          </p>
          <h2>Resultado visual</h2>
          <p>{project.result} A ilustração foi criada com IA.</p>
          <Link
            className="lab-action"
            href={`/personalizados?produto=${encodeURIComponent(project.title)}`}
          >
            Criar algo semelhante <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

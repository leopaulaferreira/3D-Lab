import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { collections, products, projects } from "@/data/catalog";
import { Process, ProductGrid } from "@/components/ui";
import { brand } from "@/lib/config";
import { canonical } from "@/lib/seo";

export const metadata = canonical("/");

export default function Home() {
  return (
    <>
      <section className="studio-hero">
        <div className="studio-intro">
          <span className="eyebrow">Design &amp; fabricação digital</span>
          <h1 aria-label={brand.slogan}>
            Ideias ganham
            <br />
            <em>forma.</em>
          </h1>
          <p>
            Objetos de design, miniaturas e peças personalizadas. Explore os
            estudos do estúdio e as possibilidades de criar uma peça sua.
          </p>
          <div className="actions">
            <Link className="button" href="/produtos">
              Explorar produtos <ArrowRight aria-hidden size={18} />
            </Link>
            <Link className="text-link" href="/personalizados">
              Criar sob medida
            </Link>
          </div>
        </div>
        <figure className="studio-figure">
          <Image
            src={projects[0].images[0]}
            alt="Estudo ilustrativo de dois vasos com relevos em espiral, um areia e outro terracota"
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 100vw, 56vw"
            preload
          />
          <figcaption>
            <Link href={`/projetos/${projects[0].slug}`}>
              {projects[0].title} ↗
            </Link>{" "}
            <span>Imagem conceitual · IA</span>
          </figcaption>
        </figure>
      </section>
      <section>
        <div className="section-title">
          <div>
            <span className="eyebrow">Coleções</span>
            <h2>Encontre sua próxima criação.</h2>
          </div>
          <Link href="/colecoes">Ver coleções ↗</Link>
        </div>
        <div className="collections">
          {collections.map((c) => (
            <Link key={c.id} href={`/colecoes/${c.slug}`}>
              <Image
                src={c.coverImage}
                width={680}
                height={520}
                alt={`Ilustração da coleção ${c.name}`}
                sizes="(max-width: 760px) 44vw, 22vw"
              />
              <h3>
                {c.name} <ArrowUpRight aria-hidden size={18} />
              </h3>
              <p>{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio-selection">
        <div className="section-title">
          <div>
            <span className="eyebrow">Catálogo demonstrativo</span>
            <h2>Peças para descobrir</h2>
          </div>
          <Link href="/produtos">Ver catálogo ↗</Link>
        </div>
        <ProductGrid items={products.filter((p) => p.featured)} />
      </section>
      <section className="manifesto">
        <figure className="studio-process">
          <Image
            src="/images/industrial/processo.webp"
            width={1350}
            height={630}
            alt="Ilustração de uma impressora depositando camadas de material"
            sizes="(max-width: 760px) 90vw, 44vw"
          />
          <figcaption>Fabricação por camadas · ilustração</figcaption>
        </figure>
        <div>
          <span className="eyebrow">Nosso processo</span>
          <h2>Design em cada camada.</h2>
          <p>
            O desenho define a silhueta. A modelagem dá volume. A impressão
            constrói a peça, camada por camada. Conheça os estudos que orientam
            esse trabalho.
          </p>
          <Link href="/projetos" className="text-link">
            Conheça o laboratório ↗
          </Link>
        </div>
      </section>
      <Process />
      <section className="studio-order">
        <div>
          <span className="eyebrow">Projetos personalizados</span>
          <h2>
            Tem uma ideia?
            <br />
            Vamos dar forma a ela.
          </h2>
        </div>
        <Link className="button light" href="/personalizados">
          Iniciar um projeto <ArrowRight size={18} aria-hidden />
        </Link>
      </section>
    </>
  );
}

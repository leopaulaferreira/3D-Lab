import Image from "next/image";
import Link from "next/link";
import { canonical } from "@/lib/seo";
import { brand } from "@/lib/config";
import "./sobre.css";

const introduction = "Design e fabricação digital em São Caetano do Sul, SP.";

export const metadata = {
  ...canonical("/sobre"),
  title: "Sobre o estúdio",
  description: introduction,
};

const categories = [
  {
    name: "Decoração",
    file: "decoracao",
    alt: "Vaso escultórico laranja com sulcos em espiral",
  },
  {
    name: "Miniaturas",
    file: "miniaturas",
    alt: "Miniatura de astronauta com traje branco e visor escuro",
  },
  {
    name: "Funcionalidade",
    file: "funcionalidade",
    alt: "Organizador preto de bancada com lápis e divisórias",
  },
];

const steps = [
  ["A ideia", "Entendemos o que você precisa."],
  ["O projeto", "Definimos dimensões, materiais e detalhes."],
  ["A produção", "A peça ganha forma através da impressão 3D."],
  ["A entrega", "Conferimos o resultado e combinamos a entrega."],
];

export default function About() {
  return (
    <article className="about-studio">
      <div className="about-intro">
        <span className="eyebrow">{brand.name} / Sobre nós</span>
        <h1>
          A tecnologia é a ferramenta.
          <br />A criação é o propósito.
        </h1>
        <p>{introduction}</p>
      </div>
      <figure className="about-bench">
        <Image
          src="/images/sobre/bancada.webp"
          alt="Bancada ilustrativa com impressora 3D, protótipos e ferramentas"
          width={1536}
          height={574}
          sizes="(max-width: 1168px) 94vw, 1120px"
          preload
        />
        <figcaption>Bancada ilustrativa · imagem criada com IA</figcaption>
      </figure>
      <section className="about-story">
        <h2>Entre o digital e o real.</h2>
        <p>
          A LeoMaker nasceu da minha experiência com fabricação, tecnologia e da
          vontade de criar algo próprio. Depois de anos trabalhando com
          processos industriais e CNC, encontrei na impressão 3D uma nova
          maneira de desenvolver produtos e explorar ideias.
        </p>
        <p>
          Hoje, esse conhecimento ganha forma em objetos decorativos,
          miniaturas, acessórios funcionais e projetos personalizados.
        </p>
      </section>
      <section>
        <h2>Design que faz sentido.</h2>
        <p>
          Meu interesse não está apenas em imprimir objetos, mas em entender
          como eles podem ser mais interessantes, funcionais e bem resolvidos.
          Da escolha do material ao acabamento, cada decisão faz parte do
          resultado.
        </p>
        <div className="about-gallery">
          {categories.map((c) => (
            <figure key={c.file}>
              <Image
                src={`/images/sobre/${c.file}.webp`}
                alt={c.alt}
                width={509}
                height={446}
                sizes="(max-width: 600px) 90vw, (max-width: 1168px) 30vw, 360px"
              />
              <figcaption>{c.name}</figcaption>
            </figure>
          ))}
        </div>
        <small>Estudos ilustrativos criados com IA.</small>
      </section>
      <section>
        <h2>Do projeto à peça.</h2>
        <ol className="about-steps">
          {steps.map(([title, body], index) => (
            <li key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="about-invitation">
        <span className="eyebrow">Projetos personalizados</span>
        <h2>Tem algo em mente?</h2>
        <p>Vamos conversar sobre o seu próximo projeto.</p>
        <Link className="button" href="/personalizados">
          Conte sua ideia
        </Link>
      </section>
    </article>
  );
}

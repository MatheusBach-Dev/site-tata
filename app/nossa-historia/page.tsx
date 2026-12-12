import type { Metadata } from "next";
import Image from "next/image";
import { IconHeart, IconInstagram } from "@/components/icons";
import { loja } from "@/data/loja";
import { prepararCaminho } from "@/lib/fotos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Nossa História",
  description:
    "Conheça a Tatá: de doces na escola à dona do próprio negócio. 15 anos adoçando vidas em Contagem/MG.",
};

// FOTO DA TATÁ: salve a foto e escreva o caminho aqui. Sem foto, aparece um coração no lugar.
const fotoDaTata = "public/nossa-historia/tata.jpg";

// FOTOS DO COMEÇO (faixa "Onde tudo começou"). Para trocar, salve em public/nossa-historia/
// e mude o caminho aqui. Foto que não existir some da faixa; sem nenhuma, a faixa inteira some.
const fotosDoComeco = [
  {
    caminho: "public/nossa-historia/comeco-caixa-termica.jpg",
    legenda: "A caixa térmica que começou tudo",
    alt: "Caixa térmica branca presa num carrinho de mão, na calçada",
    largura: 900,
    altura: 1200,
  },
  {
    caminho: "public/nossa-historia/comeco-clientes.jpg",
    legenda: "Vendendo chup-chup no bairro das empresas",
    alt: "Tatá sorrindo ao lado da caixa térmica, com quatro clientes segurando chup-chups na rua",
    largura: 1200,
    altura: 900,
  },
];

// Fotos da faixa do Instagram (6 fotos). Troque à vontade, é só o caminho.
const fotosInstagram = [
  "public/instagram/1.jpg",
  "public/instagram/2.jpg",
  "public/instagram/3.jpg",
  "public/instagram/4.jpg",
  "public/instagram/5.jpg",
  "public/instagram/6.jpg",
];

// Página 3 do Figma: Nossa História
export default function NossaHistoria() {
  const foto = prepararCaminho(fotoDaTata, "Tatá");
  const instagram = fotosInstagram
    .map((c) => prepararCaminho(c, "Instagram"))
    .filter((c): c is string => Boolean(c));
  const comeco = fotosDoComeco
    .map((f) => ({ ...f, src: prepararCaminho(f.caminho, f.legenda) }))
    .filter((f) => f.src);

  return (
    <>
      <section className={styles.historia}>
        <div className={`container ${styles.grade}`}>
          <div className={styles.moldura}>
            <span className={styles.tracejado} aria-hidden="true" />
            <div className={styles.foto}>
              {foto ? (
                <Image
                  src={foto}
                  alt="Tatá, dona da Gostosuras da Tatá"
                  fill
                  sizes="(max-width: 860px) 80vw, 330px"
                  priority
                />
              ) : (
                <span className={styles.semFoto} role="img" aria-label="Tatá">
                  <IconHeart size={64} />
                  <span>Tatá</span>
                </span>
              )}
            </div>
            <span className={styles.anos}>
              <strong>15</strong>
              anos de sonhos
            </span>
          </div>

          <div className={styles.texto}>
            <p className={styles.chamada}>conheça a Tatá</p>
            <h1 className={styles.titulo}>
              De doces na escola à dona do próprio negócio
            </h1>
            <p>
              Eu tinha 15 anos quando comecei a vender docinhos na escola com um
              sonho: tirar minha mãe da faxina. Naquela época, uma diária dela
              rendia R$ 80. Um dia, vendi R$ 120 em doces na escola. Guardo esse
              dia na memória porque foi quando eu vi que aquele sonho podia
              virar realidade. E virou. Minha mãe deixou a faxina e nós duas
              passamos a trabalhar juntas fazendo doces.
            </p>
            <p>
              Quando a escola proibiu as vendas, começamos a vender na porta de
              uma escola particular atrás da nossa casa. Primeiro veio um
              carrinho, depois outro. Cada uma com o seu, a gente sustentava
              nossa casa com os doces que vendia ali.
            </p>
            <p>
              Aí veio a pandemia e as escolas fecharam. Eu perguntei: “Mãe, e
              agora?” E ela, que sempre arrumava um jeito, me disse: “Vai vender
              chup-chup naquele bairro cheio de empresas.” Peguei uma caixa
              térmica e fui. Vendi tanto chup-chup que aquele conselho da minha
              mãe acabou dando um novo rumo à nossa história.
            </p>
            <p className={styles.destaque}>
              Depois de anos vendendo na rua, inaugurei a loja da Gostosuras da
              Tatá Gourmet, em Contagem, no dia 9 de março de 2024. Hoje temos
              loja, fábrica e pontos de revenda. E, de vez em quando, ainda saio
              pra vender na rua. Tenho muito orgulho de voltar pra lá, porque
              foi ali, com uma caixa térmica na mão e um conselho da minha mãe
              na cabeça, que tudo isso começou a tomar forma.
            </p>
            <blockquote className={styles.citacao}>
              <p>
                “Mais que vender doces, eu espalho amor, felicidade e muitas
                emoções em um saquinho só!”
              </p>
              <cite>— Tatá</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {comeco.length > 0 && (
        <section className={styles.comeco} aria-labelledby="onde-tudo-comecou">
          <div className="container">
            <div className={styles.comecoTopo}>
              <p className={styles.chamada}>do álbum da Tatá</p>
              <h2 id="onde-tudo-comecou" className={styles.comecoTitulo}>
                Onde tudo começou
              </h2>
              <p className={styles.comecoTexto}>
                Uma caixa térmica, um carrinho e um conselho de mãe. Foi assim,
                na rua, que o chup-chup da Tatá começou a conquistar Contagem.
              </p>
            </div>

            <div className={styles.polaroides}>
              {comeco.map((f) => (
                <figure key={f.caminho} className={styles.polaroide}>
                  <Image
                    src={f.src!}
                    alt={f.alt}
                    width={f.largura}
                    height={f.altura}
                    sizes="(max-width: 860px) 90vw, 560px"
                  />
                  <figcaption>{f.legenda}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.insta}>
        <div className="container">
          <div className={styles.instaTopo}>
            <div>
              <p className={styles.chamada}>siga a gente</p>
              <h2 className={styles.instaTitulo}>{loja.instagram}</h2>
              <p className={styles.instaTexto}>
                11,5 mil pessoas já acompanham as novidades, os lançamentos e as
                promoções.
              </p>
            </div>
            <a
              href={loja.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.seguir}
            >
              <IconInstagram size={20} />
              Seguir no Instagram
            </a>
          </div>

          <div className={styles.instaFotos}>
            {instagram.map((src) => (
              <a
                key={src}
                href={loja.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.instaFoto}
              >
                <Image
                  src={src}
                  alt="Post do Instagram da Gostosuras da Tatá"
                  fill
                  sizes="(max-width: 860px) 33vw, 160px"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

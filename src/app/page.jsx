"use client";
import React from "react";
import Image from "next/image";
import styles from "./page.module.css";
import Reveal from "@/hooks/Reveal";
import Carousel from "@/hooks/Carousel";
import FadeContent from "@/hooks/FadeContent";
import LogoLoop from "@/hooks/Loop";
import { Shield, Activity, Zap, Microscope, Sprout, Heart, Facebook, Instagram, Youtube, } from "lucide-react";
import { PiCrown } from "react-icons/pi";

export default function Home() {
  const produtos = [
    {
      img: "/img/mel.jpeg",
      titulo: "Mel Puro",
      texto:
        "Mel natural, extraído com cuidado e sem aditivos, preservando todas as propriedades nutritivas.",
    },
    {
      img: "/img/propolis.jpeg",
      titulo: "Própolis",
      texto:
        "Poderoso antibiótico natural, rico em flavonoides e propriedades medicinais.",
    },
    {
      img: "/img/polen.jpeg",
      titulo: "Pólen",
      texto:
        "Superalimento completo, contém proteínas, vitaminas e minerais essenciais.",
    },
    {
      img: "/img/geleia.jpeg",
      titulo: "Geleia Real",
      texto:
        "Substância nutritiva exclusiva, conhecida por suas propriedades revitalizantes.",
    },
  ];

  const teamMembers = [
    { id: 1, name: "Alan Cândido da Silva", avatar: "/img/alan.jpg", featured: true },
    { id: 2, name: "Ana Lívia Kohl Assis da Silva ", avatar: "/img/anaLivia.jpg", featured: true },
    { id: 3, name: "Ariane de Oliveira Pereira", avatar: "/img/ariane.jpg", featured: true },
    { id: 4, name: "Arthur Macaúbas ", avatar: "/img/arthur.jpg", featured: true },
    { id: 5, name: "João Gabriel Corso", avatar: "/img/Corso.jpg", featured: true },
    { id: 6, name: "João Gabriel Soares Inglez", avatar: "/img/inglez.jpg", featured: true },
    { id: 7, name: "João Pedro Guerini Pasquali", avatar: "/img/guerini.jpg", featured: true },
    { id: 8, name: "João Pedro Bento de Andrade", avatar: "/img/bento.jpg", featured: true },
    { id: 9, name: "Letícia Silva Almeida", avatar: "/img/leticia.jpg", featured: true },
    { id: 10, name: "Vanessa Golin", avatar: "/img/vanessa.jpg", role:"Abelha Rainha", featured: true },
    { id: 11, name: "Victor Augusto Mauricio Pereira", avatar: "/img/victor.jpg", featured: true },
    { id: 12, name: "João Vinícius Guimarães Vieira", avatar: "/img/vini.jpg", featured: true },
    { id: 13, name: "Hiago Gabriel Gonçalves André", avatar: "/img/hiago.jpg", featured: true },
    
    // adicione quantos quiser…
  ];



  return (
    <main>
      {/* ========= HERO ========= */}
      <section className={styles.hero}>
        {/* Imagem de fundo */}
        <div className={styles.bg}>
          <Image
            src="/img/hero-bee.jpg"
            alt="Abelha pousando na flor"
            fill
            priority
            sizes="100vw"
            className={styles.bgImage}
          />
          <div className={styles.overlay}></div>
        </div>

        {/* Quadrados decorativos */}
        <div className={`${styles.square} ${styles.tl}`}></div>
        <div className={`${styles.square} ${styles.tr}`}></div>
        <div className={`${styles.square} ${styles.bl}`}></div>
        <div className={`${styles.square} ${styles.br}`}></div>

        {/* Conteúdo principal */}
        <div className={styles.content}>
          <FadeContent>
            <h1>
              <span>O MUNDO DAS ABELHAS</span>
            </h1>
            <p className={styles.subtitle}>
              Descubra a importância vital das abelhas para nosso <br />
              ecossistema e desfrute dos produtos naturais mais puros
            </p>

            <div className={styles.cta}>
              <a href="/login" className={`${styles.btn} ${styles.primary}`}>
                Login
              </a>
              <a href="#sobre" className={`${styles.btn} ${styles.ghost}`}>
                Saiba Mais
              </a>
            </div>
          </FadeContent>
        </div>


        {/* Indicador de rolagem */}
        <div className={styles.scrollIndicator}>
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
        </div>
      </section>

      {/* ========= SEÇÃO IMPORTÂNCIA ========= */}
      <section className={styles.importance} id="importancia">
        <div className={styles.impContainer}>
          <Reveal delay={0.1}>
            <div className={styles.impText}>
              <h2>A Importância das Abelhas</h2>
              <Reveal delay={0.15}>
                <p>
                  As abelhas são responsáveis por polinizar mais de 70% das
                  culturas agrícolas do mundo. Sem elas, nosso ecossistema
                  entraria em colapso.
                </p>
                <p>
                  Cada abelha desempenha um papel fundamental na produção de
                  alimentos e na manutenção da biodiversidade. Protegê-las é
                  proteger nosso futuro.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className={styles.impStats}>
                  <div className={styles.impCard}>
                    <span className={styles.impValue}>70%</span>
                    <span className={styles.impLabel}>das culturas</span>
                  </div>
                  <div className={styles.impCard}>
                    <span className={styles.impValue}>30%</span>
                    <span className={styles.impLabel}>dos alimentos</span>
                  </div>
                  <div className={styles.impCard}>
                    <span className={styles.impValue}>90%</span>
                    <span className={styles.impLabel}>das flores</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className={styles.impImageWrap}>
              <Image
                src="/img/imagem2.jpeg"
                alt="Abelhas na colmeia"
                width={600}
                height={600}
                className={styles.impImage}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========  Sobre ========= */}
      <section className={styles.wrapper} id="sobre">
        <div className={styles.container}>
          <Reveal delay={0.15}>
            <h2>Sobre o Projeto</h2>
          </Reveal>
          <Reveal delay={0.2}>
            {/* Carrossel logo abaixo do título */}
            <div className={styles.carouselWrap}>
              <Carousel />
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            {/* Textos abaixo do carrossel */}
            <p className={styles.lead}>
              Nosso projeto nasceu da paixão pela natureza e do desejo de
              conscientizar as pessoas sobre a importância vital das abelhas para
              o nosso ecossistema. Mais do que produzir mel, buscamos educar e
              inspirar.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p>
              Trabalhamos com práticas sustentáveis de apicultura, respeitando o
              ciclo natural das abelhas e promovendo a biodiversidade. Cada
              colmeia é cuidada com carinho, garantindo produtos 100% naturais e
              de alta qualidade.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <p className={styles.highlight}>
              <span role="img" aria-label="girassol">
                🌻
              </span>
              &nbsp; Juntos construímos um futuro mais doce e sustentável! &nbsp;
              <span role="img" aria-label="girassol">
                🌻
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* =========  Produtos (informativo) ========= */}
      <section className={`${styles.productsSection} ${styles.section}`} id="produtos">
        <div className={styles.productsHead}>
          <Reveal delay={0.22}>
            <h2 className={styles.productsTitle}>Produtos Naturais</h2>
          </Reveal>
          <Reveal delay={0.24}>
            <p className={styles.productsSubtitle}>
              Apresentamos os principais derivados das abelhas e seus usos, com
              foco em educação e conscientização — não é uma oferta de venda.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.26}>
          <div className={styles.productsGrid}>
            {produtos.map((p, i) => (
              <article key={i} className={styles.productCard}>
                <div className={styles.productIcon} aria-hidden>
                  <img src={p.img} alt="" style={{ width: 140, height: 130, borderRadius: 10 }} />
                </div>
                <h3 className={styles.productCardTitle}>{p.titulo}</h3>
                <p className={styles.productCardText}>{p.texto}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* =========  Benefícios do Mel ========= */}
      <section className={`${styles.benefitsSection} ${styles.section}`} id="beneficios">
        <div className={styles.benefitsHead}>
          <Reveal delay={0.20}>
            <h2 className={styles.benefitsTitle}>Benefícios do Mel</h2>
          </Reveal>
          <Reveal delay={0.22}>
            <p className={styles.benefitsSubtitle}>
              O mel oferece inúmeros benefícios para a saúde e bem-estar
            </p>
          </Reveal>
        </div>

        <div className={styles.benefitsGrid}>
          <Reveal delay={0.24}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Shield />
              </div>
              <div className={styles.benefitContent}>
                <h3>Antioxidante Natural</h3>
                <p>Rico em antioxidantes que combatem os radicais livres.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.26}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Activity />
              </div>
              <div className={styles.benefitContent}>
                <h3>Fortalece Imunidade</h3>
                <p>Propriedades que ajudam a fortalecer o sistema imunológico.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.28}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Zap />
              </div>
              <div className={styles.benefitContent}>
                <h3>Energia Natural</h3>
                <p>Fonte natural de energia para o dia a dia.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.30}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Microscope />
              </div>
              <div className={styles.benefitContent}>
                <h3>Antibacteriano</h3>
                <p>Propriedades antibacterianas e anti-inflamatórias.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.32}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Sprout />
              </div>
              <div className={styles.benefitContent}>
                <h3>Saúde Digestiva</h3>
                <p>Auxilia na digestão e na saúde intestinal.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.34}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden>
                <Heart />
              </div>
              <div className={styles.benefitContent}>
                <h3>Cicatrizante</h3>
                <p>Ajuda na cicatrização e regeneração de tecidos.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ========= Equipe ========= */}

      <section className={styles.section} id="equipe">
        <div className={styles.teamSection}>
          {/* Squares girando lentamente no fundo */}
          <span className={`${styles.teamSquare} ${styles.teamSqTL}`} aria-hidden />
          <span className={`${styles.teamSquare} ${styles.teamSqBR}`} aria-hidden />

          <div className={styles.teamHead}>
            <Reveal delay={0.26}>
              <h2 className={styles.teamTitle}>Nossas Abelhas Operárias 🐝</h2>
            </Reveal>
            <Reveal delay={0.26}>
              <p className={styles.teamSubtitle}>
                Conheça a equipe dedicada que faz nosso projeto zumbir!
              </p>
            </Reveal>
          </div>

          {/*
            Transformamos os membros em "logos" com node = o seu card.
            Você pode escolher outra distribuição (ex.: metade em cada linha).
          */}
          <Reveal delay={0.26}>
            {(() => {
              const makeCardNode = (m) => ({
                // node: o conteúdo real que será renderizado pelo LogoLoop (seu card)
                node: (
                  <article
                    className={`${styles.teamCard} ${m.featured ? styles.teamCardFeatured : ""} ${m.role === "Abelha Rainha" ? styles.roleQueen : ""}`}
                  >
                    <div className={styles.teamAvatar}>
                      <img src={m.avatar} alt={m.name} />
                    </div>
                    <h3 className={styles.teamName}>{m.name}</h3>
                    <p className={styles.role}>{m.role}{m.role && <PiCrown className={styles.coroa} />}</p>
                    {m.featured && <span className={styles.teamUnderline} />}
                  </article>
                ),
                ariaLabel: m.name, // acessibilidade
                title: m.name,
              });

              // aqui você pode particionar como quiser; por exemplo, metade em cima e metade em baixo:
              const half = Math.ceil(teamMembers.length / 2);
              const firstRowLogos = teamMembers.slice(0, half).map(makeCardNode);
              const secondRowLogos = teamMembers.slice(half).map(makeCardNode);

              return (
                <>
                  {/* === Linha 1 (para a esquerda) === */}
                  <div className={styles.loopRow}>
                    <LogoLoop
                      logos={firstRowLogos}
                      speed={50}
                      direction="left"
                      logoHeight={150}   // altura alvo do item no loop (ajuste fino se precisar)
                      gap={28}
                      pauseOnHover
                      scaleOnHover
                      fadeOut
                      fadeOutColor="#ffbf00" // combine com o fundo do bloco

                    />
                  </div>

                  {/* === Linha 2 (para a direita) === */}
                  <div className={styles.loopRow}>
                    <LogoLoop
                      logos={secondRowLogos}
                      speed={50}
                      direction="right"
                      logoHeight={150}
                      gap={28}
                      pauseOnHover
                      scaleOnHover
                      fadeOut
                      fadeOutColor="#ffbf00"

                    />
                  </div>
                </>
              );
            })()}
          </Reveal>
          <Reveal delay={0.26}>
            <p className={styles.teamFoot}>
              Juntos, trabalhamos em harmonia como uma verdadeira colmeia!
            </p>
          </Reveal>
        </div>





        <div className={styles.footer}>
          <div className={styles.footerInner}>
            {/* Coluna: marca */}
            <div className={styles.footerColBrand}>
              <h3 className={styles.footerBrand}>

                <span className={styles.footerTitle}>Mundo das Abelhas</span>
              </h3>
              <p className={styles.footerText}>
                Dedicados à preservação das abelhas e à produção
                de mel natural de alta qualidade.
              </p>
            </div>


            {/* Coluna: sobre */}
            <div className={styles.footerCol}>
              <h4 className={styles.footerTitle}>Sobre</h4>
              <ul className={styles.footerList}>
                <li><a href="#sobre" className={styles.footerLink}>Nossa História</a></li>
                <li><a href="#sobre" className={styles.footerLink}>Sustentabilidade</a></li>
                <li><a href="#sobre" className={styles.footerLink}>Contato</a></li>
              </ul>
            </div>

            {/* Coluna: redes sociais */}
            <div className={styles.footerColSocial}>
              <h4 className={styles.footerTitle}>Redes Sociais</h4>
              <div className={styles.socialRow}>
                <a className={styles.socialBtn} href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a className={styles.socialBtn} href="https://www.instagram.com/meliponario_ifro_vilhena" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a className={styles.socialBtn} href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>

          <hr className={styles.footerDivider} />

          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} MeliTech. Todos os direitos reservados. <span aria-hidden></span>
          </p>
        </div>
      </section>
    </main >
  );
}

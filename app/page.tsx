"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const appUrl = "https://lucas-lago-fitness.vercel.app/login";
const instagram = "https://www.instagram.com/lucaslago.fit/";
const screens = [
  { src: "/assets/screen-home.jpeg", label: "Home", title: "Sua evolução começa hoje.", copy: "Organize sua rotina e acompanhe sua evolução diariamente." },
  { src: "/assets/screen-workout.jpeg", label: "Meu Treino", title: "Treinos organizados.", copy: "Divisão semanal e acompanhamento simples para sua rotina." },
  { src: "/assets/screen-community.jpeg", label: "Comunidade", title: "Evolua junto com a comunidade.", copy: "Compartilhe conquistas, tire dúvidas e incentive outros alunos." },
  { src: "/assets/screen-progress.jpeg", label: "Evolução", title: "Acompanhe cada conquista.", copy: "Fotos privadas, histórico, calendário e evolução contínua." },
  { src: "/assets/screen-login.jpeg", label: "Login", title: "Acesse de qualquer lugar.", copy: "Continue exatamente de onde parou, em qualquer dispositivo." },
  { src: "/assets/screen-complete.jpeg", label: "Treino concluído", title: "Celebre cada vitória.", copy: "XP, sequência, motivação e histórico a cada treino concluído." },
];
const productTabs = [
  ["Home", "Constância, sequência semanal e histórico em uma visão clara.", 0],
  ["Meu Treino", "Treinos organizados, divisão semanal e fácil acompanhamento.", 1],
  ["Login", "Acesse sua conta de qualquer lugar e continue de onde parou.", 4],
  ["Evolução", "Fotos privadas, comparação corporal, histórico e calendário.", 3],
  ["Treino concluído", "XP, histórico, sequência e motivação após cada treino.", 5],
  ["Comunidade", "Publique, curta, acompanhe e incentive outros alunos.", 2],
] as const;
const resources = [
  ["▦", "Meu Treino", "Sua rotina organizada e acessível."],
  ["◫", "Biblioteca de Exercícios", "Aprenda com uma consulta simples."],
  ["◎", "Comunidade", "Troque experiências dentro do app."],
  ["□", "Calendário", "Enxergue sua frequência com clareza."],
  ["↗", "Histórico", "Reveja tudo o que você já concluiu."],
  ["◉", "Fotos de Evolução", "Registre visualmente sua jornada."],
  ["⚡", "XP", "Transforme constância em progresso."],
  ["◇", "Conquistas", "Celebre cada avanço alcançado."],
  ["✓", "Check-in", "Mantenha o compromisso com sua rotina."],
  ["○", "Notificações", "Receba lembretes importantes."],
  ["+", "Registro de Cargas", "Acompanhe suas anotações de treino."],
  ["●", "Perfil", "Sua identidade dentro da plataforma."],
];
const faqs = [
  ["Preciso instalar?", "Não. Você pode acessar diretamente pelo navegador. Quando disponível no seu dispositivo, também pode adicionar o Lucas Lago Fit à tela inicial."],
  ["Funciona em Android?", "Sim. A plataforma é responsiva e funciona pelo navegador em celulares Android."],
  ["Funciona em iPhone?", "Sim. Você pode acessar pelo Safari e utilizar a experiência adaptada para o iPhone."],
  ["Posso acessar pelo navegador?", "Sim. Basta entrar na sua conta pelo link oficial, sem downloads obrigatórios."],
  ["Como funciona a comunidade?", "É um ambiente interno para publicar fotos, compartilhar evolução, tirar dúvidas, comentar, curtir e incentivar outros usuários."],
  ["Posso cancelar quando quiser?", "As condições do seu plano ficam disponíveis na plataforma para consulta e gerenciamento."],
];

export default function Home() {
  const [demoFrame, setDemoFrame] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setDemoFrame((value) => (value + 1) % screens.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal === null ? "" : "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
      if (modal !== null && event.key === "ArrowRight") setModal((modal + 1) % screens.length);
      if (modal !== null && event.key === "ArrowLeft") setModal((modal - 1 + screens.length) % screens.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [modal]);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.1 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <main className="v4">
    <header className="v4-nav">
      <a className="v4-logo" href="#inicio" aria-label="Lucas Lago Fit — início"><img src="/assets/logo.png" alt="Lucas Lago Fit" /></a>
      <nav className={menu ? "open" : ""} aria-label="Navegação principal"><a href="#diferenciais" onClick={() => setMenu(false)}>Benefícios</a><a href="#produto" onClick={() => setMenu(false)}>O aplicativo</a><a href="#recursos" onClick={() => setMenu(false)}>Recursos</a><a href="#comunidade" onClick={() => setMenu(false)}>Comunidade</a><a href="#faq" onClick={() => setMenu(false)}>FAQ</a></nav>
      <a className="v4-cta v4-cta-small" href={appUrl} target="_blank" rel="noreferrer">Quero fazer parte <span>↗</span></a>
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Abrir menu" aria-expanded={menu}>☰</button>
    </header>

    <section className="v4-hero" id="inicio">
      <div className="hero-ambient" />
      <div className="v4-hero-copy" data-reveal>
        <span className="v4-label"><i /> Plataforma Educacional Fitness</span>
        <h1>Organize seus treinos.<br />Aprenda mais.<br /><em>Evolua todos os dias.</em></h1>
        <p>O Lucas Lago Fit é uma plataforma educacional criada para ajudar você a organizar sua rotina de treinos, acompanhar sua evolução e fazer parte de uma comunidade que cresce junto.</p>
        <div className="v4-actions"><a className="v4-cta" href={appUrl} target="_blank" rel="noreferrer">Quero fazer parte <span>↗</span></a><a className="v4-secondary" href="#produto">Conhecer o aplicativo <span>↓</span></a></div>
        <div className="v4-proof"><span>✓ Acesso pelo navegador</span><span>✓ Experiência responsiva</span><span>✓ Comunidade interna</span></div>
      </div>
      <div className="app-demo-stage" data-reveal aria-label="Demonstração automática do aplicativo">
        <div className="app-demo-aura" />
        <div className="app-device-zone">
          <div className="app-device">
            <div className="app-device-island" />
            <div className="app-device-screen">{screens.map((screen, index) => <Image key={screen.src} className={demoFrame === index ? "visible" : ""} src={screen.src} alt={screen.label} width={702} height={1576} priority sizes="(max-width: 768px) 230px, 285px" />)}</div>
            <div className="app-device-glass" />
          </div>
          <div className="app-demo-card card-sequence"><small>Sequência atual</small><strong>12 dias <b>🔥</b></strong></div>
          <div className="app-demo-card card-progress"><small>Evolução semanal</small><strong>+18%</strong><i><b /></i></div>
        </div>
        <div className="app-demo-card card-summary"><small>Demonstração do aplicativo</small><strong>Telas reais. Experiência completa.</strong><p>Acompanhe sua rotina em qualquer dispositivo.</p></div>
      </div>
    </section>

    <div className="v4-trust"><span>Organização</span><i /> <span>Aprendizado</span><i /> <span>Evolução</span><i /> <span>Comunidade</span><i /> <span>Constância</span></div>

    <section className="v4-section v4-benefits" id="diferenciais" data-reveal>
      <div className="v4-heading center"><span className="v4-label">POR QUE É DIFERENTE</span><h2>Mais do que um aplicativo.</h2><p>Uma plataforma criada para incentivar constância, organização e evolução.</p></div>
      <div className="benefit-grid">{[["▦","Organize seus treinos","Deixe sua rotina clara e encontre o próximo passo com facilidade."],["↗","Acompanhe sua evolução","Visualize sua constância e mantenha o progresso em perspectiva."],["◫","Biblioteca de exercícios","Consulte conteúdos e amplie seu aprendizado durante a rotina."],["◎","Comunidade exclusiva","Evolua em um ambiente feito para troca, apoio e incentivo."]].map(([icon,title,copy],index)=><article key={title}><b>0{index+1}</b><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="v4-section v4-product" id="produto" data-reveal>
      <div className="v4-heading"><span className="v4-label">CONHEÇA O APLICATIVO</span><h2>Uma experiência que<br /><em>acompanha seu ritmo.</em></h2><p>Cada recurso foi pensado para transformar informação em clareza — e clareza em constância.</p></div>
      <div className="product-experience">
        <div className="product-tabs" role="tablist" aria-label="Áreas do aplicativo">{productTabs.map(([name,detail],index)=><button key={name} className={activeTab===index?"active":""} onClick={()=>setActiveTab(index)} role="tab" aria-selected={activeTab===index}><b>{String(index+1).padStart(2,"0")}</b><span><strong>{name}</strong><small>{detail}</small></span><i>→</i></button>)}</div>
        <button className="product-preview" role="tabpanel" onClick={()=>setModal(productTabs[activeTab][2])} aria-label={`Ampliar tela de ${productTabs[activeTab][0]}`}><div className="preview-aura"/><Image key={activeTab} src={screens[productTabs[activeTab][2]].src} alt={`Tela de ${productTabs[activeTab][0]}`} width={702} height={1576} loading="lazy" sizes="(max-width: 760px) 90vw, 55vw" /><span>Ampliar ↗</span></button>
      </div>
      <div className="screen-gallery">{screens.map((screen,index)=><button key={screen.src} onClick={()=>setModal(index)}><Image src={screen.src} alt={screen.label} width={702} height={1576} loading="lazy" sizes="(max-width: 520px) 90vw, (max-width: 900px) 45vw, 16vw"/><span>{screen.label}<i>↗</i></span></button>)}</div>
    </section>

    <section className="v4-section v4-how" data-reveal>
      <div className="v4-heading center"><span className="v4-label">COMEÇAR É SIMPLES</span><h2>Da primeira visita à<br /><em>sua próxima evolução.</em></h2></div>
      <div className="how-grid">{[["01","↗","Faça seu cadastro","Crie sua conta em poucos passos."],["02","◇","Escolha o plano ideal","Encontre a opção certa para começar."],["03","▦","Monte seu treino","Organize sua rotina dentro da plataforma."],["04","◎","Evolua em comunidade","Registre, aprenda e avance junto."]].map(([n,icon,title,copy])=><article key={n}><b>{n}</b><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="v4-section v4-resources" id="recursos" data-reveal>
      <div className="v4-heading split"><div><span className="v4-label">RECURSOS DA PLATAFORMA</span><h2>Tudo em um só lugar.<br /><em>Sem complicação.</em></h2></div><p>Ferramentas que tornam sua rotina mais organizada, visível e motivadora.</p></div>
      <div className="resource-grid">{resources.map(([icon,title,copy])=><article key={title}><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="v4-section v4-community" id="comunidade" data-reveal>
      <div className="community-preview"><div className="preview-window"><div className="window-bar"><i/><i/><i/><span>Comunidade Lucas Lago Fit</span></div><Image src="/assets/screen-community.jpeg" alt="Feed real da comunidade Lucas Lago Fit" width={702} height={1576} loading="lazy" sizes="(max-width: 1000px) 90vw, 50vw" /></div><div className="social-chip"><b>♥ 24</b><span>8 comentários</span></div></div>
      <div className="community-content"><span className="v4-label">COMUNIDADE</span><h2>Você não precisa<br /><em>evoluir sozinho.</em></h2><p>Um espaço interno para compartilhar sua jornada, tirar dúvidas, trocar experiências e incentivar pessoas que também querem avançar.</p><div className="community-list">{["Publicar fotos","Compartilhar evolução","Tirar dúvidas","Comentar e curtir","Seguir usuários","Incentivar a comunidade"].map(x=><span key={x}>✓ {x}</span>)}</div><div className="privacy-note"><b>⌾</b><p><strong>Tudo acontece dentro do Lucas Lago Fit.</strong><br/>Suas publicações permanecem na comunidade da plataforma.</p></div></div>
    </section>

    <section className="v4-section v4-founder" data-reveal>
      <div className="founder-photo"><Image src="/assets/lucas-lago.png" alt="Lucas Lago, criador do Lucas Lago Fit" width={1086} height={1448} loading="lazy" sizes="(max-width: 1000px) 90vw, 45vw"/><div><span>CRIADOR DO LUCAS LAGO FIT</span><strong>Lucas Lago</strong></div></div>
      <div className="founder-copy"><span className="v4-label">QUEM ESTÁ POR TRÁS</span><h2>Quem está por trás do<br /><em>Lucas Lago Fit?</em></h2><h3>Meu nome é Lucas Lago.</h3><p>Sou estudante de Educação Física e desenvolvi o Lucas Lago Fit com o objetivo de criar uma plataforma moderna para ajudar pessoas a organizarem seus treinos, acompanharem sua evolução e fazerem parte de uma comunidade fitness motivadora.</p><p>O aplicativo possui caráter educacional e incentiva hábitos saudáveis, organização e constância, sem substituir acompanhamento profissional individualizado.</p><a className="v4-secondary" href={instagram} target="_blank" rel="noreferrer">Acompanhe no Instagram <span>↗</span></a></div>
    </section>

    <section className="v4-section v4-faq" id="faq" data-reveal>
      <div className="v4-heading"><span className="v4-label">PERGUNTAS FREQUENTES</span><h2>Tudo o que você<br /><em>precisa saber.</em></h2><p>Respostas rápidas para começar com confiança.</p></div>
      <div className="v4-accordion">{faqs.map(([q,a],index)=><details key={q} open={index===0}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
    </section>

    <section className="v4-final" data-reveal><div className="final-grid"/><span className="v4-label">SEU PRÓXIMO PASSO</span><h2>Pronto para evoluir<br /><em>todos os dias?</em></h2><p>Organize seus treinos, acompanhe sua evolução e faça parte<br/>de uma comunidade que cresce junto.</p><a className="v4-cta giant" href={appUrl} target="_blank" rel="noreferrer">Quero fazer parte <span>↗</span></a><small>Acesso rápido · Experiência simples · Evolução constante</small></section>

    <footer className="v4-footer"><div className="footer-top"><div><a className="v4-logo" href="#inicio"><img src="/assets/logo.png" alt="Lucas Lago Fit"/></a><p>Organização, aprendizado e evolução<br/>em uma única plataforma.</p></div><div className="footer-links"><a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href="mailto:contato@lucaslago.fit">Contato</a><a href="#">Política de Privacidade</a><a href="#">Termos de Uso</a></div></div><p className="footer-legal">O Lucas Lago Fit é uma plataforma educacional voltada à organização de treinos, evolução e compartilhamento de conhecimento. O conteúdo disponibilizado possui caráter informativo e educacional e não substitui avaliação ou acompanhamento individual realizado por profissional habilitado.</p><small>© 2026 Lucas Lago Fit. Todos os direitos reservados.</small></footer>
    {modal !== null && <div className="screen-modal" role="dialog" aria-modal="true" aria-label={screens[modal].label} onClick={()=>setModal(null)}><button className="modal-x" onClick={()=>setModal(null)} aria-label="Fechar">×</button><button className="modal-arrow left" onClick={(event)=>{event.stopPropagation();setModal((modal-1+screens.length)%screens.length)}} aria-label="Anterior">←</button><Image onClick={(event)=>event.stopPropagation()} src={screens[modal].src} alt={screens[modal].label} width={702} height={1576} priority sizes="90vw"/><button className="modal-arrow right" onClick={(event)=>{event.stopPropagation();setModal((modal+1)%screens.length)}} aria-label="Próxima">→</button></div>}
  </main>;
}

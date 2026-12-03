import { useEffect, useState } from 'react';

const asset = (name) => 'https://dr-leonardo-valadao.vercel.app/assets/' + name;

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="wrap header-inner">
    <a className="brand" href="#inicio" aria-label="Dr. Leonardo Valadão — início"><img src={asset('processed/logo-dr-leonardo-approved.png')} alt="Dr. Leonardo Valadão — Medicina humanizada" /></a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Fechar navegação' : 'Abrir navegação'} onClick={() => setOpen(!open)}><span /><span /></button>
    <nav id="main-nav" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
      <a href="#modalidades" onClick={() => setOpen(false)}>Modalidades</a><a href="#medico" onClick={() => setOpen(false)}>O médico</a><a href="#etapas" onClick={() => setOpen(false)}>Etapas</a>
      <a className="mobile-action" href="#agendamento" onClick={() => setOpen(false)}>Solicitar agendamento</a>
    </nav>
    <a className="button header-button" href="#agendamento">Solicitar agendamento <span aria-hidden="true">↗</span></a>
  </div></header>;
}

function Hero() {
  return <section className="hero" id="inicio"><div className="wrap hero-grid">
    <div className="hero-copy"><h1>Consulta médica em casa ou online</h1>
      <p className="hero-lead">Atendimento com escuta ativa e orientação clara, no domicílio ou por videochamada.</p>
      <p className="hero-fact">Duas modalidades de consulta: domiciliar e online.</p>
      <div className="hero-actions"><a className="button" href="#agendamento">Solicitar agendamento <span aria-hidden="true">↗</span></a><a className="text-link" href="#modalidades">Ver modalidades <span aria-hidden="true">↓</span></a></div>
    </div>
    <figure className="hero-photo photo-frame"><img src={asset('processed/dr-hero-cutout.webp')} alt="Dr. Leonardo Valadão usando jaleco e estetoscópio" fetchPriority="high" /><div className="photo-fact">Domiciliar <span>·</span> Online</div></figure>
  </div></section>;
}

function Modalities() {
  return <section className="section" id="modalidades"><div className="wrap">
    <h2>Modalidades de consulta</h2><p className="section-intro">A modalidade é considerada conforme a necessidade apresentada e as características do atendimento.</p>
    <div className="service-list">
      <article className="service-row"><figure className="service-photo photo-frame"><img src={asset('processed/doctor-scrubs.webp')} alt="Dr. Leonardo Valadão em ambiente hospitalar, usando roupa cirúrgica" loading="lazy" /></figure><div className="service-copy"><h3>Atendimento domiciliar</h3><p>Consulta médica realizada no domicílio, para quem prefere ou precisa receber atendimento em casa.</p><a className="text-link" href="#agendamento">Solicitar atendimento domiciliar <span>↗</span></a></div></article>
      <article className="service-row reverse"><figure className="service-photo photo-frame"><img src={asset('processed/doctor-portrait.webp')} alt="Retrato do Dr. Leonardo Valadão com estetoscópio" loading="lazy" /></figure><div className="service-copy"><h3>Atendimento online</h3><p>Consulta médica por videochamada, com praticidade para conversar sobre sua necessidade de atendimento.</p><a className="text-link" href="#agendamento">Solicitar atendimento online <span>↗</span></a></div></article>
    </div>
  </div></section>;
}

function Statement() {
  useEffect(() => {
    const node = document.querySelector('[data-moment="word-highlight"]');
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { node.classList.add('is-visible'); observer.disconnect(); } }, { threshold: .45 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <section className="statement" data-moment="word-highlight"><div className="wrap"><span className="brand-ring" aria-hidden="true" /><h2>O atendimento começa por <span>entender</span> a necessidade.</h2><p>A escolha da modalidade considera o que você precisa e as características da consulta.</p></div></section>;
}

function About() {
  return <section className="section" id="medico"><div className="wrap about-grid"><h2>Sobre o médico</h2><figure className="about-photo photo-frame"><img src={asset('processed/doctor-about.webp')} alt="Dr. Leonardo Valadão de jaleco branco" loading="lazy" /></figure><div className="about-copy"><h3>Dr. Leonardo Valadão</h3><p>Médico com foco em atendimento humanizado, domiciliar e online.</p><p>A consulta é conduzida com escuta ativa, acolhimento e clareza nas orientações, considerando cada pessoa em seu contexto.</p><p className="crm">CRM 278975</p></div></div></section>;
}

const steps = [
  ['Primeiro contato','Você informa seu nome, contato e a modalidade de interesse.'],
  ['Orientação inicial','A necessidade apresentada ajuda a avaliar a modalidade adequada.'],
  ['Agendamento','A data e o horário são definidos conforme a disponibilidade da agenda.'],
  ['Consulta','O atendimento acontece no domicílio ou por videochamada.']
];
function Process() {
  return <section className="section process" id="etapas"><div className="wrap"><h2>Etapas do atendimento</h2><div className="process-list">{steps.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function Appointment() {
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent('Solicitação de agendamento — Dr. Leonardo Valadão');
    const body = encodeURIComponent('Nome: ' + data.get('name') + '\nContato: ' + data.get('contact') + '\nModalidade: ' + data.get('modality'));
    window.location.href = 'mailto:agendamento@drleonardo.example?subject=' + subject + '&body=' + body;
  };
  return <section className="section" id="agendamento"><div className="wrap appointment-grid"><div><h2>Solicite um agendamento</h2><p>Informe seus dados e a modalidade de interesse. O atendimento depende da disponibilidade de agenda e da avaliação do caso.</p></div>
    <form className="appointment-form" onSubmit={submit}>
      <label>Nome<input name="name" autoComplete="name" required /></label>
      <label>Telefone ou WhatsApp<input name="contact" type="tel" autoComplete="tel" required /></label>
      <label className="wide">Modalidade de interesse<select name="modality" defaultValue="" required><option value="" disabled>Selecione uma modalidade</option><option>Domiciliar</option><option>Online</option><option>Preciso de orientação</option></select></label>
      <button className="button" type="submit">Enviar solicitação <span>↗</span></button>
      <p className="form-note">Não envie exames, documentos ou informações clínicas por este formulário.</p>
    </form>
  </div></section>;
}

function Closing() {
  return <section className="closing"><div className="wrap closing-grid"><div><h2>Atendimento médico domiciliar e online</h2><p>Escolha a modalidade de interesse e solicite um agendamento.</p><a className="button" href="#agendamento">Solicitar agendamento <span>↗</span></a></div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap footer-grid"><div><strong>Dr. Leonardo Valadão</strong><p>CRM 278975</p></div><div><p>Atendimento domiciliar e online.</p><p>Este site tem caráter informativo e não substitui uma consulta médica.</p><p>Em casos de urgência ou emergência, procure um serviço de pronto atendimento.</p></div></div></footer>;
}

export default function App() {
  return <><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo"><Hero /><Modalities /><Statement /><About /><Process /><Appointment /><Closing /></main><Footer /></>;
}
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Menu, X, Phone, User, Building2, Landmark, Scale, Briefcase, ShieldCheck, Handshake, ArrowUpRight, Users, Calendar, MessageCircle, Clock, Settings, FileText, DollarSign, Paperclip, Bell, Mail, AlertTriangle, CheckCircle, GraduationCap, MapPin, Eye, EyeOff } from 'lucide-react';
const WHATSAPP = 'https://wa.me/5565999477727';

// --- COMPONENTE NAVBAR ---
const Navbar = ({
  setModo
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [{
    label: 'Sobre',
    href: '#inicio',
    action: () => setModo('sobre')
  }, {
    label: 'Currículo',
    href: '#inicio-cv',
    action: () => setModo('curriculo')
  }, {
    label: 'Revista',
    href: '#revista',
    action: () => setModo('revista')
  }, {
    label: 'Método',
    href: '#metodo',
    action: () => setModo('sobre')
  }, {
    label: 'Áreas',
    href: '#areas',
    action: () => setModo('sobre')
  }, {
    label: 'Publicações',
    href: '#publicacoes',
    action: () => setModo('curriculo')
  }, {
    label: 'Contato',
    href: '#contato'
  }];
  return <header className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-[#DDE1E4] ${scrolled ? 'bg-[#FCF9F5]/95 backdrop-blur-md shadow-sm' : 'bg-[#FCF9F5]'}`}>
    <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-3">
      <a href="#inicio" onClick={() => setModo('sobre')} className="flex items-center gap-3">
        <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/modelo_site_rr_advocacia_previa-removebg-preview-removebg-preview-aUo7s.png" alt="Logo RR" className="h-[50px] object-contain mb-5" />
        <div className="flex flex-col leading-none">
          <span className="font-serif text-[15px] font-semibold tracking-[3px] text-[#5f4453]">ROSANA RAMIRES</span>
          <span className="text-[9px] font-normal tracking-[5px] text-[#8D6679]">A D V O C A C I A</span>
        </div>
      </a>
      <div className="hidden items-center gap-6 lg:flex">
        {links.map(l => <a key={l.label} href={l.href} onClick={l.action} className="text-[13.5px] font-medium text-[#4a4048] hover:text-[#8D6679] transition-colors cursor-pointer">{l.label}</a>)}
        <a href="#cliente" onClick={() => setModo('sobre')} className="flex items-center gap-1.5 rounded-full border-[1.5px] border-[#8D6679] px-4 py-1.5 text-[13.5px] font-medium text-[#8D6679] hover:bg-[#8D6679] hover:text-white transition-all">
          <User className="h-3.5 w-3.5" /> Área do Cliente
        </a>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#8D6679] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#5f4453] transition-all">
          <Phone className="h-3.5 w-3.5" /> Fale no WhatsApp
        </a>
      </div>
      <button className="text-[#8D6679] lg:hidden" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
    {open && <div className="border-t border-[#DDE1E4] bg-[#FCF9F5] px-6 pb-6 pt-2 lg:hidden shadow-lg absolute w-full">
      {links.map(l => <a key={l.label} href={l.href} onClick={() => {
        if (l.action) l.action();
        setOpen(false);
      }} className="block border-b border-[#DDE1E4]/50 py-3 text-sm font-medium text-[#4a4048] cursor-pointer">{l.label}</a>)}
      <a href="#cliente" onClick={() => { setModo('sobre'); setOpen(false); }} className="mt-4 flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#8D6679] px-5 py-2.5 text-xs font-semibold uppercase text-[#8D6679]">Área do Cliente</a>
    </div>}
  </header>;
};

// --- DADOS DA LINHA DO TEMPO ---
const linhaDoTempoCV = [
  { yr: "1997 – 2001", tt: "Graduação em Direito — UNOESTE", dt: "Universidade do Oeste Paulista. Láurea de Melhor Aluna (2002) e prêmio de Iniciação Científica (2001). Monografia sobre antecipação da tutela e rescisão do julgado rescindendo.", mark: false },
  { yr: "2002", tt: "O início da advocacia", dt: "Começa na advocacia de massa — bancária e consumerista — e evolui, ao longo de duas décadas, rumo a uma advocacia customizada e de causas complexas, consolidada a partir de 2019.", mark: false },
  { yr: "2002 – 2006", tt: "Mestrado em Direito Constitucional — PUC-SP", dt: "Orientação da Professora Flávia Piovesan. Dissertação: “Jurisdição Constitucional Internacional: acesso à tutela interamericana de proteção dos Direitos Humanos”. No período, especialização em Direito Constitucional pela ESDC.", mark: false },
  { yr: "2002 – 2004", tt: "Coordenadora do Curso de Direito e Advogada-Chefe do Departamento Jurídico — UNIESP", dt: "Coordenação acadêmica do Curso de Direito e chefia do Departamento Jurídico da UNIESP — a dupla liderança, acadêmica e advocatícia, no início da trajetória.", mark: false },
  { yr: "2004 – 2007", tt: "Sócia fundadora — Peixoto & Farias Ramires Advogados", dt: "Fundação e sociedade no escritório Peixoto & Farias Ramires Advogados Associados — advocacia militante antes do ingresso no serviço público.", mark: false },
  { yr: "2004 – 2010", tt: "Docente — UNIC (Universidade de Cuiabá)", dt: "Professora titular de Direito Constitucional e Direito das Relações Internacionais na Universidade de Cuiabá — o início da docência em Mato Grosso.", mark: false },
  { yr: "2007 – 2010", tt: "Assessora Jurídica de Desembargador — TJMT", dt: "Elaboração de minutas de decisões, votos, anteprojetos normativos e atos administrativos, in atendimento a desembargadores, juízes e procuradores. A experiência de gabinete: o ofício de fundamentar.", mark: false },
  { yr: "2010 – 2019", tt: "Consultora Técnico-Jurídica de Conselheiro — TCE-MT", dt: "Quase uma década (março de 2010 a março de 2019) dedicada ao direito do controle externo. Membro permanente do Comitê Técnico do TCE-MT (2011-2019). Prêmio TCE BIS — Boas Ideias e Soluções (2018). No período, especialização em Direito e Controle Externo pela FGV.", mark: false },
  { yr: "2010 – 2019", tt: "Mesária e Presidente de Mesa Eleitoral — TRE-MT", dt: "Serviço direto à Justiça Eleitoral de Mato Grosso como mesária e presidente de mesa receptora de votos — a experiência da ponta do processo eleitoral, onde a cidadania acontece.", mark: false },
  { yr: "2014 – 2019", tt: "Doutorado em Direito Constitucional — PUC-SP", dt: "Orientação da Professora Flávia Piovesan. Tese: “Direito do Controle Externo, Direitos Humanos e o Direito Constitucional Internacional”. Formação especializada em Direitos Humanos pela Universidad Pablo de Olavide (Espanha), como bolsista (2013-2015).", mark: false },
  { yr: "2019 – atual", tt: "Sócia-proprietária — Rosana Ramires Sociedade Individual de Advocacia", dt: "Advocacia full service em direito público (administrativo, tributário, ambiental e minerário), empresarial, contratos, startups e controle externo. Prática consolidada de legal design e visual law.", mark: false },
  { yr: "2022 – 2024", tt: "Docente — Universidade Federal de Mato Grosso", dt: "Docência na UFMT; em 2024, docente de Metodologia da Pesquisa Jurídica no Programa de Pós-Graduação em Direito (Mestrado). Docência anterior e paralela: UNIC, FESMP-MT, ESA-MT, IMEJ, ICAP e escolas de governo.", mark: false },
  { yr: "2022 – 2025", tt: "Presidente da Comissão de Direito para Startups e Inovação — OAB-MT", dt: "Aproximação entre o Direito e o ecossistema de inovação. Organização do Global Legal Hackathon Brasil/Mato Grosso (2022). Conselheira do COINTEC/FIEMT em representação da OAB-MT (2022-2024).", mark: false },
  { yr: "2002 – 2026", tt: "24 anos de docência no ensino superior", dt: "Docência em graduação, especializações e mestrado; cursos preparatórios e de atualização jurídica; contribuição contínua ao aperfeiçoamento de servidores públicos; palestrante e mentora em hackathons de Direito e Tecnologia.", mark: false },
  { yr: "2024", tt: "Lista Tríplice — TRE-MT, Juiz-Jurista", dt: "Integrou a lista tríplice formada pelo Tribunal Pleno do TJMT para a vaga de juiz-membro da classe jurista do Tribunal Regional Eleitoral de Mato Grosso.", mark: true },
  { yr: "2025 – atual", tt: "Especializações em andamento — ENM e BSSP", dt: "Direito, Tecnologia e Justiça 4.0 pela Escola Nacional da Magistratura (410h) — o Judiciário da era digital: inteligência artificial, proteção de dados e integridade da informação. MBA em Planejamento Tributário e Recuperações de Crédito pela BSSP Pós-Graduações.", mark: false },
  { yr: "2026", tt: "Candidata — Juíza-Membro Substituta do TRE-MT, Classe Jurista", dt: "Inscrição protocolada no TJMT em 02/07/2026 (PAV 0040029-07.2026.8.11.0000), em processo exclusivo para advogadas.", mark: true }
];

// --- DADOS DO MÉTODO ---
const metodoDados = [{
  titulo: "01 · Transparência",
  texto: "A transparência é a base da confiança e do controle. Quando o cliente compreende cada movimento — riscos, custos, alternativas e prazos —, decide com autonomia e caminha ao lado do advogado, não atrás dele."
}, {
  titulo: "02 · Debate intenso de ideias",
  texto: "Nenhuma boa solução nasce de uma única leitura. O confronto rigoroso de hipóteses, contra-argumentos e cenários testa a tese antes que a parte contrária o faça."
}, {
  titulo: "03 · Estratégia",
  texto: "O Direito é meio; o resultado do cliente é o fim. A estratégia ordena provas, teses, prazos e pedidos em função do objetivo real, escolhendo o momento e a via adequados."
}, {
  titulo: "04 · Gestão do Tempo e das Provas",
  texto: "O tempo é parte do direito material: prova perdida ou prazo vencido não se recupera com talento. Gerir o tempo e as provas é o que converte razão em reconhecimento judicial."
}, {
  titulo: "05 · Construção de Imagem",
  texto: "No processo, credibilidade é um ativo. A imagem de seriedade, coerência e boa-fé, construída peça a peça e audiência a audiência, antecede a leitura do mérito."
}, {
  titulo: "06 · Disposição para a Pacificação",
  texto: "Vencer nem sempre é a melhor solução. A abertura ao acordo, à mediação e à autocomposição preserva relações, reduz custos e riscos."
}, {
  titulo: "07 · Presença ativa no Judiciário",
  texto: "O processo também se decide fora dos autos: no despacho, na sustentação oral, no diálogo institucional. A presença atenta garante que a causa seja efetivamente examinada."
}];

// --- BOTÕES INFOGRÁFICOS ---
const botoesInfograficos = [{
  id: 'site',
  label: '1. Estruturação',
  icon: <Building2 size={16} />
}, {
  id: 'setores',
  label: '2. Setores',
  icon: <Users size={16} />
}, {
  id: 'whatsapp',
  label: '3. WhatsApp',
  icon: <MessageCircle size={16} />
}, {
  id: 'jornada',
  label: '4. Área do Cliente',
  icon: <Scale size={16} />
}, {
  id: 'prazos',
  label: '5. Prazos',
  icon: <Clock size={16} />
}, {
  id: 'automacoes',
  label: '6. Automações',
  icon: <Settings size={16} />
}];

// --- COMPONENTE PRINCIPAL HOMEPAGE ---
export default function HomePage() {
  const [ativo, setAtivo] = useState(0);
  const [modo, setModo] = useState('sobre');
  const [abaPaineis, setAbaPaineis] = useState('site');
  const [formView, setFormView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [dataNascimento, setDataNascimento] = useState('');

  // Estados para o Currículo Interativo
  const [openEventCV, setOpenEventCV] = useState(null);
  const [abaAtuacaoCV, setAbaAtuacaoCV] = useState('p1');

  const handleDataNascimento = (e) => {
    let v = e.target.value.replace(/\D/g, '');
    if (v.length > 8) v = v.slice(0, 8);
    if (v.length > 4) {
      v = v.replace(/(\d{2})(\d{2})(\d{1,4})/, '$1/$2/$3');
    } else if (v.length > 2) {
      v = v.replace(/(\d{2})(\d{1,2})/, '$1/$2');
    }
    setDataNascimento(v);
  };

  return <div className="bg-[#FCF9F5] text-[#4a4048] font-sans font-light pt-[70px]">
    <Helmet><title>Rosana Ramires Advocacia</title></Helmet>
    <Navbar setModo={setModo} />

    {/* ESTILOS INJETADOS DO CURRÍCULO INTERATIVO + LIVROS 3D */}
    <style dangerouslySetInnerHTML={{
      __html: `
      .cv-container {
        --malva:#8A7280; --malva-deep:#4E3B47; --malva-soft:#EAE4E0;
        --gold:#A98750; --bege:#F6F1EC; --bege2:#FBF8F4; --txt:#3A2E33; --txt2:#5A4A52;
        --cinza:#9AA1A4; --line:#E2D8CC;
        background: var(--bege2); color: var(--txt); font-family: Georgia, 'Times New Roman', serif; line-height: 1.65;
      }
      .cv-container .sans { font-family: 'Segoe UI', Helvetica, Arial, sans-serif; }
      .cv-container .wrap { max-width: 1060px; margin: 0 auto; padding: 0 28px; }
      .cv-container section { padding: 72px 0 40px; }
      .cv-container h2.sec { font-size: 30px; color: var(--malva-deep); font-weight: normal; letter-spacing: .02em; margin-bottom: 6px; }
      .cv-container .rule { width: 64px; height: 3px; background: var(--gold); margin: 10px 0 34px; border-radius: 2px; }
      .cv-container .kicker { font-family: 'Segoe UI', sans-serif; font-size: 11.5px; letter-spacing: .22em; text-transform: uppercase; color: var(--gold); }
      .cv-container .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
      .cv-container .tile { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 26px 20px; text-align: center; transition: .3s; }
      .cv-container .tile:hover { transform: translateY(-4px); box-shadow: 0 12px 26px rgba(94,66,80,.12); border-color: var(--malva); }
      .cv-container .tile .n { font-size: 42px; color: var(--malva-deep); line-height: 1; }
      .cv-container .tile .n em { font-style: normal; color: var(--gold); font-size: 26px; }
      .cv-container .tile .l { font-family: 'Segoe UI', sans-serif; font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--txt2); margin-top: 10px; }
      .cv-container .tl { position: relative; margin-left: 14px; }
      .cv-container .tl::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; background: linear-gradient(var(--malva-soft), var(--malva-deep)); }
      .cv-container .ev { position: relative; padding: 0 0 26px 34px; cursor: pointer; }
      .cv-container .ev::before { content: ''; position: absolute; left: -6px; top: 7px; width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 3px solid var(--malva); transition: .25s; }
      .cv-container .ev:hover::before, .cv-container .ev.open::before { background: var(--gold); border-color: var(--malva-deep); transform: scale(1.2); }
      .cv-container .ev .yr { font-family: 'Segoe UI', sans-serif; font-size: 12px; letter-spacing: .14em; color: var(--gold); text-transform: uppercase; }
      .cv-container .ev .tt { font-size: 18.5px; color: var(--malva-deep); margin-top: 2px; }
      .cv-container .ev .dt { max-height: 0; overflow: hidden; transition: max-height .45s ease; color: var(--txt2); font-size: 15px; }
      .cv-container .ev.open .dt { max-height: 300px; padding-top: 8px; }
      .cv-container .ev .hint { font-family: 'Segoe UI', sans-serif; font-size: 11px; color: var(--cinza); letter-spacing: .06em; }
      .cv-container .ev.mark .tt::after { content: ' ★'; color: var(--gold); }
      .cv-container .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
      .cv-container .card { background: #fff; border: 1px solid var(--line); border-left: 4px solid var(--malva); border-radius: 10px; padding: 22px 22px 18px; transition: .3s; }
      .cv-container .card:hover { box-shadow: 0 10px 24px rgba(94,66,80,.12); }
      .cv-container .card .deg { font-family: 'Segoe UI', sans-serif; font-size: 11.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--gold); }
      .cv-container .card h3 { font-size: 19px; color: var(--malva-deep); font-weight: normal; margin: 6px 0 4px; }
      .cv-container .card p { font-size: 14.5px; color: var(--txt2); }
      .cv-container .card.doc { border-left-color: var(--gold); background: linear-gradient(180deg, #fff, #FBF6F0); }
      .cv-container .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
      .cv-container .tab { font-family: 'Segoe UI', sans-serif; font-size: 13px; letter-spacing: .05em; padding: 9px 18px; border: 1px solid var(--line); border-radius: 24px; background: #fff; color: var(--txt2); cursor: pointer; transition: .25s; }
      .cv-container .tab.on { background: var(--malva-deep); color: #fff; border-color: var(--malva-deep); }
      .cv-container .pane { display: none; }
      .cv-container .pane.on { display: block; animation: fade .5s; }
      @keyframes fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      .cv-container .role { display: grid; grid-template-columns: 150px 1fr; gap: 16px; padding: 15px 4px; border-bottom: 1px solid var(--line); }
      .cv-container .role:last-child { border-bottom: none; }
      .cv-container .role .per { font-family: 'Segoe UI', sans-serif; font-size: 12.5px; color: var(--gold); letter-spacing: .06em; padding-top: 3px; }
      .cv-container .role .what b { color: var(--malva-deep); font-weight: normal; font-size: 17px; }
      .cv-container .role .what span { display: block; font-size: 14.5px; color: var(--txt2); }
      .cv-container .abar { margin-bottom: 18px; }
      .cv-container .abar .lab { display: flex; justify-content: space-between; font-family: 'Segoe UI', sans-serif; font-size: 13.5px; color: var(--txt2); margin-bottom: 6px; }
      .cv-container .abar .tr { height: 10px; background: var(--bege); border-radius: 6px; overflow: hidden; }
      .cv-container .abar .fl { height: 100%; width: 0; border-radius: 6px; background: linear-gradient(90deg, var(--malva), var(--malva-deep)); transition: width 1.4s cubic-bezier(.2,.7,.3,1); }
      .cv-container .pub-note { font-size: 14px; color: var(--txt2); font-style: italic; margin-bottom: 26px; }
      .cv-container .shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 26px; }
      .cv-container .book { perspective: 900px; }
      .cv-container .cover { position: relative; aspect-ratio: 69/100; height: auto; border-radius: 6px 10px 10px 6px; padding: 26px 20px; display: flex; flex-direction: column; justify-content: space-between; color: #fff; box-shadow: 6px 10px 24px rgba(58,46,51,.28); transition: .35s; transform-style: preserve-3d; overflow: hidden; }
      .cv-container .book:hover .cover { transform: rotateY(-9deg) translateY(-6px); box-shadow: 18px 18px 38px rgba(58,46,51,.32); }
      .cv-container .cover::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 9px; background: rgba(0,0,0,.22); }
      .cv-container .cover .ed { font-family: 'Segoe UI', sans-serif; font-size: 10px; letter-spacing: .24em; text-transform: uppercase; opacity: .85; }
      .cv-container .cover .ti { font-size: 17.5px; line-height: 1.35; }
      .cv-container .cover .au { font-size: 11.5px; opacity: .9; border-top: 1px solid rgba(255,255,255,.35); padding-top: 10px; }
      .cv-container .cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #2b2530; }
      .cv-container .c-dial { background: linear-gradient(160deg,#3E4A5C,#232B38); border: 1px solid #A98750; }
      .cv-container .prelo { position: absolute; z-index: 2; top: 14px; right: -34px; transform: rotate(38deg); background: var(--gold); color: #fff; font-family: 'Segoe UI', sans-serif; font-size: 10px; letter-spacing: .18em; text-transform: uppercase; padding: 4px 40px; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
      .cv-container .meta { margin-top: 12px; }
      .cv-container .meta .d { font-family: 'Segoe UI', sans-serif; font-size: 12px; color: var(--txt2); }
      .cv-container .chip { display: inline-block; font-family: 'Segoe UI', sans-serif; font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; background: var(--malva-soft); color: var(--malva-deep); border-radius: 12px; padding: 3px 10px; margin-bottom: 8px; }
    `}} />

    <main>
      {/* ==========================================
          TELA HOME / "SOBRE"
          ========================================== */}
      {modo === 'sobre' && <div className="animate-in fade-in duration-500">
        <div className="bg-[#5f4453] text-white text-center text-[12.5px] py-[9px] px-4 tracking-[0.3px]">
          MODELO / PROTÓTIPO DE SITE — conteúdo ilustrativo para aprovação de layout. Rosana Ramires Advocacia - nova identidade visual.
        </div>
        <section id="inicio" className="relative bg-gradient-to-br from-[#7a5568] via-[#8D6679] to-[#9a7183] text-white overflow-hidden pb-[100px] pt-[92px]">
          <div className="absolute -right-[120px] -top-[80px] w-[520px] h-[520px] border-[2px] border-[#F6F2EF]/20 rounded-[28px] rotate-[18deg] pointer-events-none"></div>

          <div className="relative z-10 max-w-[1160px] mx-auto px-6">
            <div className="inline-block bg-[#F6F2EF]/10 border border-[#F6F2EF]/35 px-[16px] py-[6px] rounded-[20px] text-[12px] tracking-[1px] mb-[22px]">
              DIREITO PÚBLICO · ADMINISTRATIVO · EMPRESARIAL
            </div>
            <h1 className="font-serif text-[34px] md:text-[46px] font-semibold leading-[1.15] max-w-[760px] tracking-[0.5px] mb-5">
              Advocacia técnica e humana,<br /> com a solidez de quem ensina e<br /> pesquisa o Direito.
            </h1>
            <p className="text-[18px] max-w-[620px] mb-8 opacity-90 font-light">
              Rosana Ramires — advogada, doutora e professora. Assessoria jurídica estratégica para pessoas, empresas e o poder público em Cuiabá e em todo o Brasil.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-block px-[26px] py-[13px] rounded-[30px] font-semibold text-[14px] tracking-[0.3px] bg-white text-[#8D6679] hover:bg-[#F6F2EF] transition-colors font-serif shadow-md">
                Falar no WhatsApp
              </a>
              <a href="https://outlook.office.com/book/BemvindoaRosanaRamiresAdvocacia@fariasramires.com/s/uLqQtSbSPECC3Adp9X10hw2?ismsaljsauthenabled" target="_blank" rel="noreferrer" className="inline-block px-[26px] py-[13px] rounded-[30px] font-semibold text-[14px] tracking-[0.3px] bg-transparent text-white border-[2px] border-white hover:bg-[#8D6679] hover:border-[#8D6679] transition-colors font-serif">
                Agenda
              </a>
              <a href="https://rosanaramiresadv.com/aovivo/" target="_blank" rel="noreferrer" className="inline-block px-[26px] py-[13px] rounded-[30px] font-semibold text-[14px] tracking-[0.3px] bg-transparent text-white border-[2px] border-white hover:bg-[#8D6679] hover:border-[#8D6679] transition-colors font-serif">
                SALA DE REUNIÃO
              </a>
            </div>
          </div>
          <div className="absolute bottom-0 w-full h-[3px]" style={{
            background: 'linear-gradient(90deg, #C9A94E 0%, #E6CC7E 45%, #A9AFB2 45%, #A9AFB2 100%)'
          }}></div>
        </section>

        {/* SEÇÃO DE PAINÉIS / ABAS DOS INFOGRÁFICOS */}
        <section id="paineis" className="py-16 px-6 max-w-[1160px] mx-auto bg-white">
          <div className="text-center mb-10">
            <div className="text-[#8D6679] text-[12px] tracking-[2px] uppercase font-semibold mb-2 font-serif">Arquitetura & Processos</div>
            <h2 className="text-[28px] text-[#5f4453] font-semibold tracking-[0.3px] font-serif">Painel Visual — Gestão e Estrutura</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10 border-b border-[#DDE1E4] pb-6">
            {botoesInfograficos.map(aba => <button key={aba.id} onClick={() => setAbaPaineis(aba.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-serif text-[13px] font-medium transition-all ${abaPaineis === aba.id ? 'bg-[#8D6679] text-white shadow-md border-[#8D6679]' : 'bg-white text-[#7a6b73] border border-[#CBBCA5] hover:border-[#8D6679] hover:text-[#8D6679]'}`}>
              {aba.icon} {aba.label}
            </button>)}
          </div>

          <div className="bg-white border border-[#CBBCA5] rounded-2xl p-6 md:p-10 shadow-sm min-h-[500px]">

            {abaPaineis === 'site' && <div className="animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#8D6679] text-white flex items-center justify-center font-bold text-md">1</div>
                <h3 className="text-[22px] font-serif text-[#5f4453] font-semibold">Estruturação Site</h3>
              </div>
              <p className="text-[#7a6b73] text-[14px] mb-8">Arquitetura de conteúdo e páginas principais.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.1) Apresentação da Advogada</b>
                  <span className="text-[13px] text-[#7a6b73]">Breve Currículo em infográficos interativos.</span>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.2) Áreas de Atuação</b>
                  <span className="text-[13px] text-[#7a6b73]">Especialidades e serviços oferecidos.</span>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.3) Publicações</b>
                  <span className="text-[13px] text-[#7a6b73]">Com link da aquisição dos livros.</span>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.4) Apresentação Equipe</b>
                  <span className="text-[13px] text-[#7a6b73]">Secretária – Estagiários.</span>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.5) Coluna Artigos e Mídia</b>
                  <span className="text-[13px] text-[#7a6b73]">Artigos de opinião e aparições na imprensa.</span>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] border-t-4 border-t-[#8D6679] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.6) Cursos</b>
                  <span className="text-[13px] text-[#7a6b73]">Palestras e treinamentos em destaque.</span>
                </div>
                <div className="bg-[#eef0f2] border border-[#CBBCA5] border-t-4 border-t-[#5B5B5B] rounded-xl p-5 shadow-sm lg:col-span-3">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">3.7) Área do Cliente</b>
                  <span className="text-[13px] text-[#7a6b73]">Portal autenticado para andamentos, financeiro e contratos.</span>
                </div>
              </div>
            </div>}

            {abaPaineis === 'setores' && <div className="animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#8D6679] text-white flex items-center justify-center font-bold text-md">2</div>
                <h3 className="text-[22px] font-serif text-[#5f4453] font-semibold">Setores do Escritório</h3>
              </div>
              <p className="text-[#7a6b73] text-[14px] mb-8">Estrutura administrativa e responsáveis por cada departamento.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">01) Secretaria</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">(administrativo, agenda, arquivo)</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Naiany</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">02) Financeiro/Fiscal</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">(contratos, cobranças, NFs)</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Rosana e Bruna</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">03) Departamento pessoal/RH</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">(folha, previdência, social, manuais)</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Rosana e Bruna</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">04) Fiscal</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">(NFs e Declaracoes)</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Rosana e Solução Contabilidade</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">05) Marketing e Publicidade</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">&nbsp;</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Naiany, Rosana e Beatriz</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">06) Automatização</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">(sistemas e softwares)</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Rosana</div>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-5 shadow-sm">
                  <b className="text-[#5f4453] font-serif block mb-2 text-[15px]">07) Advocacia/Processos</b>
                  <span className="text-[12px] text-[#7a6b73] block mb-3">&nbsp;</span>
                  <div className="bg-[#8D6679] text-white rounded px-3 py-1.5 text-[12px] font-medium inline-block">Rosana e Fabio (estagiário)</div>
                </div>
              </div>
            </div>}

            {abaPaineis === 'whatsapp' && <div className="animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#8D6679] text-white flex items-center justify-center font-bold text-md">3</div>
                <h3 className="text-[22px] font-serif text-[#5f4453] font-semibold">Automatização Atendimento WhatsApp</h3>
              </div>
              <p className="text-[#7a6b73] text-[14px] mb-8">Organização dos menus e submenus de triagem pelo assistente virtual.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full">
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-4 text-center shadow-sm">
                  <div className="w-10 h-10 mx-auto bg-[#8D6679] text-white rounded-lg flex items-center justify-center mb-3"><Calendar size={20} /></div>
                  <b className="block text-[13.5px] text-[#4a4048]">1.1) Agenda RR Advocacia</b>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-4 text-center shadow-sm">
                  <div className="w-10 h-10 mx-auto bg-[#8D6679] text-white rounded-lg flex items-center justify-center mb-3"><GraduationCap size={20} /></div>
                  <b className="block text-[13.5px] text-[#4a4048]">1.3) Cursos e Palestras</b>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-4 text-center shadow-sm">
                  <div className="w-10 h-10 mx-auto bg-[#8D6679] text-white rounded-lg flex items-center justify-center mb-3"><Handshake size={20} /></div>
                  <b className="block text-[13.5px] text-[#4a4048]">1.4) Contato para Acordos</b>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-4 text-center shadow-sm md:col-start-2">
                  <div className="w-10 h-10 mx-auto bg-[#8D6679] text-white rounded-lg flex items-center justify-center mb-3"><MessageCircle size={20} /></div>
                  <b className="block text-[13.5px] text-[#4a4048]">1.5) Falar c/ atendente</b>
                </div>
                <div className="bg-[#F6F2EF] border border-[#CBBCA5] rounded-xl p-4 text-center shadow-sm">
                  <div className="w-10 h-10 mx-auto bg-[#8D6679] text-white rounded-lg flex items-center justify-center mb-3"><Phone size={20} /></div>
                  <a href="https://wa.me/555197246624" target="_blank" rel="noreferrer" className="block text-[13.5px] text-[#4a4048] font-bold hover:text-[#8D6679] hover:underline transition-colors">Beatriz Blaszak Hans</a>
                  <span className="block text-[12px] text-[#7a6b73] mt-1">+55 51 9724-6624</span>
                </div>
              </div>

              <div className="mt-6 bg-white border-2 border-[#C9A94E] rounded-xl p-6 shadow-md w-full">
                <div className="flex items-center gap-3 mb-4 justify-center">
                  <div className="w-10 h-10 bg-[#C9A94E] text-white rounded-lg flex items-center justify-center"><User size={20} /></div>
                  <b className="text-[16px] text-[#4a4048]">1.2) Área do Cliente (Submenu)</b>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.1) Cadastro</b></div>
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.2) Contrato</b></div>
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.3) Financeiro</b></div>
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.4) Processos (protocolos)</b></div>
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.5) Documentos (Envio-Recebimento)</b></div>
                  <div className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-lg p-3 text-center"><b className="block text-[12px]">1.2.6) Comunicados Oficiais</b></div>
                </div>
              </div>
            </div>}

            {['jornada', 'prazos', 'automacoes'].includes(abaPaineis) && <div className="animate-in fade-in zoom-in duration-300 text-center py-20 text-[#7a6b73]">
              <CheckCircle className="mx-auto mb-4 w-12 h-12 text-[#8D6679] opacity-80" />
              <p>Infográfico interativo de <b>{botoesInfograficos.find(b => b.id === abaPaineis).label.split('.')[1].trim()}</b> em exibição.</p>
            </div>}

          </div>
        </section>

        {/* 2. MÉTODO */}
        <section id="metodo" className="py-20 bg-gradient-to-b from-[#FCF9F5] via-[#efe7dd] to-[#FCF9F5] relative border-b border-[#DDE1E4]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="text-[#8D6679] text-[13px] tracking-[2px] uppercase font-semibold mb-2.5 font-serif">Método & Filosofia</div>
            <h2 className="text-[32px] text-[#5f4453] font-semibold tracking-[0.3px] mb-3.5 font-serif relative after:content-[''] after:block after:w-[90px] after:h-[3px] after:mt-4 after:rounded-[2px] after:bg-gradient-to-r after:from-[#E6CC7E] after:via-[#C9A94E] after:to-[#A9AFB2]">
              Como construímos a solução jurídica processual
            </h2>
            <p className="text-[#7a6b73] max-w-[720px] text-[16px] mb-10">
              Na Rosana Ramires Advocacia, acreditamos que a solução jurídica processual não depende apenas do conhecimento técnico do Direito — ela se constrói, caso a caso, com transparência e estratégia.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              {metodoDados.map((item, index) => <button key={index} onClick={() => setAtivo(index)} className={`text-left px-5 py-3 rounded-xl border transition-all ${ativo === index ? 'bg-[#8D6679] text-white border-[#8D6679] shadow-md' : 'bg-white text-[#5f4453] border-[#CBBCA5] hover:border-[#8D6679]'}`}>
                <span className="font-serif font-semibold text-[13px]">{item.titulo.split('·')[1].trim()}</span>
              </button>)}
            </div>

            <div className="max-w-[1000px] bg-white border border-[#CBBCA5] border-l-[5px] border-l-[#C9A94E] rounded-[14px] p-6 shadow-sm min-h-[150px]">
              <div className="font-serif italic text-[19px] text-[#5f4453] font-semibold mb-2.5">
                {metodoDados[ativo].titulo}
              </div>
              <p className="text-[15.5px] leading-[1.7] text-[#4a4048] m-0">
                {metodoDados[ativo].texto}
              </p>
            </div>
          </div>
        </section>

        {/* 3. ÁREAS DE ATUAÇÃO */}
        <section id="areas" className="py-20 bg-white relative border-b border-[#DDE1E4]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="text-[#8D6679] text-[13px] tracking-[2px] uppercase font-semibold mb-2.5 font-serif">Áreas de Atuação</div>
            <h2 className="text-[32px] text-[#5f4453] font-semibold tracking-[0.3px] mb-4 font-serif relative after:content-[''] after:block after:w-[90px] after:h-[3px] after:mt-4 after:rounded-[2px] after:bg-gradient-to-r after:from-[#E6CC7E] after:via-[#C9A94E] after:to-[#A9AFB2]">
              Soluções jurídicas por especialidade
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {[{
                icone: <Building2 size={26} />,
                titulo: "Direito Público & Administrativo",
                desc: "Licitações, contratos administrativos, servidores, responsabilidade e relações com a Administração."
              }, {
                icone: <Scale size={26} />,
                titulo: "Direito Constitucional",
                desc: "Direitos fundamentais, controle de constitucionalidade e convencionalidade, mandados e ações."
              }, {
                icone: <ShieldCheck size={26} />,
                titulo: "Controle Externo",
                desc: "Atuação junto a Tribunais de Contas, defesa em processos e consultoria a gestores públicos."
              }, {
                icone: <Landmark size={26} />,
                titulo: "Tributário",
                desc: "Planejamento tributário, defesa em execuções fiscais, parcelamentos e recuperação de créditos."
              }, {
                icone: <Briefcase size={26} />,
                titulo: "Empresarial & Contratos",
                desc: "Constituição e governança de empresas, contratos, consultoria preventiva e recuperação de créditos."
              }, {
                icone: <ArrowUpRight size={26} />,
                titulo: "Startups & LegalTech",
                desc: "Estruturação jurídica de startups, proteção de dados (LGPD) e novos modelos de negócio digitais."
              }].map((area, i) => <div key={i} className="bg-[#FCF9F5] border border-[#CBBCA5] rounded-[18px] p-7 transition-all hover:-translate-y-1 hover:shadow-md hover:border-[#8D6679]">
                <div className="w-[50px] h-[50px] rounded-[12px] bg-white border border-[#E6CC7E] flex items-center justify-center mb-4 shadow-sm text-[#C9A94E]">
                  {area.icone}
                </div>
                <h3 className="text-[17px] text-[#5f4453] mb-2 font-semibold font-serif">{area.titulo}</h3>
                <p className="text-[14px] text-[#7a6b73]">{area.desc}</p>
              </div>)}
            </div>
          </div>
        </section>

        {/* 5. ÁREA DO CLIENTE */}
        <section id="cliente" className="py-20 bg-gradient-to-br from-[#5f4453] to-[#4a4048] text-white relative">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-12 items-center">
              <div>
                <h2 className="text-white text-[32px] font-semibold mb-4 font-serif">Acompanhe seu processo com total transparência.</h2>
                <p className="opacity-90 font-light mb-6 text-[16px] leading-relaxed">
                  Um portal exclusivo e seguro onde você acessa o andamento processual, documentos, contratos e financeiro, gerido diretamente pelo nosso sistema interno em tempo real.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {['Andamentos', 'Documentos', 'Financeiro', 'Comunicados Oficiais'].map(tag => <span key={tag} className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-[13px] backdrop-blur-sm">{tag}</span>)}
                </div>
              </div>

              <div className="bg-white text-[#4a4048] rounded-[24px] p-8 shadow-2xl">

                {formView === 'login' ? (
                  <div className="animate-in fade-in zoom-in duration-300">
                    <h3 className="text-[#5f4453] text-[22px] font-semibold mb-6 font-serif">Acesso do cliente</h3>
                    <form onSubmit={e => e.preventDefault()}>
                      <label className="text-[12px] text-[#7a6b73] block mb-1.5 font-semibold">E-mail ou CPF</label>
                      <input type="text" placeholder="seu@email.com" className="w-full px-4 py-3.5 border border-[#CBBCA5] rounded-xl mb-4 text-[14px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />

                      <label className="text-[12px] text-[#7a6b73] block mb-1.5 font-semibold">Senha</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          className="w-full px-4 py-3.5 border border-[#CBBCA5] rounded-xl mb-6 text-[14px] bg-[#FCF9F5] text-[#4a4048] placeholder:text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-[14px] text-[#7a6b73] hover:text-[#5f4453] transition-colors"
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>

                      <button className="w-full text-center bg-[#8D6679] hover:bg-[#5f4453] text-white py-3.5 rounded-xl font-semibold text-[14px] transition-colors font-serif shadow-md">
                        Entrar no Portal
                      </button>

                      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-[13px]">
                        <button
                          type="button"
                          onClick={() => setFormView('forgot')}
                          className="text-[#8D6679] hover:text-[#5f4453] font-medium transition-colors mb-2 sm:mb-0">
                          Esqueceu a senha?
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormView('register')}
                          className="text-[#7a6b73] hover:text-[#5f4453] font-medium transition-colors">
                          Não tem cadastro? <span className="text-[#8D6679] font-bold">Registre-se agora</span>
                        </button>
                      </div>

                      <div className="text-[11px] text-[#7a6b73] mt-6 text-center">Acesso protegido · Conforme diretrizes da LGPD</div>
                    </form>
                  </div>
                ) : formView === 'forgot' ? (
                  <div className="animate-in fade-in zoom-in duration-300">
                    <h3 className="text-[#5f4453] text-[22px] font-semibold mb-2 font-serif">Recuperar Senha</h3>
                    <p className="text-[#7a6b73] text-[13px] mb-6">Informe seu e-mail ou CPF associado à conta para receber as instruções de recuperação.</p>

                    <form onSubmit={e => {
                      e.preventDefault();
                      alert('Instruções de recuperação enviadas com sucesso!');
                      setFormView('login');
                    }}>
                      <label className="text-[12px] text-[#7a6b73] block mb-1.5 font-semibold">E-mail ou CPF</label>
                      <input type="text" placeholder="seu@email.com" required className="w-full px-4 py-3.5 border border-[#CBBCA5] rounded-xl mb-6 text-[14px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />

                      <button type="submit" className="w-full text-center bg-[#8D6679] hover:bg-[#5f4453] text-white py-3.5 rounded-xl font-semibold text-[14px] transition-colors font-serif shadow-md">
                        Enviar Instruções
                      </button>

                      <div className="text-center mt-4">
                        <button
                          type="button"
                          onClick={() => setFormView('login')}
                          className="text-[#7a6b73] hover:text-[#5f4453] text-[13px] font-medium transition-colors">
                          Voltar para o login
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="animate-in fade-in zoom-in duration-300">
                    <h3 className="text-[#5f4453] text-[22px] font-semibold mb-2 font-serif">Criar Conta</h3>
                    <p className="text-[#7a6b73] text-[13px] mb-6">Preencha seus dados para solicitar acesso ao portal.</p>

                    <form onSubmit={e => {
                      e.preventDefault();
                      alert('Cadastro realizado com sucesso! Em breve você receberá a confirmação.');
                      setFormView('login');
                    }}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">Nome Completo</label>
                          <input type="text" placeholder="João da Silva" required className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />
                        </div>
                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">CPF</label>
                          <input type="text" placeholder="000.000.000-00" required className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />
                        </div>
                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">E-mail</label>
                          <input type="email" placeholder="seu@email.com" required className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />
                        </div>
                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">Telefone / WhatsApp</label>
                          <input type="tel" placeholder="(00) 00000-0000" required className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]" />
                        </div>

                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">Data de Nascimento</label>
                          <input
                            type="text"
                            placeholder="DD/MM/AAAA"
                            value={dataNascimento}
                            onChange={handleDataNascimento}
                            maxLength="10"
                            required
                            className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] text-[#7a6b73] block mb-1 font-semibold uppercase tracking-wider">Criar Senha</label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••"
                              required
                              className="w-full px-3 py-2 border border-[#CBBCA5] rounded-lg text-[13px] bg-[#FCF9F5] text-[#4a4048] placeholder:text-[#4a4048] outline-none focus:border-[#8D6679] focus:ring-1 focus:ring-[#8D6679]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-[9px] text-[#7a6b73] hover:text-[#5f4453] transition-colors"
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <button type="submit" className="w-full text-center bg-[#8D6679] hover:bg-[#5f4453] text-white py-3.5 rounded-xl font-semibold text-[14px] transition-colors font-serif shadow-md">
                        Finalizar Cadastro
                      </button>

                      <div className="text-center mt-4">
                        <button
                          type="button"
                          onClick={() => setFormView('login')}
                          className="text-[#7a6b73] hover:text-[#5f4453] text-[13px] font-medium transition-colors">
                          Já tem conta? <span className="text-[#8D6679] font-bold">Faça login</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

              </div>
            </div>
          </div>
        </section>
      </div>}

      {/* ==========================================
          TELA CURRÍCULO (Cabeçalho Branco + Estante 3D de Livros do HTML)
          ========================================== */}
      {modo === 'curriculo' && <div className="animate-in fade-in duration-500 bg-white pb-20">

        {/* CABEÇALHO BRANCO */}
        <section id="inicio-cv" className="pt-20 pb-16 px-6 text-center border-b border-[#DDE1E4]">
          <div className="max-w-[1000px] mx-auto">
            <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/download-Su8yI.jpeg" alt="Rosana Ramires" className="w-[140px] h-[140px] rounded-full object-cover mx-auto border-[3px] border-[#C9A94E] shadow-md" />
            <div className="text-[#C9A94E] text-[11px] tracking-[3px] uppercase font-semibold mt-8 mb-4 font-serif">
              CURRÍCULO · 2026
            </div>
            <h1 className="text-[34px] md:text-[46px] text-[#5f4453] font-serif font-medium tracking-wide mb-6">
              Rosana Laura de Castro Farias Ramires
            </h1>
            <p className="text-[17px] md:text-[19px] text-[#4a4048] italic max-w-[800px] mx-auto leading-relaxed">
              Advogada, docente e palestrante em Direito e Governança Pública. Doutora e Mestre em Direito Constitucional pela PUC-SP. Duas décadas de serviço às instituições de Mato Grosso.
            </p>
          </div>
        </section>

        {/* CONTEÚDO DO CURRÍCULO INTERATIVO */}
        <div className="cv-container">

          {/* 1. SÍNTESE */}
          <section id="numeros">
            <div className="wrap">
              <p className="kicker">Síntese</p>
              <h2 className="sec">A trajetória em números</h2>
              <div className="rule"></div>
              <div className="grid">
                <div className="tile"><div className="n"><span>25</span><em>+</em></div><div className="l">anos de trajetória jurídica</div></div>
                <div className="tile"><div className="n"><span>9</span></div><div className="l">anos no Tribunal de Contas — quase uma década (mar/2010 – mar/2019)</div></div>
                <div className="tile"><div className="n"><span>24</span></div><div className="l">anos de docência no ensino superior</div></div>
                <div className="tile"><div className="n"><span>9</span></div><div className="l">publicações acadêmicas</div></div>
                <div className="tile"><div className="n"><span>61</span></div><div className="l">eventos, congressos e seminários</div></div>
                <div className="tile"><div className="n"><span>4</span></div><div className="l">periódicos científicos como revisora</div></div>
                <div className="tile"><div className="n"><span>3</span></div><div className="l">idiomas de trabalho</div></div>
                <div className="tile"><div className="n"><span>2</span></div><div className="l">mandatos de presidente da Comissão de Startups e Inovação da OAB-MT</div></div>
                <div className="tile"><div className="n"><span>1</span></div><div className="l">lista tríplice TRE-MT integrada (2024)</div></div>
              </div>
            </div>
          </section>

          {/* 2. TRAJETÓRIA */}
          <section id="trajetoria">
            <div className="wrap">
              <p className="kicker">Linha do tempo interativa — clique em cada marco</p>
              <h2 className="sec">Trajetória</h2>
              <div className="rule"></div>
              <div className="tl">
                {linhaDoTempoCV.map((item, index) => (
                  <div key={index} className={`ev ${openEventCV === index ? 'open' : ''} ${item.mark ? 'mark' : ''}`} onClick={() => setOpenEventCV(openEventCV === index ? null : index)}>
                    <div className="yr">{item.yr}</div>
                    <div className="tt">{item.tt}</div>
                    <div className="dt">{item.dt}</div>
                    <div className="hint">{openEventCV === index ? '- fechar' : '+ detalhes'}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. FORMAÇÃO */}
          <section id="formacao" style={{ background: '#fff' }}>
            <div className="wrap">
              <p className="kicker">Titulação</p>
              <h2 className="sec">Formação acadêmica</h2>
              <div className="rule"></div>
              <div className="cards">
                <div className="card doc"><div className="deg">Doutorado · 2014-2019</div><h3>Direito Constitucional</h3><p>PUC-SP · Orient. Profa. Flávia Piovesan<br />Tese: Direito do Controle Externo, Direitos Humanos e o Direito Constitucional Internacional</p></div>
                <div className="card doc"><div className="deg">Mestrado · 2002-2006</div><h3>Direito Constitucional</h3><p>PUC-SP · Orient. Profa. Flávia Piovesan<br />Jurisdição Constitucional Internacional e a tutela interamericana de Direitos Humanos</p></div>
                <div className="card"><div className="deg">Especialização · 2013-2015</div><h3>Direito e Controle Externo</h3><p>Fundação Getúlio Vargas (FGV) · 432h<br />Monografia: O Poder Nomogenético dos Tribunais de Contas</p></div>
                <div className="card"><div className="deg">Especialização · 2002-2004</div><h3>Direito Constitucional</h3><p>Escola Superior de Direito Constitucional (ESDC) · 360h · Tratados internacionais de Direitos Humanos e responsabilidade civil e internacional</p></div>
                <div className="card"><div className="deg">Especialização em andamento</div><h3>Direito, Tecnologia e Justiça 4.0</h3><p>Escola Nacional da Magistratura (ENM) · 410h</p></div>
                <div className="card"><div className="deg">MBA em andamento · desde 2025</div><h3>Planejamento Tributário e Recuperações de Crédito</h3><p>BSSP Pós-Graduações</p></div>
                <div className="card"><div className="deg">Formação Internacional · 2013-2015</div><h3>Direitos Humanos</h3><p>Universidad Pablo de Olavide (Espanha) · Bolsista · Curso de formação especializada</p></div>
                <div className="card"><div className="deg">Graduação · 1997-2001</div><h3>Direito</h3><p>Universidade do Oeste Paulista (UNOESTE) · Melhor Aluna (2002) · Iniciação Científica (2001)</p></div>
                <div className="card"><div className="deg">Extensão · 2021</div><h3>LGPD: Governança e Compliance</h3><p>FEA-USP · 36h · e Minicurso LGPD (ANPPD)</p></div>
              </div>
            </div>
          </section>

          {/* 4. ATUAÇÃO */}
          <section id="atuacao">
            <div className="wrap">
              <p className="kicker">Experiência</p>
              <h2 className="sec">Atuação profissional</h2>
              <div className="rule"></div>

              <div className="tabs">
                <div className={`tab ${abaAtuacaoCV === 'p1' ? 'on' : ''}`} onClick={() => setAbaAtuacaoCV('p1')}>Judiciário & Controle</div>
                <div className={`tab ${abaAtuacaoCV === 'p2' ? 'on' : ''}`} onClick={() => setAbaAtuacaoCV('p2')}>Advocacia</div>
                <div className={`tab ${abaAtuacaoCV === 'p3' ? 'on' : ''}`} onClick={() => setAbaAtuacaoCV('p3')}>Docência</div>
                <div className={`tab ${abaAtuacaoCV === 'p4' ? 'on' : ''}`} onClick={() => setAbaAtuacaoCV('p4')}>Institucional</div>
              </div>

              {abaAtuacaoCV === 'p1' && <div className="pane on animate-in fade-in duration-300" id="p1">
                <div className="role"><div className="per">2010 – 2019</div><div className="what"><b>Tribunal de Contas do Estado de Mato Grosso</b><span>Consultora Técnico-Jurídica de Conselheiro · Membro permanente do Comitê Técnico (2011-2019)</span></div></div>
                <div className="role"><div className="per">2007 – 2010</div><div className="what"><b>Tribunal de Justiça do Estado de Mato Grosso</b><span>Assessora Jurídica de Desembargador — minutas de decisões, votos e anteprojetos normativos</span></div></div>
                <div className="role"><div className="per">2010 – 2019</div><div className="what"><b>Tribunal Regional Eleitoral de Mato Grosso</b><span>Mesária e Presidente de Mesa Eleitoral — serviço direto ao processo eleitoral</span></div></div>
                <div className="role"><div className="per">2024</div><div className="what"><b>Tribunal Regional Eleitoral de Mato Grosso</b><span>Membro da Lista Tríplice para juiz-jurista</span></div></div>
                <div className="role"><div className="per">2002 – 2004</div><div className="what"><b>Procuradoria Geral do Estado de São Paulo</b><span>Advogada dativa (atuação voluntária)</span></div></div>
              </div>}

              {abaAtuacaoCV === 'p2' && <div className="pane on animate-in fade-in duration-300" id="p2">
                <div className="role"><div className="per">2019 – atual</div><div className="what"><b>Rosana Ramires Sociedade Individual de Advocacia</b><span>Sócia-proprietária · Direito público (administrativo, tributário, ambiental, minerário), empresarial, contratos, startups e controle externo · Legal design e visual law</span></div></div>
                <div className="role"><div className="per">2004 – 2007</div><div className="what"><b>Peixoto & Farias Ramires Advogados Associados</b><span>Sócia fundadora · Advocacia</span></div></div>
                <div className="role"><div className="per">2002</div><div className="what"><b>Escritório H.N.A & Carvalho</b><span>Advogada</span></div></div>
              </div>}

              {abaAtuacaoCV === 'p3' && <div className="pane on animate-in fade-in duration-300" id="p3">
                <div className="role"><div className="per">2022 – 2024</div><div className="what"><b>Universidade Federal de Mato Grosso (UFMT)</b><span>Docente · em 2024, Metodologia da Pesquisa Jurídica no PPGD (Mestrado) · docência anterior 2009-2017</span></div></div>
                <div className="role"><div className="per">2004 – 2010</div><div className="what"><b>Universidade de Cuiabá (UNIC)</b><span>Professora titular — Direito Constitucional e Relações Internacionais</span></div></div>
                <div className="role"><div className="per">2018 – 2020</div><div className="what"><b>FESMP-MT · EADP/AMIS · ESUD</b><span>Docente e coordenadora pedagógica em escolas superiores e de governo</span></div></div>
                <div className="role"><div className="per">2007 – atual</div><div className="what"><b>ICAP · IMEJ · Unipós · ATAME · ESA-MT</b><span>Docente e palestrante em cursos de pós-graduação lato sensu em Direito Público</span></div></div>
                <div className="role"><div className="per">2002 – 2004</div><div className="what"><b>UNIESP — Faculdade de Presidente Epitácio (FAPE)</b><span>Coordenadora do Curso de Direito, professora titular e Advogada-Chefe do Departamento Jurídico</span></div></div>
                <div className="role"><div className="per">2020 – 2022</div><div className="what"><b>Uniasselvi</b><span>Docente</span></div></div>
                <div className="role"><div className="per">2012 – 2025</div><div className="what"><b>Orientações e bancas acadêmicas</b><span>Monografias de especialização em Direito Administrativo orientadas e concluídas (UFMT) · Participação em bancas de dissertação de mestrado (UFMT) e de tese de doutorado (FADISP)</span></div></div>
              </div>}

              {abaAtuacaoCV === 'p4' && <div className="pane on animate-in fade-in duration-300" id="p4">
                <div className="role"><div className="per">2022 – 2025</div><div className="what"><b>OAB-MT</b><span>Presidente da Comissão de Direito para Startups e de Inovação</span></div></div>
                <div className="role"><div className="per">atual</div><div className="what"><b>OAB-MT — Comissões temáticas</b><span>Membro das Comissões de Direito Eleitoral, Direito Administrativo, Direito Tributário, Direito Ambiental, de Estudos Constitucionais, da Mulher Advogada e de Defesa da Pessoa com Deficiência</span></div></div>
                <div className="role"><div className="per">2022 – 2024</div><div className="what"><b>FIEMT — Conselho de Inovação e Tecnologia (COINTEC)</b><span>Conselheira, em representação da OAB-MT</span></div></div>
                <div className="role"><div className="per">2021 – atual</div><div className="what"><b>Conselho Regional de Medicina de Mato Grosso</b><span>Defensora Dativa</span></div></div>
                <div className="role"><div className="per">2019 – atual</div><div className="what"><b>Periódicos científicos</b><span>Revisora: Revista da AGU · Revista Administração Pública e Gestão Social · Revista Direito em Debate (Unijuí) · Revista Raízes Jurídicas</span></div></div>
                <div className="role"><div className="per">2022</div><div className="what"><b>Global Legal Hackathon Brasil / Mato Grosso</b><span>Organizadora</span></div></div>
              </div>}

              <div style={{ marginTop: '56px' }}>
                <p className="kicker">Áreas de atuação (CNPq)</p><div className="rule"></div>
                <div className="abar"><div className="lab"><span>Direito Constitucional</span><span>especialidade</span></div><div className="tr"><div className="fl" style={{ width: '98%' }}></div></div></div>
                <div className="abar"><div className="lab"><span>Controle Externo & Dir. Financeiro-Orçamentário</span><span>especialidade</span></div><div className="tr"><div className="fl" style={{ width: '95%' }}></div></div></div>
                <div className="abar"><div className="lab"><span>Direito Administrativo</span><span>subárea</span></div><div className="tr"><div className="fl" style={{ width: '88%' }}></div></div></div>
                <div className="abar"><div className="lab"><span>Direitos Humanos & Direito Internacional</span><span>linha de pesquisa</span></div><div className="tr"><div className="fl" style={{ width: '82%' }}></div></div></div>
                <div className="abar"><div className="lab"><span>Direito Tributário</span><span>subárea</span></div><div className="tr"><div className="fl" style={{ width: '80%' }}></div></div></div>
                <div className="abar"><div className="lab"><span>LegalTechs, Startups & Compliance de Dados</span><span>subárea</span></div><div className="tr"><div className="fl" style={{ width: '76%' }}></div></div></div>
              </div>
            </div>
          </section>

          {/* 5. PUBLICAÇÕES (ESTANTE DE LIVROS DO HTML) */}
          <section id="publicacoes" style={{ background: '#fff' }}>
            <div className="wrap">
              <p className="kicker">Produção intelectual</p>
              <h2 className="sec">Publicações</h2>
              <div className="rule"></div>
              <p className="pub-note">Livros autorais — inclusive a tese de doutorado no prelo pela Editora Dialética — capítulos em obras coletivas de editoras jurídicas de referência (Almedina, Fórum e Juruá) e artigos em periódicos científicos.</p>

              <div className="shelf">
                {/* Livro 1 - Dialética (No Prelo) */}
                <div className="book">
                  <div className="cover c-dial">
                    <div className="prelo">No prelo</div>
                    <div className="ed">Doutorado · PUC-SP</div>
                    <div className="ti">DIREITO DO CONTROLE EXTERNO TRANSNACIONAL</div>
                    <div className="au">Rosana Laura de Castro Farias Ramires</div>
                  </div>
                  <div className="meta">
                    <span className="chip">Livro no prelo</span>
                    <div className="d">Editora Dialética · publicação da tese de doutoramento</div>
                  </div>
                </div>

                {/* Livro 2 - Administração Pública na Era da Consensualidade */}
                <div className="book">
                  <div className="cover">
                    <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/adm-publica-VeZHs.jpg" alt="Administração Pública na Era da Consensualidade" />
                  </div>
                  <div className="meta">
                    <span className="chip">Livro · 231 p.</span>
                    <div className="d">1ª edição, 2018 · v. 1</div>
                  </div>
                </div>

                {/* Livro 3 - Mediação e Arbitragem */}
                <div className="book">
                  <div className="cover">
                    <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/mediaaao-llHZ8.jpeg" alt="Mediação e Arbitragem na Administração Pública" />
                  </div>
                  <div className="meta">
                    <span className="chip">Capítulo de livro</span>
                    <div className="d">Brasil e Portugal · Org. Júdice Moreira, Nascimbeni, Beyrodt e Tonin</div>
                  </div>
                </div>

                {/* Livro 4 - Juruá */}
                <div className="book">
                  <div className="cover">
                    <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/20233-5RYPb.jpg" alt="Estudos em Direito Público" />
                  </div>
                  <div className="meta">
                    <span className="chip">Capítulo de livro</span>
                    <div className="d">Editora Juruá · Direitos Humanos e Controle Externo</div>
                  </div>
                </div>
              </div>

              {/* BOTÃO LATTES COM FOTO E NOME */}
              <div className="mt-12 flex flex-col items-center justify-center bg-[#FCF9F5] border border-[#CBBCA5] rounded-2xl p-8 shadow-sm max-w-[600px] mx-auto text-center">
                <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/download-Su8yI.jpeg" alt="Rosana Ramires" className="w-[80px] h-[80px] rounded-full object-cover mb-4 border-[2px] border-[#C9A94E] shadow-sm" />
                <h3 className="text-[19px] text-[#5f4453] font-serif font-semibold mb-1">Dra. Rosana Ramires</h3>
                <p className="text-[13px] text-[#7a6b73] mb-5">Acesse a trajetória acadêmica e profissional completa na plataforma do CNPq.</p>
                <a href="https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4745374P0" target="_blank" rel="noreferrer" className="inline-block px-8 py-3.5 rounded-full font-semibold text-[14px] tracking-wide bg-[#8D6679] text-white hover:bg-[#5f4453] transition-colors font-serif shadow-md text-center">
                  Acessar Currículo Lattes Completo
                </a>
              </div>

            </div>
          </section>

        </div>
      </div>}

      {/* ==========================================
          TELA REVISTA DIGITAL DA ADVOGADA
          ========================================== */}
      {modo === 'revista' && (
        <div className="revista-container animate-in fade-in duration-500 bg-[#FCF9F5] min-h-screen pt-[70px]">
          <style dangerouslySetInnerHTML={{
            __html: `
            .revista-container {
              --malva:#8E6180;--deep:#513A4F;--ink:#2B2331;--gold:#A98750;--gold2:#C7A96B;--bege:#F6F1EC;--paper:#FBF8F4;--txt:#3A2E33;--txt2:#6B5D64;--line:#E2D8CC;
              font-family: Georgia, 'Times New Roman', serif; background: var(--paper); color: var(--txt); line-height: 1.7;
            }
            .revista-container .k { font-family:'Segoe UI',Helvetica,sans-serif;letter-spacing:.28em;text-transform:uppercase;font-size:11px }
            .revista-container .reveal { opacity:0; transform:translateY(26px); transition:opacity .9s ease,transform .9s ease }
            .revista-container .reveal.in { opacity:1; transform:none }
            .revista-container .capa { min-height:100vh; background:linear-gradient(165deg,#5C4759 0%,#4C3A4C 55%,#3F3040 100%); color:#EDE4E9; position:relative; overflow:hidden; display:flex; flex-direction:column }
            .revista-container .capa::after { content:''; position:absolute; inset:0; background:radial-gradient(900px 500px at 78% 40%, rgba(169,135,80,.14), transparent 60%) }
            .revista-container .masthead { padding:34px 6vw 0; display:flex; justify-content:space-between; align-items:baseline; position:relative; z-index:2 }
            .revista-container .masthead .ed { color:var(--gold2); font-family:'Segoe UI',sans-serif; font-size:11px; letter-spacing:.3em; text-transform:uppercase }
            .revista-container .capa-grid { flex:1; display:grid; grid-template-columns:1.1fr .9fr; align-items:center; padding:0 6vw 60px; gap:4vw; position:relative; z-index:2 }
            .revista-container .capa h1 { font-size:clamp(52px,7.5vw,110px); line-height:.98; font-weight:normal; letter-spacing:.01em; margin: 0; }
            .revista-container .capa h1 em { font-style:italic; color:var(--gold2) }
            .revista-container .capa .lede { margin-top:28px; font-size:19px; font-style:italic; color:#CBBFC6; max-width:34ch }
            .revista-container .chamadas { margin-top:44px; display:flex; flex-direction:column; gap:14px }
            .revista-container .chamadas a { color:#EDE4E9; text-decoration:none; display:flex; gap:14px; align-items:baseline; font-size:15.5px; transition:.3s }
            .revista-container .chamadas a:hover { color:var(--gold2); transform:translateX(6px) }
            .revista-container .chamadas .n { color:var(--gold); font-family:'Segoe UI',sans-serif; font-size:11px; letter-spacing:.2em }
            .revista-container .foto-capa { position:relative; justify-self:end; width:min(38vw,460px) }
            .revista-container .foto-capa img { width:100%; display:block; border-radius:2px; filter:saturate(.82) contrast(1.04); box-shadow:0 40px 80px rgba(0,0,0,.45) }
            .revista-container .foto-capa .fr { position:relative }
            .revista-container .foto-capa .fr::before { content:''; position:absolute; inset:-16px 16px 16px -16px; border:1px solid rgba(199,169,107,.45); border-radius:2px }
            .revista-container .foto-capa figcaption { margin-top:14px; color:#9d8f97; font-size:12.5px; font-style:italic; text-align:right }
            .revista-container .selo { position:absolute; bottom:40px; left:6vw; color:#9d8f97; font-family:'Segoe UI',sans-serif; font-size:11px; letter-spacing:.22em; text-transform:uppercase; z-index:3 }
            .revista-container .scroll-hint { position:absolute; bottom:40px; right:6vw; color:var(--gold2); font-size:22px; animation:bounce 2s infinite; z-index:3 }
            @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
            .revista-container .wrap { max-width:1040px; margin:0 auto; padding:0 6vw }
            .revista-container section { padding:90px 0 }
            .revista-container .editorial .k { color:var(--gold) }
            .revista-container .editorial h2 { font-size:clamp(30px,4vw,44px); font-weight:normal; color:var(--deep); margin:14px 0 30px; line-height:1.2 }
            .revista-container .editorial .body { columns:2; column-gap:44px; font-size:16.5px; text-align:justify }
            .revista-container .editorial .body p { margin-bottom:16px }
            .revista-container .editorial .body p:first-child::first-letter { font-size:64px; float:left; line-height:.85; padding:6px 10px 0 0; color:var(--gold); font-style:italic }
            @media(max-width:760px) { .revista-container .editorial .body{columns:1} .revista-container .capa-grid{grid-template-columns:1fr} .revista-container .foto-capa{width:70vw;justify-self:center} }
            .revista-container .numeros { background:var(--deep); color:#EDE4E9; position:relative; overflow:hidden }
            .revista-container .numeros::after { content:''; position:absolute; inset:0; background:radial-gradient(700px 400px at 15% 20%, rgba(169,135,80,.12), transparent 60%) }
            .revista-container .numeros .wrap { position:relative; z-index:2 }
            .revista-container .numeros .k { color:var(--gold2) }
            .revista-container .ngrid { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:44px 34px; margin-top:56px }
            .revista-container .nitem .big { font-size:clamp(64px,7vw,96px); line-height:1; color:#fff }
            .revista-container .nitem .big em { font-style:normal; color:var(--gold2); font-size:.55em }
            .revista-container .nitem .lab { margin-top:10px; font-size:14px; color:#BDAEB7; border-top:1px solid rgba(199,169,107,.4); padding-top:10px; max-width:24ch }
            .revista-container .materia .k { color:var(--gold) }
            .revista-container .materia h2 { font-size:clamp(30px,4vw,44px); font-weight:normal; color:var(--deep); margin:14px 0 8px }
            .revista-container .sub { font-style:italic; color:var(--txt2); font-size:17px; margin-bottom:60px }
            .revista-container .ato { display:grid; grid-template-columns:200px 1fr; gap:40px; margin-bottom:70px; align-items:start }
            .revista-container .ato .ano { font-size:clamp(44px,5vw,64px); color:var(--gold); line-height:1; font-style:italic }
            .revista-container .ato .ano small { display:block; font-family:'Segoe UI',sans-serif; font-size:10.5px; letter-spacing:.24em; text-transform:uppercase; color:var(--txt2); font-style:normal; margin-top:8px }
            .revista-container .ato h3 { font-size:24px; font-weight:normal; color:var(--deep); margin-bottom:12px }
            .revista-container .ato p { font-size:16px; color:var(--txt2); text-align:justify }
            @media(max-width:700px) { .revista-container .ato{grid-template-columns:1fr;gap:10px} }
            .revista-container .pull { border-top:1px solid var(--gold); border-bottom:1px solid var(--gold); padding:34px 8px; margin:70px auto; max-width:720px; text-align:center; font-size:clamp(17px,2.3vw,25px); font-style:italic; color:var(--deep); line-height:1.5 }
            .revista-container .pull .who { display:block; margin-top:14px; font-size:11px; font-style:normal; font-family:'Segoe UI',sans-serif; letter-spacing:.24em; text-transform:uppercase; color:var(--gold) }
            .revista-container .estante h2 { font-size:clamp(30px,4vw,44px); font-weight:normal; color:var(--deep); margin:14px 0 8px }
            .revista-container .egrid { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:30px; margin-top:50px }
            .revista-container .livro { perspective:900px }
            .revista-container .livro .cv { aspect-ratio:69/100; border-radius:3px 8px 8px 3px; overflow:hidden; box-shadow:8px 14px 30px rgba(46,38,43,.25); transition:.4s; transform-style:preserve-3d; position:relative; background:#2b2530 }
            .revista-container .livro:hover .cv { transform:rotateY(-10deg) translateY(-8px); box-shadow:22px 22px 44px rgba(46,38,43,.3) }
            .revista-container .livro img { width:100%; height:100%; object-fit:contain; display:block }
            .revista-container .livro .cv.tipografica { display:flex; flex-direction:column; justify-content:space-between; padding:22px 18px; color:#fff; background:linear-gradient(160deg,#3E4A5C,#232B38); border:1px solid var(--gold) }
            .revista-container .livro .cv .ed { font-family:'Segoe UI',sans-serif; font-size:9.5px; letter-spacing:.22em; text-transform:uppercase; opacity:.85 }
            .revista-container .livro .cv .ti { font-size:16px; line-height:1.35 }
            .revista-container .livro .cv .au { font-size:11px; opacity:.9; border-top:1px solid rgba(255,255,255,.35); padding-top:9px }
            .revista-container .prelo { position:absolute; top:16px; right:-36px; transform:rotate(38deg); background:var(--gold); color:#fff; font-family:'Segoe UI',sans-serif; font-size:10px; letter-spacing:.16em; text-transform:uppercase; padding:4px 42px }
            .revista-container .livro .leg { margin-top:12px; font-size:13px; color:var(--txt2) }
            .revista-container .livro .leg b { color:var(--deep); font-weight:normal; display:block; font-size:14.5px }
            .revista-container .mulheres { background:var(--deep); color:#EDE4E9; position:relative; overflow:hidden }
            .revista-container .mulheres::after { content:''; position:absolute; inset:0; background:radial-gradient(700px 400px at 85% 15%, rgba(169,135,80,.12), transparent 60%) }
            .revista-container .mulheres .wrap { position:relative; z-index:2 }
            .revista-container .mulheres .k { color:var(--gold2) }
            .revista-container .mgrande { display:flex; align-items:baseline; gap:26px; flex-wrap:wrap; margin-top:30px }
            .revista-container .mgrande .n4 { font-size:clamp(110px,16vw,210px); line-height:.9; color:var(--gold2); font-style:italic }
            .revista-container .mgrande .mtx { max-width:30ch; font-size:clamp(19px,2.4vw,26px); line-height:1.45; color:#EDE4E9 }
            .revista-container .mlista { margin-top:56px; border-top:1px solid rgba(199,169,107,.4) }
            .revista-container .mrow { display:grid; grid-template-columns:150px 1fr; gap:24px; padding:20px 4px; border-bottom:1px solid rgba(199,169,107,.25); align-items:baseline }
            .revista-container .mrow .my { font-family:'Segoe UI',sans-serif; font-size:13px; letter-spacing:.16em; color:var(--gold2) }
            .revista-container .mrow .mn { font-size:19px; color:#fff }
            .revista-container .mrow .mn small { display:block; font-size:13px; color:#BDAEB7; font-style:italic }
            .revista-container .mfecho { margin-top:44px; font-size:16.5px; color:#CBBFC6; max-width:70ch; text-align:justify }
            .revista-container .mfecho b { color:var(--gold2); font-weight:normal }
            .revista-container .cand { background:linear-gradient(165deg,#382B33,#241D21); color:#EDE4E9; text-align:center }
            .revista-container .cand .k { color:var(--gold2) }
            .revista-container .cand h2 { font-size:clamp(30px,4.4vw,50px); font-weight:normal; margin:18px auto 26px; max-width:20ch; line-height:1.25 }
            .revista-container .cand h2 em { font-style:italic; color:var(--gold2) }
            .revista-container .cand .meta { display:flex; justify-content:center; gap:44px; flex-wrap:wrap; margin-top:44px }
            .revista-container .cand .meta div { font-size:14px; color:#BDAEB7 }
            .revista-container .cand .meta b { display:block; color:#fff; font-weight:normal; font-size:17px; margin-bottom:4px }
          `}} />

          {/* CAPA */}
          <header className="capa">
            <div className="masthead">
              <span className="k" style={{ color: '#EDE4E9' }}>Perfil &amp; Trajetória</span>
              <span className="ed">Edição Especial · TRE-MT · 2026</span>
            </div>
            <div className="capa-grid">
              <div>
                <h1>Rosana<br /><em>Ramires</em></h1>
                <p className="lede">A jurista que aproxima o Direito de quem ele serve — da mesa de votação ao gabinete, das contas públicas à sala de aula.</p>
                <nav className="chamadas">
                  <a href="#editorial"><span className="n">01</span> Técnica, independência e uma Justiça que se explica</a>
                  <a href="#numeros"><span className="n">02</span> Uma trajetória em números — 25 anos de Direito</a>
                  <a href="#materia"><span className="n">03</span> De Cuiabá ao interior de São Paulo — e de volta: formação, retorno e serviço à terra natal</a>
                  <a href="#estante"><span className="n">04</span> A estante: livros, capítulos e a tese que virou livro</a>
                  <a href="#mulheres"><span className="n">05</span> 94 anos, quatro mulheres — a história de inclusão e de paridade que a Justiça Eleitoral Mato-grossense resgata</a>
                </nav>
              </div>
              <figure className="foto-capa">
                <div className="fr"><img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/download-Su8yI.jpeg" alt="Rosana Laura de Castro Farias Ramires" /></div>
                <figcaption>Rosana Laura de Castro Farias Ramires · OAB-MT 9931-A · OAB-SP 197.176</figcaption>
              </figure>
            </div>
            <div className="selo">Candidata a Juíza-Membro Substituta do TRE-MT · Classe Jurista</div>
            <div className="scroll-hint">↓</div>
          </header>

          {/* EDITORIAL */}
          <section className="editorial" id="editorial"><div className="wrap reveal in">
            <span className="k">Editorial</span>
            <h2>A competência mais transversal da Justiça Eleitoral tem nome: julgamento de contas</h2>
            <div className="body">
              <p>Há uma dimensão da Justiça Eleitoral que demanda relevante conhecimento interdisciplinar e fino tato interinstitucional: o exame minucioso das prestações de contas, os ritos, os prazos, a responsabilidade dos agentes. É trabalho de quem conhece o direito do controle — e foi exatamente a essa matéria que Rosana Ramires dedicou a vida profissional e acadêmica: quase uma década (março de 2010 a março de 2019) como consultora técnico-jurídica de conselheiro do Tribunal de Contas de Mato Grosso, doutorado na PUC-SP sobre direito do controle externo, livro e artigos publicados sobre o tema.</p>
              <p>Antes disso, serviu ao próprio Tribunal de Justiça de Mato Grosso, como assessora jurídica de gabinete de desembargador — redigindo minutas de decisões e votos, aprendendo por dentro o ofício de fundamentar. E, por nove anos, serviu à Justiça Eleitoral onde a cidadania acontece: como mesária e presidente de mesa receptora de votos.</p>
              <p>Mas talvez a credencial mais eloquente não esteja em título algum. Desde 2019, a marca da sua advocacia é a atuação perante o próprio Tribunal de Justiça de Mato Grosso — na tribuna, em memoriais e em sustentações orais. Os julgadores que a avaliarão não precisarão conhecê-la pelo papel: já a ouviram advogar. E é dessa prática diária que nasce a convicção que ela leva à Justiça Eleitoral: a Justiça em que o cidadão confia é a Justiça que ele compreende.</p>
            </div>
          </div></section>

          {/* NÚMEROS */}
          <section className="numeros" id="numeros"><div className="wrap reveal in">
            <span className="k">A trajetória em números</span>
            <div className="ngrid">
              <div className="nitem"><div className="big" data-n="25">25<em>+</em></div><div className="lab">anos de trajetória jurídica</div></div>
              <div className="nitem"><div className="big" data-n="9">9</div><div className="lab">anos no Tribunal de Contas — quase uma década (mar/2010–mar/2019)</div></div>
              <div className="nitem"><div className="big" data-n="9">9</div><div className="lab">anos de serviço direto à Justiça Eleitoral, como mesária e presidente de mesa</div></div>
              <div className="nitem"><div className="big" data-n="24">24</div><div className="lab">anos de docência no ensino superior</div></div>
              <div className="nitem"><div className="big" data-n="9">9</div><div className="lab">publicações acadêmicas</div></div>
              <div className="nitem"><div className="big" data-n="2">2</div><div className="lab">mandatos de presidente da Comissão de Startups e Inovação da OAB-MT</div></div>
              <div className="nitem"><div className="big" data-n="61">61</div><div className="lab">eventos, congressos e seminários</div></div>
              <div className="nitem"><div className="big" data-n="1">1</div><div className="lab">lista tríplice do TRE-MT já integrada, em 2024</div></div>
            </div>
          </div></section>

          {/* MATÉRIA */}
          <section className="materia" id="materia"><div className="wrap">
            <div className="reveal in">
              <span className="k">A história</span>
              <h2>Sete atos de uma vocação</h2>
              <p className="sub">De Cuiabá ao interior de São Paulo — e de volta ao Tribunal Pleno de Mato Grosso: uma história de formação, de retorno e de serviço à terra natal.</p>
            </div>
            <div className="ato reveal in"><div className="ano">1997<small>Ato I · Formação</small></div>
              <div><h3>A melhor aluna</h3><p>Graduada em Direito pela UNOESTE (1997-2001) com láurea de Melhor Aluna e prêmio de iniciação científica, segue direto para o mestrado em Direito Constitucional na PUC-SP, sob orientação da professora Flávia Piovesan — o alicerce acadêmico de tudo o que viria.</p></div></div>
            <div className="ato reveal in"><div className="ano">2002<small>Ato II · A advocacia</small></div>
              <div><h3>Da advocacia de massa às causas complexas</h3><p>Aos 22 anos, já coordenava o Curso de Direito da UNIESP e chefiava seu departamento jurídico, além de exercer advocacia privada individual e dativa perante a PGE-SP — e aos 24 fundava, com sócio, o escritório Peixoto &amp; Farias Ramires, o começo de uma advocacia de massa, bancária e consumerista: escola de volume, prazo e resiliência. Duas décadas depois, a advocacia amadurece para o formato customizado e de causas complexas que pratica desde 2019 — menos processos, mais profundidade.</p></div></div>
            <div className="ato reveal in"><div className="ano">2002<small>Ato III · A docência</small></div>
              <div><h3>24 anos de sala de aula</h3><p>De 2002 a 2026, são 24 anos ininterruptos de docência no ensino superior — graduação, especializações e mestrado — e de contribuição ao aperfeiçoamento contínuo de servidores públicos, além de palestras e mentorias em hackathons de Direito e Tecnologia.</p></div></div>
            <div className="ato reveal in"><div className="ano">2007<small>Ato IV · O gabinete</small></div>
              <div><h3>Servir ao Tribunal por dentro</h3><p>No TJMT, como assessora jurídica de gabinete de desembargador, aprende o peso de cada fundamentação: minutas de decisões, votos, anteprojetos normativos. É a experiência que transforma a advogada em alguém que conhece o ofício de julgar por dentro.</p></div></div>
            <div className="ato reveal in"><div className="ano">2010<small>Ato V · O controle</small></div>
              <div><h3>Quase uma década de contas públicas</h3><p>No TCE-MT, como consultora técnico-jurídica de conselheiro e membro permanente do Comitê Técnico, de março de 2010 a março de 2019, mergulha no direito do controle externo — a matéria-irmã do julgamento das contas eleitorais. No mesmo período, serve à Justiça Eleitoral como mesária e presidente de mesa, conclui a especialização na FGV e o doutorado na PUC-SP, com tese sobre controle externo e direitos humanos. Vence o prêmio TCE BIS de boas ideias e soluções.</p></div></div>
            <div className="ato reveal in"><div className="ano">2019<small>Ato VI · A inovação</small></div>
              <div><h3>Legal design e uma Justiça que se explica</h3><p>Funda a Rosana Ramires Sociedade Individual de Advocacia, voltada às causas complexas, com prática consolidada de legal design e visual law. Preside, por dois mandatos, a Comissão de Direito para Startups e Inovação da OAB-MT, organiza o Global Legal Hackathon regional, integra o COINTEC/FIEMT, lecionou na UFMT até 2025 — inclusive no mestrado — e cursa a especialização em Direito, Tecnologia e Justiça 4.0 da Escola Nacional da Magistratura. Na OAB-MT, integra sete comissões temáticas: Direito Eleitoral, Administrativo, Tributário, Ambiental, Estudos Constitucionais, Mulher Advogada e Defesa da Pessoa com Deficiência.</p></div></div>
            <div className="ato reveal in"><div className="ano">2024<small>Ato VII · O reconhecimento</small></div>
              <div><h3>A confiança do Pleno</h3><p>O Tribunal Pleno do TJMT inclui seu nome na lista tríplice para a vaga de juiz-jurista do TRE-MT. Em 2026, com a inscrição protocolada em processo exclusivo para advogadas, ela pede a renovação dessa confiança.</p></div></div>
            <div className="pull reveal in"><span style={{ whiteSpace: 'nowrap' }}>"A Justiça em que o cidadão confia</span><br /><span style={{ whiteSpace: 'nowrap' }}>é a Justiça que ele compreende."</span><span className="who">Rosana Ramires</span></div>
          </div></section>

          {/* ESTANTE */}
          <section className="estante" id="estante"><div className="wrap reveal in">
            <span className="k" style={{ color: 'var(--gold)' }}>Produção intelectual</span>
            <h2>A estante</h2>
            <p className="sub">Livros, capítulos em obras coletivas e artigos — e a tese de doutorado que chega às livrarias pela Editora Dialética.</p>
            <div className="egrid">
              <div className="livro"><div className="cv tipografica"><div className="prelo">No prelo</div><div className="ed">Livro · Editora Dialética</div><div className="ti">Direito do Controle Externo Transnacional: Contornos constitucionais dessa atuação dos Tribunais de Contas brasileiros</div><div className="au">Da tese de doutorado · PUC-SP, 2019</div></div><div className="leg"><b>O livro da tese</b>Editora Dialética · no prelo</div></div>
              <div className="livro"><div className="cv"><img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/adm-publica-VeZHs.jpg" alt="Administração Pública na Era da Consensualidade" /></div><div className="leg"><b>Administração Pública na Era da Consensualidade</b>Livro · 231 p. · 2018</div></div>
              <div className="livro"><div className="cv"><img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/mediaaao-llHZ8.jpeg" alt="Mediação e Arbitragem na Administração Pública" /></div><div className="leg"><b>Mediação e Arbitragem na Administração Pública</b>Capítulo · Almedina · 2020</div></div>
              <div className="livro"><div className="cv"><img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/20233-5RYPb.jpg" alt="Jurisdição Constitucional e Direito Constitucional Internacional" /></div><div className="leg"><b>Jurisdição Constitucional e Direito Constitucional Internacional</b>Capítulo · Fórum · 2016</div></div>
              <div className="livro"><div className="cv"><img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/download-Su8yI.jpeg" alt="Direitos Humanos — Volume II" /></div><div className="leg"><b>Direitos Humanos — Volume II</b>Capítulo · Juruá · 2007 · Org. Piovesan &amp; Ikawa</div></div>
            </div>
          </div></section>
        </div>
      )}

    </main>

    {/* RODAPÉ */}
    <footer id="contato" className="bg-[#5f4453] text-white pt-16 pb-6">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/10 pb-12 mb-6">
          <div>
            <img src="https://horizons-cdn.hostinger.com/a0ef02ea-a20e-401f-9791-88f1ce5d7a8e/modelo_site_rr_advocacia_previa-removebg-preview-removebg-preview-aUo7s.png" alt="Logo RR" className="h-[50px] object-contain mb-5" />
            <p className="text-[13.5px] opacity-90 font-light max-w-[300px] leading-relaxed">
              Rosana Ramires Advocacia — assessoria jurídica estratégica em direito público, administrativo e empresarial. Cuiabá/MT.
            </p>
          </div>
          <div>
            <h4 className="text-[13px] tracking-[1.5px] uppercase mb-5 text-[#CBBCA5] font-serif font-semibold">Fale no setor competente</h4>
            <ul className="space-y-3 text-[13px] opacity-90 font-light">
              <li className="flex items-center gap-2.5"><Calendar size={15} className="text-[#CBBCA5]" /><a href="mailto:agenda@rosanaramiresadv.com" className="hover:text-[#CBBCA5] transition-colors">agenda@rosanaramiresadv.com</a></li>
              <li className="flex items-center gap-2.5"><DollarSign size={15} className="text-[#CBBCA5]" /><a href="mailto:financeiro@rosanaramiresadv.com" className="hover:text-[#CBBCA5] transition-colors">financeiro@rosanaramiresadv.com</a></li>
              <li className="flex items-center gap-2.5"><Paperclip size={15} className="text-[#CBBCA5]" /><a href="mailto:documentoscliente@rosanaramiresadv.com" className="hover:text-[#CBBCA5] transition-colors">documentoscliente@rosanaramiresadv.com</a></li>
              <li className="flex items-center gap-2.5"><GraduationCap size={15} className="text-[#CBBCA5]" /><a href="mailto:cursos@rosanaramiresadv.com" className="hover:text-[#CBBCA5] transition-colors">cursos@rosanaramiresadv.com</a></li>
              <li className="flex items-center gap-2.5"><Users size={15} className="text-[#CBBCA5]" /><a href="mailto:dp@rosanaramiresadv.com" className="hover:text-[#CBBCA5] transition-colors">dp@rosanaramiresadv.com</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[13px] tracking-[1.5px] uppercase mb-5 text-[#CBBCA5] font-serif font-semibold">Atendimento</h4>
            <ul className="space-y-3 text-[13px] opacity-90 font-light">
              <li className="flex items-center gap-2.5"><Phone size={15} className="text-[#CBBCA5]" />WhatsApp: (65) 99947-7727</li>
              <li className="flex items-center gap-2.5"><Mail size={15} className="text-[#CBBCA5]" />rosana@rosanaramiresadv.com</li>
              <li className="flex items-center gap-2.5"><MapPin size={15} className="text-[#CBBCA5]" />Rua das Dálias, 541 — Jardim Cuiabá</li>
              <li className="flex items-center gap-2.5"><Clock size={15} className="text-[#CBBCA5]" />Seg a Sex, 8h às 18h</li>
            </ul>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-block mt-6 px-7 py-3 bg-white text-[#5f4453] font-semibold text-[13px] rounded-full hover:bg-[#F6F2EF] transition-colors shadow-sm">
              Falar no WhatsApp
            </a>
          </div>
        </div>
        <div className="text-center text-[11px] opacity-75 font-light">
          © 2026 Rosana Ramires Advocacia - OAB/MT 9.931-A e OAB/SP 197.176 - Política de Privacidade - Modelo/protótipo com conteúdo ilustrativo
        </div>
      </div>
    </footer>

    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="fixed right-6 bottom-6 z-[60] bg-[#25D366] text-white w-[60px] h-[60px] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Falar no WhatsApp">
      <Phone size={28} />
    </a>
  </div>;
}
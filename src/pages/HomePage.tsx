import { useState, useEffect, useRef } from "react";

const WHATSAPP_URL = "https://wa.me/5500000000000";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="text-gold-gradient font-bold text-sm uppercase tracking-widest mb-3 block">
    {children}
  </span>
);

const CTA = ({ children = "QUERO MINHA VAGA NA FORMAÇÃO" }: { children?: React.ReactNode }) => (
  <a
    href={WHATSAPP_URL}
    className="inline-block w-[400px] max-w-full bg-gradient-to-r from-[#90660E] to-[#D8BA67] hover:from-[#7A550B] hover:to-[#C8A35A] text-white font-bold uppercase tracking-wide text-sm md:text-base px-8 py-4 rounded-lg hover:shadow-[0_0_30px_rgba(216,186,103,0.4)] hover:scale-[1.02] transition-all duration-300 text-center"
  >
    {children}
  </a>
);

const faqs = [
  {
    q: "Terão aulas gravadas?",
    a: "Todas as aulas serão AO VIVO, mas elas ficarão gravadas para você na sua área de membros, para rever quantas vezes quiser durante seu período de acesso.",
  },
  {
    q: "Terá certificado?",
    a: "Sim, ao concluir a Formação Ilumina, você receberá um certificado de conclusão.",
  },
  {
    q: "Como reservo minha vaga?",
    a: "Para reservar sua vaga HOJE na Formação, você só precisa fazer sua aplicação e reserva. Depois, meu time entrará em contato para confirmar sua entrada e finalizar a sua inscrição.",
  },
  {
    q: "Quantas vagas estão disponíveis?",
    a: "As vagas são bem limitadas. A turma terá poucas pessoas, para garantir proximidade e acompanhamento real durante os 6 meses.",
  },
  {
    q: "Posso entrar depois?",
    a: "As aplicações para essa turma serão encerradas muito em breve, e não será mais possível fazer sua aplicação. Ainda não temos previsão de abertura de uma próxima turma esse ano.",
  },
];

export default function HomePage() {
  const [open, setOpen] = useState<number | null>(0);
  const processoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("reveal-visible");
        });
      },
      { threshold: 0.15 }
    );
    processoRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-brand-dark text-white">
      {/* HERO */}
      <section
        className="relative md:min-h-[85vh] min-h-screen flex items-center justify-center bg-brand-dark bg-cover bg-center hero-mobile-bg"
        style={{ backgroundImage: "url('/assets/BG 1 DESKTOP.webp')" }}
      >
        <div className="relative z-10 max-w-[1140px] mx-auto px-6 py-6 md:py-32 text-center">
          <img
            src="/assets/LOGO ILUMINA.svg"
            alt="Formação Ilumina"
            className="mx-auto mb-10 w-[160px] md:w-[250px]"
          />
          <h1 className="font-serif font-light text-[30px] md:text-[48px] leading-[1.15] text-white mb-6 max-w-5xl mx-auto">
            6 meses para você se formar na habilidade que vai levar sua carreira a um novo patamar profissional: a habilidade de{" "}
            <em className="italic text-gold-gradient">destravar pessoas</em>.
          </h1>
          <p className="text-white text-[16px] md:text-[20px] max-w-2xl mx-auto mb-10 leading-relaxed">
            As aplicações para a nova turma da Formação Ilumina — com Carol Rache, Eduarda Maia, Roberto Patrus e Juliana Chimeli — estão oficialmente abertas!
          </p>
          <CTA>QUERO ME APLICAR AGORA</CTA>
        </div>
      </section>

      {/* DOBRA 2 */}
      <section className="text-brand-dark py-20 md:py-28 bg-cover bg-center" style={{ backgroundImage: "url('/assets/BG BASE CLARA DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <Eyebrow>POR QUE A FORMAÇÃO ILUMINA</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-brand-dark mb-6">
              A Formação Ilumina foi criada para fazer valer a pena{" "}
              <em className="italic text-gold-gradient">todos os anos</em> que você investiu em sua formação técnica até aqui
            </h2>
            <p className="text-[#32373C] text-[18px] leading-relaxed mb-4">
              Nos próximos 6 meses, você terá em mãos as ferramentas mais poderosas a nível neurocientífico, psicológico e comportamental…
            </p>
            <p className="text-[#32373C] text-[18px] leading-relaxed">
              Para fazer com que o seu conhecimento técnico (que você passou anos investindo) finalmente gere resultado por meio das pessoas com quem você se relaciona.
            </p>
          </div>

          <p className="text-center text-[#32373C] text-[18px] mb-8">Não importa se você:</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                t: "É líder ou gestora no mundo corporativo e gostaria de entender como gerar mais resultados por meio da sua equipe",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                ),
                t: "É profissional autônoma e sente que poderia gerar muito mais resultado nos seus clientes se soubesse lidar melhor com o comportamento deles",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M22 10 12 4 2 10l10 6 10-6Z" />
                    <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                  </svg>
                ),
                t: "É uma mentora e gostaria que seus mentorados aplicassem mais os conhecimentos passados por você",
              },
            ].map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-brand-gold/20"
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-dark text-brand-gold mb-4">
                  {c.icon}
                </span>
                <p className="text-[#32373C] text-[18px] leading-relaxed">{c.t}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-[#32373C] text-[18px] max-w-[700px] mx-auto mb-8">
            Se você se encaixa em algum desses perfis e cansou de colecionar certificados em conhecimentos técnicos que só se repetem…
            <br />
            <strong className="text-brand-dark">A Formação Ilumina é para você!</strong>
          </p>
          <div className="text-center">
            <CTA />
          </div>
        </div>
      </section>

      {/* DOBRA 3 - Caminhos */}
      <section className="py-20 md:py-28 bg-cover bg-center bg-brand-dark" style={{ backgroundImage: "url('/assets/BG BASE DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>DOIS CAMINHOS</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-white mb-6">
              Além de abrir novas oportunidades profissionais
            </h2>
            <p className="text-white/80 text-[18px] leading-relaxed">
              Ao garantir sua certificação na Formação Ilumina, você tem dois caminhos:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                tag: "Caminho 1",
                title: "Tornar-se mais valorizada na carreira que você já possui",
                body: "Ao conseguir gerar mais resultado através das pessoas que você lidera ou dos clientes que você atende, e usar esse resultado para conseguir mais autoridade e valorização no mercado.",
                img: "/assets/IMG CAMINHO 1.webp",
              },
              {
                tag: "Caminho 2",
                title: "Tornar-se capacitada para atender outras pessoas que precisam de cura",
                body: "Principalmente se você já passou por programas como o Acenda Sua Luz, viveu a transformação que ele é capaz de gerar e sente o chamado de ajudar outras pessoas a passarem pela mesma transformação que você passou.",
                img: "/assets/IMG CAMINHO 2.webp",
              },
            ].map((c, i) => (
              <div
                key={i}
                className="bg-white/5 border border-brand-gold/30 rounded-2xl p-8 text-left"
              >
                <img src={c.img} alt={c.tag} className="w-full h-56 object-cover rounded-xl mb-6" />
                <span className="text-gold-gradient font-bold text-xs uppercase tracking-widest mb-3 block">
                  {c.tag}
                </span>
                <h3 className="font-serif font-light text-[24px] leading-[1.2] text-white mb-4">
                  {c.title}
                </h3>
                <p className="text-white/80 text-[18px] leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 4 - Fases */}
      <section className="text-brand-dark py-20 md:py-28 bg-cover bg-center" style={{ backgroundImage: "url('/assets/BG BASE CLARA DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>O QUE VOCÊ VAI RECEBER</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-brand-dark mb-6">
              Veja tudo o que você vai receber{" "}
              <em className="italic text-gold-gradient">na Formação</em>
            </h2>
            <p className="text-[#32373C] text-[18px] leading-relaxed">
              A Formação Ilumina é um processo dividido em 3 fases principais:
            </p>
          </div>

          <div className="relative max-w-[1000px] mx-auto">
            {/* linha vertical */}
            <div className="absolute top-2 bottom-2 w-px bg-brand-gold/40 left-1/2 -translate-x-1/2" />
            {[
              {
                fase: "Fase 1 — A base",
                mentores: "Roberto Patrus, Eduarda Maia e Juliana Chimeli",
                duracao: "3 meses",
                img: "/assets/IMG FASE 1.webp",
                body: [
                  "Nos 3 primeiros meses, você constrói a base que sustenta toda a sua atuação. É aqui que você desenvolve repertório, profundidade e clareza para compreender o ser humano para além do óbvio.",
                  "Você vai estudar neurociência, psicologia do desenvolvimento e leitura corporal para começar a identificar, com mais precisão, o que está por trás dos comportamentos, padrões emocionais, travas e respostas automáticas.",
                  "Porque antes de ajudar alguém a sair de um lugar, você precisa entender com profundidade o que está acontecendo dentro dela.",
                  "Nessa fase, você aprende a ler o que antes passava despercebido.",
                ],
              },
              {
                fase: "Fase 2 — O método",
                mentores: "Carol Rache",
                duracao: "2 meses",
                img: "/assets/IMG FASE 2.webp",
                body: [
                  "Um caminho claro para acolher, organizar e reconstruir processos internos. Depois de construir a base, você entra nos 2 meses dedicados ao Método ORAR:",
                  "Observar, Reconhecer, Acolher e Reconstruir.",
                  "Aqui, tudo o que antes era conhecimento começa a ganhar direção prática.",
                  "Essa é a fase em que você deixa de apenas entender o comportamento humano e passa a saber o que fazer com aquilo que enxerga.",
                ],
              },
              {
                fase: "Fase 3 — Comunicações e Vendas",
                mentores: "Eduarda Maia",
                duracao: "1 mês",
                img: "/assets/IMG FASE 3.webp",
                body: [
                  "Se você não souber comunicar o que faz, o valor da sua entrega se perde.",
                  "Por isso, nessa fase, você desenvolve comunicação estratégica e vendas para aprender a se posicionar, gerar confiança, criar conexão com as pessoas certas e apresentar sua atuação de forma clara, ética e poderosa.",
                  "Nessa fase, você aprende a comunicar sua potência de forma estratégica.",
                ],
              },
            ].map((f, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className="relative pt-10 md:pt-0 mb-16 last:mb-0 md:grid md:grid-cols-2 md:gap-12">
                  {/* dot */}
                  <span className="absolute top-2 w-6 h-6 rounded-full bg-brand-gold border-4 border-white shadow-[0_0_0_2px_#C8A35A] left-1/2 -translate-x-1/2" />
                  <div
                    className={`relative z-10 bg-white rounded-2xl p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-brand-gold/20 text-center md:text-left ${
                      isLeft ? "md:text-right" : "md:col-start-2"
                    }`}
                  >
                    <img
                      src={f.img}
                      alt={f.fase}
                      className="w-full h-56 object-cover rounded-2xl mb-6"
                    />
                    <Eyebrow>{`ETAPA 0${i + 1}`}</Eyebrow>
                    <h3 className="font-serif font-light text-[26px] md:text-[32px] leading-[1.15] text-brand-dark mb-4">
                      {f.fase}
                    </h3>
                    <p className="text-gold-gradient font-bold text-sm mb-4">
                      Mentores: <span className="text-[#32373C] font-normal">{f.mentores}</span>
                    </p>
                    {f.body.map((p, j) => (
                      <p key={j} className="text-[#32373C] text-[17px] leading-relaxed mb-3">
                        {p}
                      </p>
                    ))}
                    <p className="text-brand-dark font-bold mt-4">
                      Duração estimada: {f.duracao}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="max-w-[800px] mx-auto text-center mt-20">
            <p className="font-serif font-light text-[24px] md:text-[32px] leading-[1.2] text-brand-dark mb-4">
              Um cronograma para acelerar o seu desenvolvimento profissional.
            </p>
            <p className="text-[#32373C] text-[18px] leading-relaxed">
              Em apenas 6 meses, você acessa{" "}
              <strong>mais de 30 anos de experiência em comportamento humano</strong> somados e leva
              sua carreira para outro nível.
            </p>
          </div>
        </div>
      </section>

      {/* DOBRA 5 */}
      <section className="py-20 md:py-28 bg-cover bg-center bg-brand-dark" style={{ backgroundImage: "url('/assets/BG BASE DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>COMO É ENTREGUE</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-white">
              Como as 3 fases da Formação Ilumina{" "}
              <em className="italic text-gold-gradient">são entregues?</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                t: "Encontros ao vivo com mentores",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="m22 8-6 4 6 4V8Z" />
                    <rect x="2" y="6" width="14" height="12" rx="2" />
                  </svg>
                ),
              },
              {
                t: "Momentos de hotseat e dinâmicas práticas",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                ),
              },
              {
                t: "Acompanhamento da equipe e da Carol",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                ),
              },
            ].map((c, i) => (
              <div
                key={i}
                className="bg-white/5 border border-brand-gold/30 rounded-2xl p-8 text-center"
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-gold text-brand-dark mb-4">
                  {c.icon}
                </span>
                <h3 className="font-serif font-light text-[24px] leading-[1.2] text-white">{c.t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 6 - Bônus */}
      <section className="text-brand-dark py-20 md:py-28 bg-cover bg-center" style={{ backgroundImage: "url('/assets/BG BASE CLARA DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>PRESENTES EXCLUSIVOS</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-brand-dark">
              Além de presentes exclusivos para a{" "}
              <em className="italic text-gold-gradient">terceira turma</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-6 gap-6">
            {[
              {
                tag: "Para as 10 primeiras",
                title: "Sessão individual de clareza com Juliana Chimeli",
                body: "Você terá a oportunidade de se consultar e ganhar um direcionamento pessoal de como aplicar os conhecimentos da Formação Ilumina na sua vida profissional.",
                img: "/assets/sessao individual.webp",
              },
              {
                tag: "Para as 50 primeiras",
                title: "Workshop Presencial",
                body: "Ao final da Formação, você terá sua vaga garantida para participar de um workshop presencial com alguns mentores da Formação Ilumina, além de trocas com outras alunas da sua turma.",
                img: "/assets/workshop presencial.webp",
              },
              {
                tag: "Para todas as inscritas",
                title: "Grupo de Acompanhamento com Carol Rache",
                body: "Além de ter minha presença nesses próximos 6 meses, você poderá trocar experiências e dúvidas com outras mulheres que decidiram alcançar um novo patamar profissional por meio do comportamento humano.",
                img: "/assets/grupo de acompanhamento.webp",
              },
              {
                tag: "Para todas as inscritas",
                title: "1 ano de acesso extra ao Acenda Sua Luz",
                body: "Meu principal método, baseado em meus estudos em Harvard, para conquistar realização nas três principais áreas da sua vida: financeira, relações e corpo. Validado por mais de 20 mil alunas.",
                img: "/assets/1 ano de acesso.webp",
              },
              {
                tag: "Para todas as inscritas",
                title: "Planner físico de estudos",
                body: "Você terá em mãos um planner para anotar todos os modelos, ferramentas e conceitos que aprender durante a Formação Ilumina.",
                img: "/assets/planner fisico.webp",
              },
            ].map((b, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-brand-gold/20 flex flex-col overflow-hidden md:col-span-2 ${
                  i === 3 ? "md:col-start-2" : ""
                }`}
              >
                <img src={b.img} alt={b.title} className="w-full h-auto block" />
                <div className="p-8">
                  <span className="bg-gradient-to-r from-[#90660E] to-[#D8BA67] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full whitespace-nowrap inline-block mb-3">
                    {b.tag}
                  </span>
                  <h3 className="font-serif font-light text-[20px] md:text-[24px] leading-[1.2] text-brand-dark mb-3">
                    {b.title}
                  </h3>
                  <p className="text-[#32373C] text-[16px] leading-relaxed">{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 7 - Processo de aplicação */}
      <section className="py-20 md:py-28 bg-cover bg-center bg-brand-dark" style={{ backgroundImage: "url('/assets/BG BASE DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>PROCESSO DE APLICAÇÃO</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-white">
              Como funciona o{" "}
              <em className="italic text-gold-gradient">processo de aplicação?</em>
            </h2>
          </div>

          <div ref={processoRef} className="grid md:grid-cols-2 gap-6">
            {[
              {
                n: "1º",
                t: "Reserva",
                d: "Como temos muitas pessoas interessadas, é importante que você faça um sinal de reserva para garantir que sua vaga não seja tomada por outra pessoa.",
              },
              {
                n: "2º",
                t: "Aplicação",
                d: "Demonstre interesse por uma cadeira na Formação fazendo a sua aplicação rápida.",
              },
              {
                n: "3º",
                t: "Conversa com meu time",
                d: "Você deixará agendada uma conversa com meu time para tirar todas as suas dúvidas sobre a Formação, antes de finalizar sua inscrição. Para garantir que você tomou a decisão mais segura possível!",
              },
              {
                n: "4º",
                t: "Inscrição concluída",
                d: "Sua vaga será oficialmente confirmada, você será incluída no grupo de acompanhamento e receberá o planner de presente na sua casa.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="reveal bg-white/5 border border-brand-gold/30 rounded-2xl p-8 text-center"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="font-serif font-light text-gold-gradient text-[40px] leading-none mb-4">
                  {p.n}
                </div>
                <h3 className="font-serif font-light text-[28px] leading-[1.2] text-white mb-3">
                  {p.t}
                </h3>
                <p className="text-white/80 text-[16px] leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <CTA>QUERO COMEÇAR MINHA APLICAÇÃO</CTA>
          </div>
        </div>
      </section>

      {/* DOBRA 8 - Resumo */}
      <section className="text-brand-dark py-20 md:py-28 bg-cover bg-center" style={{ backgroundImage: "url('/assets/BG BASE CLARA DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left dobra8-spacing">
            <img
              src="/assets/LOGO ILUMINA.svg"
              alt="Formação Ilumina"
              className="w-[180px] mb-8 invert mx-auto md:mx-0"
            />
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-brand-dark">
              Relembre tudo o que você vai ganhar ao fazer parte da{" "}
              <em className="italic text-gold-gradient">terceira turma</em>
            </h2>
          </div>

          <ul className="space-y-4">
            {[
              "6 meses de formação com os mentores",
              "Encontros ao vivo + hotseats + dinâmicas práticas",
              "1 ano de acesso extra ao Programa Acenda",
              "Grupo de Acompanhamento no WhatsApp — com a Carol",
              "BÔNUS: Workshop Presencial ao final da Formação — 50 primeiras",
              "BÔNUS: 1 sessão individual de clareza — 10 primeiras",
              "BÔNUS FÍSICO: Planner de Estudos",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-4 bg-brand-dark rounded-xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gold-gradient flex-shrink-0 mt-0.5" style={{ stroke: "#D8BA67" }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-white text-[18px] font-bold">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-[1140px] mx-auto px-6 text-center mt-12">
          <CTA />
        </div>
      </section>

      {/* DOBRA 9 - Mentores */}
      <section className="py-20 md:py-28 bg-cover bg-center bg-brand-dark" style={{ backgroundImage: "url('/assets/BG BASE DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-16">
            <Eyebrow>SEUS MENTORES</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-white">
              Quem vai caminhar{" "}
              <em className="italic text-gold-gradient">ao seu lado</em>
            </h2>
          </div>

          {/* Carol Rache em destaque */}
          <div className="bg-white/5 border border-brand-gold/30 rounded-2xl overflow-hidden grid md:grid-cols-[1fr_1.3fr] gap-0 mb-12">
            <img
              src="/assets/FOTO CAROL.webp"
              alt="Carol Rache"
              className="w-full h-full object-cover object-top min-h-[360px]"
            />
            <div className="p-8 md:p-12">
              <h3 className="font-serif font-light text-[28px] md:text-[36px] leading-[1.15] text-white mb-6">
                Carol Rache
              </h3>
              <p className="text-white/80 text-[17px] leading-relaxed mb-4">
                Já são mais de 10 anos como Mentora de Desenvolvimento Pessoal. Primeiro, Carol acendeu a própria luz e se curou. Depois, transbordou essa transformação para mais de 40 mil pessoas, que tiveram suas vidas destravadas.
              </p>
              <p className="text-white/80 text-[17px] leading-relaxed mb-8">
                Carol ouviu o que pulsava e seguiu seu propósito: acelerar e descomplicar o processo de cura emocional de outras pessoas, alcançando não só realização, mas também os seguintes resultados:
              </p>
              <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-brand-gold/20">
                <div className="flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-2 border border-white/50 rounded-xl p-4">
                  <img src="/assets/LOGO FORBES.svg" alt="Forbes" className="h-6 w-auto" />
                  <span className="text-white/70 text-[13px] leading-snug">Colunista Forbes</span>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-2 border border-white/50 rounded-xl p-4">
                  <img src="/assets/LOGO HARVARD.svg" alt="Harvard" className="h-6 w-auto" />
                  <span className="text-white/70 text-[13px] leading-snug">Certificação em comportamento humano de Harvard</span>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-2 border border-white/50 rounded-xl p-4">
                  <img src="/assets/LOGO ACENDA.svg" alt="Acenda Sua Luz" className="h-10 w-auto" />
                  <span className="text-white/70 text-[13px] leading-snug">Autora do livro<br />"Acenda sua Luz"</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                nome: "Roberto Patrus",
                img: "/assets/FOTO PATRUS.webp",
                bio: "Filósofo, psicólogo, autor renomado e referência em comportamento humano — com mestrado em Administração e doutorado em Filosofia pela Complutense de Madrid. Como professor, Roberto combina profundidade conceitual com linguagem acessível, trazendo à tona o poder da filosofia para iluminar decisões, dilemas íntimos e desafios do cotidiano. Sua didática é marcada pela clareza, precisão e generosidade de quem entende que pensar bem é um ato de liberdade.",
              },
              {
                nome: "Juliana Chimeli",
                img: "/assets/FOTO JU.webp",
                bio: "Atua há mais de 15 anos no desenvolvimento humano, integrando ciência, escuta clínica e abordagens terapêuticas. É terapeuta com formação em Ciências Médicas e especializações em Neurociência, Desenvolvimento Infantil e Psicologia Positiva, além de estudos em Metafísica, Biopsicologia e Leitura Corporal. Coordena o Núcleo de Terapia Corporal e a Escola de Leitura Corporal.",
              },
              {
                nome: "Eduarda Maia",
                img: "/assets/FOTO DUDA.webp",
                bio: "Atua há 5 anos ajudando profissionais a se posicionarem com clareza, estratégia e autoridade. É professora nos programas de desenvolvimento pessoal e profissional da Carol Rache, onde já impactou milhares de alunas. E agora, vai caminhar ao lado da Carol na Formação Ilumina, te conduzindo na construção da sua clareza, da sua presença e da voz que você precisa assumir como profissional.",
              },
            ].map((m, i) => (
              <div
                key={i}
                className="bg-white/5 border border-brand-gold/30 rounded-2xl overflow-hidden text-left"
              >
                <img src={m.img} alt={m.nome} className="w-full h-[460px] object-cover object-top" />
                <div className="p-8">
                  <h3 className="font-serif font-light text-[24px] leading-[1.2] text-white mb-4">
                    {m.nome}
                  </h3>
                  <p className="text-white/80 text-[16px] leading-relaxed">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 10 - FAQ */}
      <section className="text-brand-dark py-20 md:py-28 bg-cover bg-center" style={{ backgroundImage: "url('/assets/BG BASE CLARA DESKTOP.webp')" }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-brand-dark">
              Perguntas <em className="italic text-gold-gradient">frequentes</em>
            </h2>
          </div>

          <div className="max-w-[800px] mx-auto space-y-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-brand-gold/20 overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4"
                >
                  <span className="font-sans font-bold text-[18px] md:text-[20px] text-brand-dark">
                    {f.q}
                  </span>
                  <span className="text-gold-gradient text-2xl leading-none flex-shrink-0">
                    {open === i ? "−" : "+"}
                  </span>
                </button>
                {open === i && (
                  <div className="px-6 pb-6">
                    <p className="text-[#32373C] text-[17px] leading-relaxed">{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 11 - CTA Final */}
      <section className="py-20 md:py-28 bg-cover bg-center bg-brand-dark" style={{ backgroundImage: "url('/assets/BG BASE DESKTOP.webp')" }}>
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <Eyebrow>AINDA TEM DÚVIDAS?</Eyebrow>
          <h2 className="font-serif font-light text-[28px] md:text-[40px] leading-[1.15] text-white mb-8">
            Ainda tem dúvidas sobre a{" "}
            <em className="italic text-gold-gradient">Formação Ilumina?</em>
          </h2>
          <p className="text-white/80 text-[18px] leading-relaxed mb-10">
            Fale com o nosso time tocando no botão abaixo:
          </p>
          <a
            href={WHATSAPP_URL}
            className="inline-flex items-center justify-center gap-3 w-[400px] max-w-full bg-gradient-to-r from-[#3B813E] to-[#34C33A] text-white font-bold uppercase tracking-wide text-sm md:text-base px-8 py-4 rounded-lg hover:shadow-[0_0_30px_rgba(52,195,58,0.4)] hover:scale-[1.02] transition-all duration-300 text-center"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 flex-shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.898 9.83 9.83 0 0 1 2.892 6.994c-.003 5.45-4.437 9.884-9.886 9.884m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z" />
            </svg>
            FALAR COM O TIME NO WHATSAPP
          </a>
        </div>
      </section>

      <footer className="bg-brand-dark border-t border-white/10 py-8 text-center">
        <p className="text-white/60 text-[13px]">
          © {new Date().getFullYear()} Carol Rache · Formação Ilumina
        </p>
      </footer>
    </div>
  );
}

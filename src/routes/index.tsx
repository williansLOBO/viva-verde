import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { initAnimatedCounters } from "@/lib/animated-counters";
import {
  Leaf, Menu, X, ArrowRight, Droplets, Flame, Trash2, Factory, Recycle, Bike, Lightbulb,
  ShoppingBasket, TreePine, Sprout, CheckCircle2, Mail, Camera, PlayCircle, Users, ChevronDown, Globe2,
} from "lucide-react";
import hero from "../assets/hero-misty.jpg";
import smoke from "../assets/smoke.jpg";
import water from "../assets/water.jpg";
import plastic from "../assets/plastic.jpg";
import aerial from "../assets/aerial.jpg";
import planting from "../assets/planting.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoViva – O futuro começa com a preservação" },
      { name: "description", content: "Entenda os problemas ambientais, aprenda práticas sustentáveis e assuma seu compromisso com o planeta." },
      { property: "og:title", content: "EcoViva – O futuro começa com a preservação" },
      { property: "og:description", content: "Conscientização ambiental e atitudes sustentáveis para um planeta mais saudável." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#problemas", label: "Problemas" },
  { href: "#praticas", label: "Práticas" },
  { href: "#pegada", label: "Sua pegada" },
  { href: "#faq", label: "Dúvidas" },
];

const problems = [
  { icon: TreePine, img: hero, alt: "Floresta densa coberta por neblina", title: "Desmatamento", text: "Milhões de hectares de florestas são perdidos todos os anos, ameaçando a biodiversidade." },
  { icon: Factory, img: smoke, alt: "Chaminés industriais soltando fumaça", title: "Poluição do ar", text: "Emissões industriais e veiculares afetam a saúde de bilhões de pessoas." },
  { icon: Droplets, img: water, alt: "Superfície escura do mar", title: "Crise hídrica", text: "A água potável é finita e cada vez mais escassa em diversas regiões." },
  { icon: Trash2, img: plastic, alt: "Plástico flutuando no fundo do oceano", title: "Lixo plástico", text: "Cerca de 11 milhões de toneladas de plástico chegam aos oceanos por ano." },
  { icon: Flame, img: aerial, alt: "Vista aérea de floresta de pinheiros", title: "Aquecimento global", text: "O aumento da temperatura intensifica secas, enchentes e queimadas." },
];

const practices = [
  { icon: Recycle, title: "Separe e recicle", text: "Divida o lixo em orgânico e reciclável. Lave embalagens antes do descarte." },
  { icon: Droplets, title: "Economize água", text: "Banhos de até 5 minutos e torneira fechada ao escovar os dentes fazem diferença." },
  { icon: Lightbulb, title: "Energia consciente", text: "Use lâmpadas LED, desligue aparelhos da tomada e aproveite a luz natural." },
  { icon: Bike, title: "Mobilidade verde", text: "Prefira caminhar, pedalar ou usar transporte público em trajetos curtos." },
  { icon: ShoppingBasket, title: "Consumo responsável", text: "Leve sua sacola, evite descartáveis e prefira produtos locais." },
  { icon: TreePine, title: "Plante e cuide", text: "Árvores filtram o ar, regulam a temperatura e abrigam a fauna local." },
];

const faqs = [
  { q: "Pequenas atitudes realmente fazem diferença?", a: "Sim. Somadas, as escolhas de milhões de pessoas reduzem resíduos, emissões e consumo de recursos de forma significativa." },
  { q: "Por onde começar a viver de forma mais sustentável?", a: "Comece pelo que é mais simples: reduzir descartáveis, economizar água e energia e separar o lixo. Depois, avance aos poucos." },
  { q: "Como envolver minha escola ou comunidade?", a: "Organize mutirões de limpeza, hortas comunitárias e rodas de conversa. Assine nosso compromisso e compartilhe com seu grupo." },
];

const habits = [
  { id: "carro", label: "Uso carro todos os dias", points: 3 },
  { id: "carne", label: "Como carne vermelha quase todo dia", points: 2 },
  { id: "plastico", label: "Uso muitos descartáveis", points: 2 },
  { id: "banho", label: "Tomo banhos de mais de 10 min", points: 1 },
  { id: "luz", label: "Deixo aparelhos ligados sem uso", points: 1 },
];

function Index() {
  const statisticsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = statisticsRef.current;
    return section ? initAnimatedCounters(section) : undefined;
  }, []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener("keydown", onKey); mq.addEventListener("change", onMq);
    return () => { window.removeEventListener("keydown", onKey); mq.removeEventListener("change", onMq); };
  }, [open]);
  const [faq, setFaq] = useState<number | null>(0);
  const [checked, setChecked] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [pegadaVisivel, setPegadaVisivel] = useState(false);
  const pegadaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = pegadaRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setPegadaVisivel(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const score = habits.filter((h) => checked.includes(h.id)).reduce((s, h) => s + h.points, 0);
  const level = score <= 2 ? { t: "Pegada leve", d: "Ótimo! Você já tem hábitos sustentáveis. Continue inspirando outras pessoas." }
    : score <= 5 ? { t: "Pegada moderada", d: "Bom caminho! Escolha um hábito para mudar esta semana." }
    : { t: "Pegada alta", d: "Há muito espaço para melhorar. Confira nossas práticas e comece hoje." };

  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setSent(true); };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Pular para o conteúdo</a>

      <header className={`fixed inset-x-0 top-0 z-40 border-b border-deep-foreground/10 bg-deep/75 text-deep-foreground backdrop-blur-[15px] transition-all duration-500 ease-out ${scrolled ? "bg-deep/80 shadow-[0_8px_32px_-8px_rgb(0_0_0/0.45)]" : "shadow-[0_4px_20px_-10px_rgb(0_0_0/0.3)]"}`}>
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-22">
          <a href="#inicio" className="flex shrink-0 items-center gap-3" aria-label="EcoViva – início">
            <span className="grid size-11 place-items-center rounded-2xl bg-linear-to-br from-primary to-primary-glow text-primary-foreground shadow-soft lg:size-12"><Leaf className="size-6 lg:size-7" aria-hidden /></span>
            <span className="font-display text-2xl leading-none font-bold tracking-tight text-deep-foreground lg:text-3xl">Eco<span className="text-accent">Viva</span></span>
          </a>
          <nav aria-label="Principal" className="hidden flex-1 items-center justify-end gap-2 lg:flex xl:gap-4">
            <ul className="flex flex-1 items-center justify-evenly">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="relative px-3 py-2 text-[1.0625rem] font-medium tracking-wide text-deep-foreground/85 transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform hover:text-accent hover:after:scale-x-100 xl:text-lg">{n.label}</a></li>
              ))}
            </ul>
            <a href="#compromisso" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:bg-primary/90">Faça parte <ArrowRight className="size-4" aria-hidden /></a>
          </nav>
          <button className="grid size-11 shrink-0 place-items-center rounded-xl border border-deep-foreground/20 bg-deep-foreground/10 text-deep-foreground lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-movel" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav id="menu-movel" aria-label="Menu móvel" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-deep-foreground/10 px-5 pt-2 pb-6 sm:px-8 lg:hidden">
            <ul className="divide-y divide-deep-foreground/10">
              {nav.map((n) => <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium tracking-wide hover:text-accent">{n.label}</a></li>)}
            </ul>
            <a href="#compromisso" onClick={() => setOpen(false)} className="mt-4 flex h-13 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground">Faça parte <ArrowRight className="size-5" aria-hidden /></a>
          </nav>
        )}
      </header>

      <main id="conteudo">
        <section id="inicio" className="relative flex min-h-[calc(100svh-9rem)] items-center overflow-hidden">
          <img src={hero} alt="Vista aérea de floresta tropical com rio ao pôr do sol" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          <div className="bg-hero-overlay absolute inset-0" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-12 text-deep-foreground sm:px-8 lg:pt-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-deep-foreground/30 bg-deep-foreground/10 px-4 py-1.5 text-sm backdrop-blur-sm"><Globe2 className="size-4" aria-hidden /> Movimento pela preservação</span>
            <h1 className="mt-6 max-w-5xl font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">O futuro começa com a <span className="text-accent">preservação</span>.</h1>
            <p className="mt-7 max-w-4xl text-xl leading-relaxed text-deep-foreground/90 sm:text-2xl lg:text-[1.75rem]">Entenda os desafios do nosso planeta, aprenda práticas sustentáveis e transforme pequenas atitudes em grandes mudanças.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#compromisso" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-soft transition hover:-translate-y-0.5">Assumir meu compromisso <ArrowRight className="size-5" aria-hidden /></a>
              <a href="#problemas" className="inline-flex items-center justify-center rounded-full border border-deep-foreground/40 px-7 py-4 font-semibold transition hover:bg-deep-foreground/10">Conhecer os desafios</a>
            </div>
          </div>
        </section>

        <section ref={statisticsRef} aria-label="Números" className="bg-deep text-deep-foreground" data-animated-counters>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
            {[
              { value: 10, suffix: "mi", decimals: 0, description: "hectares de floresta perdidos por ano" },
              { value: 11, suffix: "mi t", decimals: 0, description: "de plástico nos oceanos anualmente" },
              { value: 2, suffix: "bi", decimals: 0, description: "pessoas sem água potável segura" },
              { value: 1.1, suffix: "°C", decimals: 1, description: "de aquecimento global desde 1850" },
            ].map(({ value, suffix, decimals, description }) => (
              <div key={suffix}>
                <p className="statistics-number font-display text-3xl font-bold text-accent sm:text-4xl">
                  <span className="sr-only">{value.toLocaleString("pt-BR")} {suffix}</span>
                  <span aria-hidden="true"><span data-counter-value={value} data-counter-decimals={decimals}>{value.toLocaleString("pt-BR", { minimumFractionDigits: decimals })}</span> {suffix}</span>
                </p>
                <p className="mt-1 text-sm text-deep-foreground/75">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <div aria-hidden className="h-20 bg-linear-to-b from-deep via-deep/40 to-background sm:h-28" />

        <section id="sobre" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-5 pt-8 pb-24 md:grid-cols-2 lg:scroll-mt-28">
          <img src={planting} alt="Mãos plantando uma muda de árvore" width={1024} height={1024} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Sobre o EcoViva</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">Conscientizar para transformar</h2>
            <p className="mt-5 text-lg text-muted-foreground">O EcoViva nasceu para aproximar as pessoas da causa ambiental. Reunimos informação confiável, dicas práticas e caminhos para que cada um faça sua parte.</p>
            <ul className="mt-6 space-y-3">
              {["Informação clara sobre os problemas ambientais", "Práticas sustentáveis para o dia a dia", "Incentivo à ação coletiva e comunitária"].map((i) => (
                <li key={i} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{i}</li>
              ))}
            </ul>
          </div>
        </section>

        <div aria-hidden className="h-20 bg-linear-to-b from-background to-deep sm:h-28" />
        <section id="problemas" className="bg-deep py-24 text-deep-foreground">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-widest text-accent uppercase">Problemas ambientais</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">Os desafios que enfrentamos</h2>
              <p className="mt-4 text-lg text-deep-foreground/75">Entender o problema é o primeiro passo para resolvê-lo.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
              {problems.map(({ icon: I, img, alt, title, text }, i) => (
                <article key={title} className={`group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl p-6 shadow-soft ${i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-[30rem]" : ""}`}>
                  <img src={img} alt={alt} width={1024} height={1024} loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/55 to-deep/5" />
                  <I className="size-8 text-accent" aria-hidden />
                  <h3 className="mt-3 font-display text-2xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-deep-foreground/85">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div aria-hidden className="h-20 bg-linear-to-b from-deep to-background sm:h-28" />
        <section id="praticas" className="mx-auto max-w-6xl px-5 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Práticas sustentáveis</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">Atitudes simples, impacto real</h2>
            <p className="mt-4 text-lg text-muted-foreground">Seis hábitos que você pode começar hoje mesmo.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map(({ icon: I, title, text }, i) => (
              <article key={title} className="group rounded-2xl border border-border bg-card p-7 transition hover:border-primary/40 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground"><I className="size-6" aria-hidden /></span>
                  <span className="font-display text-3xl font-bold text-border">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <div aria-hidden className="h-20 bg-linear-to-b from-background to-deep sm:h-28" />
        <section id="pegada" ref={pegadaRef} className="bg-deep pt-24 pb-32 text-deep-foreground lg:pb-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-widest text-accent uppercase">Teste rápido</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">Qual é a sua pegada ambiental?</h2>
              <p className="mt-4 text-lg text-deep-foreground/80">Marque os hábitos que fazem parte da sua rotina e descubra seu impacto.</p>
              <fieldset className="mt-8 space-y-3">
                <legend className="sr-only">Seus hábitos</legend>
                {habits.map((h) => (
                  <label key={h.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-deep-foreground/20 p-4 transition hover:bg-deep-foreground/5 has-checked:border-accent has-checked:bg-deep-foreground/10">
                    <input type="checkbox" className="size-5 accent-(--accent)" checked={checked.includes(h.id)} onChange={(e) => setChecked(e.target.checked ? [...checked, h.id] : checked.filter((c) => c !== h.id))} />
                    {h.label}
                  </label>
                ))}
              </fieldset>
            </div>
            <div className="flex flex-col justify-center rounded-3xl bg-deep-foreground/10 p-8 md:p-10" aria-live="polite">
              <Sprout className="size-12 text-accent" aria-hidden />
              <p className="mt-6 text-sm text-deep-foreground/70">Seu resultado</p>
              <p className="font-display text-4xl font-bold">{level.t}</p>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-deep-foreground/15">
                <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(score / 9) * 100}%` }} />
              </div>
              <p className="mt-5 text-deep-foreground/85">{level.d}</p>
              <a href="#praticas" className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:underline">Ver práticas sustentáveis <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          </div>
        </section>

        <div aria-hidden className="h-20 bg-linear-to-b from-deep to-background sm:h-28" />
        <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl md:text-5xl">Dúvidas frequentes</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-border bg-card">
                <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                  {f.q}<ChevronDown className={`size-5 shrink-0 text-primary transition-transform ${faq === i ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {faq === i && <p className="px-5 pb-5 text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="compromisso" className="px-5 pb-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-linear-to-br from-primary to-primary-glow p-8 text-primary-foreground shadow-soft md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">Assuma seu compromisso com o planeta</h2>
                <p className="mt-4 text-lg text-primary-foreground/85">Receba dicas mensais, desafios sustentáveis e novidades do movimento EcoViva.</p>
              </div>
              {sent ? (
                <div className="rounded-2xl bg-background p-8 text-center text-foreground" role="status">
                  <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden />
                  <p className="mt-4 font-display text-2xl font-bold">Obrigado por fazer parte!</p>
                  <p className="mt-2 text-muted-foreground">Seu compromisso foi registrado. Juntos, preservamos o futuro.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-3 rounded-2xl bg-background p-6 text-foreground">
                  <label htmlFor="nome" className="text-sm font-medium">Nome</label>
                  <input id="nome" required className="w-full rounded-xl border border-input px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring/40" placeholder="Seu nome" />
                  <label htmlFor="email" className="block text-sm font-medium">E-mail</label>
                  <input id="email" type="email" required className="w-full rounded-xl border border-input px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring/40" placeholder="voce@email.com" />
                  <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90">Quero fazer parte <ArrowRight className="size-5" aria-hidden /></button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <div aria-hidden className="h-20 bg-linear-to-b from-background to-deep sm:h-28" />
      <footer className="bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="flex items-center gap-2 font-display text-2xl font-bold"><Leaf className="size-6 text-accent" aria-hidden /> EcoViva</p>
            <p className="mt-3 max-w-sm text-deep-foreground/75">O futuro começa com a preservação. Informação e ação por um planeta mais saudável.</p>
          </div>
          <div>
            <p className="font-semibold">Navegação</p>
            <ul className="mt-3 space-y-2 text-deep-foreground/75">{nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-accent">{n.label}</a></li>)}</ul>
          </div>
          <div>
            <p className="font-semibold">Contato</p>
            <a href="mailto:willianslimadematos9@gmail.com" className="mt-3 flex items-center gap-2 text-deep-foreground/75 hover:text-accent"><Mail className="size-4" aria-hidden /> willianslimadematos9@gmail.com</a>
            <div className="mt-4 flex gap-3">
              {[[Camera, "Instagram", "https://instagram.com"], [PlayCircle, "YouTube", "https://youtube.com"], [Users, "LinkedIn", "https://linkedin.com"]].map(([I, l, u]) => {
                const Icon = I as typeof Leaf;
                return <a key={l as string} href={u as string} target="_blank" rel="noreferrer" aria-label={l as string} className="grid size-10 place-items-center rounded-full bg-deep-foreground/10 hover:bg-accent hover:text-accent-foreground"><Icon className="size-5" /></a>;
              })}
            </div>
          </div>
        </div>
        <p className="border-t border-deep-foreground/10 py-6 text-center text-sm text-deep-foreground/60">© 2026 EcoViva. Todos os direitos reservados.</p>
      </footer>

      <div data-pegada-bar aria-hidden className={`fixed inset-x-0 bottom-0 z-30 border-t border-deep-foreground/15 bg-deep/95 px-5 pt-3 pb-4 backdrop-blur-md transition-transform duration-300 ease-out lg:hidden ${pegadaVisivel ? "translate-y-0" : "translate-y-full"}`}>
        <div className="flex items-center gap-3">
          <Sprout className="size-5 shrink-0 text-accent" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-none font-bold text-deep-foreground">{level.t}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-deep-foreground/15">
              <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(score / 9) * 100}%` }} />
            </div>
          </div>
          <span className="shrink-0 text-xs font-medium text-deep-foreground/60">{score} de 9</span>
        </div>
      </div>
    </div>
  );
}

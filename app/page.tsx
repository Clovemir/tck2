/* TODO LIST para o Desenvolvedor (Você):
1. Substituir Placeholders de Imagens:
   - Adicionar o logo oficial do Heitor TCK.
   - Adicionar a foto de perfil/banner do TCK na seção Hero.
   - Adicionar os logos da Cloud9 e de outros patrocinadores na seção Parcerias.
2. Atualizar Conteúdo Dinâmico:
   - Inserir os links reais (URLs) da Twitch, YouTube, X, Instagram e TikTok.
   - Preencher a Tabela de Agenda com os dias e horários reais de live.
   - Adicionar os links de incorporação (embed) dos vídeos e clipes mais recentes.
3. Integração de Status:
   - Implementar a lógica real (com API da Twitch) para alternar o status 'AO VIVO'/'OFFLINE' e a animação.
4. Revisão de Cores:
   - Ajustar o código HEX da cor `c9-accent` no `tailwind.config.js` para bater 100% com o branding oficial da Cloud9.
*/

"use client";

import {
  Activity,
  CalendarDays,
  Clapperboard,
  Instagram,
  Mic2,
  Play,
  Shield,
  Twitch,
  Twitter,
  Video,
  Youtube
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LiveStatus } from "@/components/LiveStatus";
import { SocialIcon } from "@/components/SocialIcon";
import { MobileMenu } from "@/components/MobileMenu";

const schedule: ScheduleItem[] = [
  { dia: "Segunda", hora: "19:00 - 23:00", foco: "Ranked Grind" },
  { dia: "Quarta", hora: "19:30 - 23:30", foco: "Scrims / Aim Drills" },
  { dia: "Sexta", hora: "20:00 - 00:00", foco: "Watch Party / VOD Review" },
  { dia: "Domingo", hora: "18:00 - 22:00", foco: "Customs com viewers" }
];

const partners: Partner[] = [
  {
    nome: "Bonoxs",
    logo: "/bonoxs.jpg",
    texto: "Use o cupom TCK para 5% OFF na primeira compra",
    link: "https://bonoxs.com/br"
  },
  {
    nome: "Growth",
    logo: "/growthlogo.png",
    texto: "Use o cupom TCK na Growth",
    link: "https://www.gsuplementos.com.br/?gad_source=1&gad_campaignid=21061231397&gclid=Cj0KCQiAi9rJBhCYARIsALyPDttpUMk-5ZWVeW47n2HR2GZOLv-OunG50nX-0SmzjNPwLbNflzYzQ3caAm2VEALw_wcB"
  },
  { nome: "Patrocinador 3", destaque: false }
];

type ScheduleItem = {
  dia: string;
  hora: string;
  foco: string;
};

type Partner = {
  nome: string;
  logo?: string;
  texto?: string;
  link?: string;
  destaque?: boolean;
};

export default function Page() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "lives", "conteudo", "parcerias", "contato"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Lives", href: "#lives", id: "lives" },
    { label: "Conteúdo", href: "#conteudo", id: "conteudo" },
    { label: "C9/Parcerias", href: "#parcerias", id: "parcerias" },
    { label: "Contato", href: "#contato", id: "contato" }
  ];

  return (
    <main className="min-h-screen text-gray-50">
      <a href="#home" className="skip-to-content">
        Pular para o conteúdo principal
      </a>
      <header className="sticky top-0 z-30 border-b border-gray-800 bg-gray-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#home" className="flex items-center gap-3" aria-label="Ir para o início">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-transparent">
              <Image
                src="/cloud9.png"
                alt="Cloud9 Logo"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
                priority
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Cloud9</p>
              <p className="text-lg font-semibold">Heitor TCK</p>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-gray-300" aria-label="Navegação principal">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-c9-accent ${
                  activeSection === item.id ? "text-c9-accent" : ""
                }`}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <MobileMenu />
        </div>
      </header>

      <section id="home" className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="glass-panel relative overflow-hidden rounded-xl p-8 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-c9-accent/10 via-transparent to-transparent" />
            <div className="relative flex flex-col gap-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-c9-accent/30 bg-c9-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-c9-accent">
                Cloud9 Streamer
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Valorant</p>
                <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">HEITOR TCK</h1>
              </div>
              <p className="text-lg text-gray-300">
                Gameplay competitivo, VOD review e conteúdo exclusivo direto das streams.
                Bem-vindo ao hub oficial do TCK na Cloud9.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="#lives"
                  className="inline-flex items-center gap-2 rounded-md bg-c9-accent px-5 py-3 text-gray-900 shadow-glow transition hover:brightness-110"
                >
                  <Play className="h-5 w-5" />
                  Assistir Live
                </Link>
                <Link
                  href="#conteudo"
                  className="inline-flex items-center gap-2 rounded-md border border-gray-800 px-5 py-3 text-gray-100 transition hover:border-c9-accent"
                >
                  <Clapperboard className="h-5 w-5" />
                  Conteúdo Recente
                </Link>
              </div>
            </div>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-xl p-8 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-c9-accent/15 via-transparent to-gray-900/40" />
            <div className="relative h-full overflow-hidden rounded-lg border border-c9-accent/30 bg-gray-900/60">
              <video
                src="/tck-chamber.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
                aria-label="Vídeo de apresentação do Heitor TCK"
                preload="metadata"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-start bg-gradient-to-br from-gray-900/90 via-gray-900/60 to-transparent pl-4 pt-4 sm:pl-6 sm:pt-6">
                <h2 className="text-2xl font-bold text-c9-accent drop-shadow-lg mb-3 max-w-[70%]">
                  Heitor 'Tck' Tomazela
                </h2>
                <ul className="text-sm text-gray-300 drop-shadow-lg leading-relaxed max-w-[70%] list-disc list-inside marker:text-gray-200 space-y-1">
                  <li>Radiante todos os atos</li>
                  <li>Streamer profissional pela Cloud9</li>
                  <li>Maior bíceps do radiante</li>
                </ul>
                <p className="text-sm font-semibold text-c9-accent drop-shadow-lg mt-3 max-w-[70%] text-center">
                  U SUJU
                </p>
              </div>
            </div>
          </div>
        </div>

        <section id="lives" className="flex flex-col gap-6" aria-label="Status da live">
          <div className="flex items-center gap-3">
            <Mic2 className="h-5 w-5 text-c9-accent" aria-hidden="true" />
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Live Status</p>
          </div>
          <LiveStatus />
        </section>

        <section id="conteudo" className="flex flex-col gap-6" aria-label="Conteúdo recente">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clapperboard className="h-5 w-5 text-c9-accent" aria-hidden="true" />
              <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
                Conteúdo Recente
              </p>
            </div>
            <Link 
              href="https://www.youtube.com/@TcK10" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-c9-accent hover:underline"
              aria-label="Ver mais conteúdo no YouTube"
            >
              Ver mais
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="glass-panel rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <Youtube className="h-5 w-5 text-c9-accent" />
                <h3 className="text-lg font-semibold">Último Vídeo no YouTube</h3>
              </div>
              <div className="mt-4 flex h-44 items-center justify-center rounded-lg border border-dashed border-gray-800 bg-gray-900/70">
                <Play className="h-10 w-10 text-gray-500" />
              </div>
              <p className="mt-3 text-sm text-gray-400">
                Placeholder para embed do vídeo mais recente.
              </p>
            </article>
            <article className="glass-panel rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <Twitch className="h-5 w-5 text-c9-accent" />
                <h3 className="text-lg font-semibold">Melhor Clipe da Twitch</h3>
              </div>
              <div className="mt-4 flex h-44 items-center justify-center rounded-lg border border-dashed border-gray-800 bg-gray-900/70">
                <Activity className="h-10 w-10 text-gray-500" />
              </div>
              <p className="mt-3 text-sm text-gray-400">
                Placeholder para embed do clipe em destaque.
              </p>
            </article>
          </div>
        </section>

        <section id="parcerias" className="flex flex-col gap-6" aria-label="Cloud9 e parcerias">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-c9-accent" aria-hidden="true" />
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Cloud9 & Parcerias
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="glass-panel relative overflow-hidden rounded-xl p-6 shadow-xl">
              <div
                className="relative flex h-full flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-c9-accent/40 bg-gray-900/70 p-6 text-center"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(11,18,32,0.85), rgba(11,18,32,0.9)), url('https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/3ac87623681301.563270151fb4d.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-c9-accent/60 bg-transparent">
                  {/* Logo da Cloud9 */}
                  <Image
                    src="/cloud9.png"
                    alt="Logo Cloud9"
                    width={80}
                    height={80}
                    className="h-20 w-20 object-contain"
                    priority
                  />
                </div>
                <p className="text-xl font-semibold text-c9-accent drop-shadow">Cloud9</p>
                <p className="text-sm text-gray-200">
                  Tck10 Streamer oficial da Cloud9
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {partners.map((partner, index) => {
                const isGrowth = partner.nome === "Growth";
                const isBonoxs = partner.nome === "Bonoxs";

                if (partner.link) {
                  return (
                    <Link
                      key={partner.nome}
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-panel group flex h-full flex-col items-center justify-center rounded-xl p-4 text-center shadow-xl transition hover:border-c9-accent/50 hover:shadow-c9-accent/20"
                    >
                      {partner.logo && (
                        <div className="mb-3 flex h-20 w-full items-center justify-center bg-gray-900/30 rounded-lg p-2">
                          <Image
                            src={partner.logo}
                            alt={`Logo ${partner.nome}`}
                            width={120}
                            height={isGrowth ? 64 : 48}
                            className={`h-auto w-auto object-contain opacity-90 transition group-hover:opacity-100 ${isGrowth ? "max-h-16" : "max-h-12"} ${isBonoxs ? "mix-blend-screen" : ""}`}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <p className="mt-2 text-xs font-semibold text-gray-200 group-hover:text-c9-accent transition text-center leading-tight px-2">
                        {partner.texto}
                      </p>
                    </Link>
                  );
                }
                return (
                  <div
                    key={partner.nome}
                    className="glass-panel flex h-full flex-col items-center justify-center rounded-xl p-4 text-center shadow-xl"
                  >
                    <Shield className="h-8 w-8 text-gray-500" />
                    <p className="mt-3 text-sm font-semibold text-gray-200">{partner.nome}</p>
                    <p className="text-xs text-gray-500">Logo placeholder</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="agenda" className="flex flex-col gap-4" aria-label="Agenda semanal de lives">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-c9-accent" aria-hidden="true" />
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Agenda Semanal</p>
          </div>
          <div className="glass-panel overflow-hidden rounded-xl shadow-xl">
            <div className="hidden grid-cols-3 bg-gray-900/60 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-400 sm:grid" role="rowheader">
              <span>Dia</span>
              <span>Horário</span>
              <span>Foco</span>
            </div>
            <div className="divide-y divide-gray-800" role="list">
              {schedule.map((item) => (
                <div
                  key={item.dia}
                  className="grid grid-cols-1 gap-3 px-6 py-4 sm:grid-cols-3 sm:items-center"
                  role="listitem"
                >
                  <div className="flex items-center gap-2 text-gray-100">
                    <CalendarDays className="h-4 w-4 text-c9-accent sm:hidden" aria-hidden="true" />
                    <span className="font-semibold">{item.dia}</span>
                  </div>
                  <div className="text-gray-300" aria-label={`Horário: ${item.hora}`}>{item.hora}</div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <StarIcon />
                    <span aria-label={`Foco: ${item.foco}`}>{item.foco}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <footer
        id="contato"
        className="border-t border-gray-800 bg-gray-950/80 py-10 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-transparent">
                <Image
                  src="/cloud9.png"
                  alt="Cloud9 Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Cloud9</p>
                <p className="text-lg font-semibold text-gray-100">Heitor TCK</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <SocialIcon icon={Twitch} label="Twitch" href="https://www.twitch.tv/tck10" />
              <SocialIcon icon={Youtube} label="YouTube" href="https://www.youtube.com/@TcK10" />
              <SocialIcon icon={Twitter} label="X" href="https://x.com/tck10_?s=20" />
              <SocialIcon icon={Instagram} label="Instagram" href="https://www.instagram.com/tck10_/" />
              <TikTokIcon href="https://www.tiktok.com/@tck10_?is_from_webapp=1&sender_device=pc" />
            </div>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Heitor TCK • Cloud9. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}

function StarIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4 text-c9-accent"
      fill="currentColor"
    >
      <path d="M12 3.5 9.6 9H4l4.4 3.1L6.8 17.5 12 14.4l5.2 3.1-1.6-5.4L20 9h-5.6z" />
    </svg>
  );
}

function TikTokIcon({ href }: { href: string }) {
  return (
    <Link
      href={href}
      aria-label="TikTok"
      className="group inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-800 bg-gray-900/70 transition hover:border-c9-accent hover:text-c9-accent"
    >
      <svg
        className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    </Link>
  );
}


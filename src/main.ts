import emailjs from "@emailjs/browser";
import { projetos, type Categoria } from "./projects";

const PUBLIC_KEY = "-arjr-fJHliQLbOrj";
const SERVICE_ID = "service_hawon8a";
const TEMPLATE_ID = "template_r5wdceq";
const COR_PRIMARIA = "#D8C7A0";

emailjs.init({ publicKey: PUBLIC_KEY });

const form = document.querySelector<HTMLFormElement>(".contatoForm");
const botao = document.querySelector<HTMLButtonElement>(".contatoFormBotao");
const textoPadrao = "ENVIAR MENSAGEM <i class=\"fa-regular fa-paper-plane\"></i>";

function resetarBotao(): void {
  if (!botao) return;
  botao.innerHTML = textoPadrao;
  botao.style.borderColor = COR_PRIMARIA;
  botao.disabled = false;
}

form?.addEventListener("submit", async (e: SubmitEvent) => {
  e.preventDefault();
  if (!botao) return;

  const dados = {
    nome: form.querySelector<HTMLInputElement>("input[type=\"text\"]")?.value ?? "",
    email: form.querySelector<HTMLInputElement>("input[type=\"email\"]")?.value ?? "",
    mensagem: form.querySelector<HTMLTextAreaElement>("textarea")?.value ?? "",
  };

  botao.textContent = "ENVIANDO...";
  botao.disabled = true;

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, dados);
    botao.innerHTML = "MENSAGEM ENVIADA <i class=\"fa-solid fa-check\"></i>";
    botao.style.borderColor = "#22c55e";
    form.reset();
  } catch (erro) {
    console.error("Erro:", erro);
    botao.innerHTML = "ERRO AO ENVIAR <i class=\"fa-solid fa-xmark\"></i>";
    botao.style.borderColor = "#ef4444";
  }
  setTimeout(resetarBotao, 3000);
});

// HERO: spotlight, texto rotativo e faixa de tecnologias
const hero = document.querySelector<HTMLElement>(".hero");
hero?.addEventListener("mousemove", (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
  hero.style.setProperty("--my", `${e.clientY - r.top}px`);
});

const palavras = ["sites", "e-commerces", "sistemas web", "dashboards de dados"];
const rotator = document.getElementById("rotator");
let i = 0, n = 0, apagando = false;
function digitar(): void {
  if (!rotator) return;
  const w = palavras[i];
  n += apagando ? -1 : 1;
  rotator.textContent = w.slice(0, n);
  let t = apagando ? 40 : 90;
  if (!apagando && n === w.length) { apagando = true; t = 1600; }
  else if (apagando && n === 0) { apagando = false; i = (i + 1) % palavras.length; t = 300; }
  setTimeout(digitar, t);
}
digitar();

const tech = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Tailwind", "Python", "SQL", "Figma", "Docker"];
const marquee = document.getElementById("marquee");
if (marquee) marquee.innerHTML = [...tech, ...tech].map((t) => `<span>${t}</span>`).join("");

// PROJETOS: filtros, cards e galeria
const base = import.meta.env.BASE_URL + "projetos/";
const grid = document.getElementById("projGrid");
const filtros = document.getElementById("filtros");
const lb = document.getElementById("lightbox") as HTMLDialogElement | null;
const lbImg = document.getElementById("lbImg") as HTMLImageElement | null;
const lbTitulo = document.getElementById("lbTitulo");
let galeria: string[] = [], pos = 0;

function mostrar(): void {
  if (lbImg) lbImg.src = base + galeria[pos];
  if (lbTitulo) lbTitulo.textContent = `${pos + 1} / ${galeria.length}`;
}
function abrir(imgs: string[]): void { galeria = imgs; pos = 0; mostrar(); lb?.showModal(); }
const mover = (d: number) => { pos = (pos + d + galeria.length) % galeria.length; mostrar(); };
document.getElementById("lbPrev")?.addEventListener("click", () => mover(-1));
document.getElementById("lbNext")?.addEventListener("click", () => mover(1));
document.getElementById("lbFechar")?.addEventListener("click", () => lb?.close());
lb?.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

if (grid) {
  grid.innerHTML = projetos.map((p, k) => `
    <article class="card revelar" data-cat="${p.categoria}">
      <div class="capa">${p.imagens[0] ? `<img src="${base}${p.imagens[0]}" alt="Captura de ${p.titulo}">` : p.titulo}</div>
      <div class="cardInfo">
        <span class="status">${p.status}</span>
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>
        <div class="tags">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
        <div class="acoes">
        ${p.site ? `<a href="${p.site}" target="_blank" rel="noopener">Ver site</a>` : ""}
        ${p.imagens.length ? `<button data-g="${k}">Ver capturas</button>` : ""}
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Código</a>` : ""}
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll<HTMLButtonElement>("button[data-g]").forEach((b) =>
    b.addEventListener("click", () => abrir(projetos[Number(b.dataset.g)].imagens)));
}

const cats: (Categoria | "Todos")[] = ["Todos", "Web", "Full Stack", "Dados"];
if (filtros) {
  filtros.innerHTML = cats.map((c, k) => `<button class="${k ? "" : "ativo"}">${c}</button>`).join("");
  filtros.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    filtros.querySelectorAll("button").forEach((x) => x.classList.remove("ativo"));
    b.classList.add("ativo");
    grid?.querySelectorAll<HTMLElement>(".card").forEach((c) =>
      c.classList.toggle("oculto", b.textContent !== "Todos" && c.dataset.cat !== b.textContent));
  }));
}

const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visivel")),
  { threshold: 0.12 },
);
document.querySelectorAll(".revelar").forEach((el) => observer.observe(el));


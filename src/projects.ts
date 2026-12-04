export type Categoria = "Web" | "Full Stack" | "Dados";

export interface Projeto {
  titulo: string;
  categoria: Categoria;
  status: string;
  descricao: string;
  stack: string[];
  imagens: string[];
  site?: string;
  repo?: string;
}

export const projetos: Projeto[] = [
  {
    titulo: "FSW Barber",
    categoria: "Full Stack",
    status: "ONLINE",
    descricao: "SaaS de agendamento para barbearias, com foco na experiência mobile. (Preferencialmente abrir no celular)",
    stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    imagens: ["fsw/homefsw.png", "fsw/menufsw.png", "fsw/barbershopfsw.png", "fsw/bookingfsw.png", "fsw/bookingsfsw.png", "fsw/categoriesfsw.png", "fsw/infofsw.png"],
    site: "https://fsw-barber-puce.vercel.app/",
  },
  {
    titulo: "FinFlow Pro",
    categoria: "Full Stack",
    status: "EM DESENVOLVIMENTO · PRIVADO",
    descricao: "Sistema de controle e planejamento financeiro pessoal: parcelamentos, ciclo de cartão e relatórios.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Typescript"],
    imagens: ["finflowpro/visaogeralffp.png", "finflowpro/transacoesffp.png", "finflowpro/criartransacaoffp.png", "finflowpro/loginffp.png"]
  },
  {
    titulo: "Projeto de Dados",
    categoria: "Dados",
    status: "CONCLUÍDO",
    descricao: "TODO: problema, dados usados e resultado em uma ou duas frases.",
    stack: ["Python", "Pandas"],
    imagens: ["analisedados/sessaointerativadados.png", "analisedados/tabeladeltadados.png", "analisedados/arquiteturaragdados.png", "analisedados/perguntaIAdados1.png", "analisedados/perguntaIAdados2.png"],
    site: "https://raw.githack.com/winnytavares/fase-4-RAG-ecommerce/main/demo/voc_agent_ui.html",
    repo: "https://github.com/winnytavares/fase-4-RAG-ecommerce",
  },
  {
    titulo: "A Iluminare",
    categoria: "Web",
    status: "ONLINE",
    descricao: "Customização de layout de e-commerce na Nuvemshop, com HTML, CSS e scripts para melhorar a experiência de compra.",
    stack: ["HTML", "CSS", "JavaScript", "Nuvemshop"],
    imagens: ["iluminare/homeIluminare.png", "iluminare/natalIluminare.png", "iluminare/produtosIluminare.png"], 
    site: "https://www.ailuminare.com.br/",
  },
];

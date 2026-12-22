/**
 * O que o dono vende. O Garimpo não é só para quem vende site: muda o que conta como
 * lead quente (a chance no mapa) e o que a IA fala na conversa.
 */

export type TipoOferta = "site" | "marketing" | "social" | "sistema" | "produto" | "servico" | "outro";

export type Oferta = {
  tipo: TipoOferta;
  /** O que você vende, nas suas palavras (vai para a IA). */
  descricao: string;
  /** Para quem (vai para a IA). */
  publico: string;
};

export const OFERTA_PADRAO: Oferta = {
  tipo: "sistema",
  descricao:
    "Sistema de compras para organizar solicitações, aprovações, cotações, fornecedores, histórico de preços e relatórios. A implantação é adaptada à operação de cada empresa e pode incluir suporte com agentes de IA configurados para ajudar a equipe a encontrar gastos, desvios e oportunidades de economia. Os resultados dependem dos dados e do uso do sistema, sem promessa de economia fixa.",
  publico:
    "Empresas de qualquer segmento que façam compras recorrentes e queiram mais visibilidade sobre custos, cotações, fornecedores e aprovações. Priorizar operações com compras, manutenção, estoque ou várias pessoas envolvidas, sem limitar a prospecção a um nicho.",
};

export const TIPOS_OFERTA: { id: TipoOferta; nome: string; exemplo: string; quente: string }[] = [
  { id: "site", nome: "Site e landing page", exemplo: "Site de 1 página com WhatsApp, entregue em 3 dias", quente: "não ter site (ou só Instagram) pesa mais" },
  { id: "marketing", nome: "Marketing digital e tráfego", exemplo: "Gestão de anúncios no Google e Instagram", quente: "bem avaliado e com muitas avaliações pesa mais" },
  { id: "social", nome: "Social media e conteúdo", exemplo: "Posts e vídeos curtos todo mês", quente: "ativo nas redes (ou só Instagram) e bem avaliado pesa mais" },
  { id: "sistema", nome: "Sistema de compras e automação", exemplo: "Sistema de compras com implantação personalizada, suporte e agentes de IA", quente: "complexidade operacional e compras recorrentes pesam mais" },
  { id: "produto", nome: "Produto (revenda, insumo, equipamento)", exemplo: "Embalagens, insumos, máquinas de cartão", quente: "movimento e contato direto pesam mais" },
  { id: "servico", nome: "Serviço (contabilidade, consultoria, manutenção…)", exemplo: "Contabilidade para pequenos negócios", quente: "contato direto e movimento pesam mais" },
  { id: "outro", nome: "Outra coisa", exemplo: "Descreva abaixo", quente: "contato direto e boas avaliações pesam mais" },
];

/** Quanto o site entra na chance: só quem vende site/presença liga para "não ter site". */
export function pesoDoSite(tipo: TipoOferta): "forte" | "medio" | "neutro" {
  if (tipo === "site") return "forte";
  if (tipo === "social" || tipo === "marketing") return "medio";
  return "neutro";
}

/** Texto que vai para a IA no topo das instruções. */
export function ofertaParaIa(o: Oferta): string {
  const tipo = TIPOS_OFERTA.find((t) => t.id === o.tipo)?.nome ?? "";
  return [`Ramo do que o dono vende: ${tipo}.`, o.descricao && `O que ele vende: ${o.descricao}`, o.publico && `Para quem: ${o.publico}`].filter(Boolean).join("\n");
}

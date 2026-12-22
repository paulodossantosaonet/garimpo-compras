import { getCountries, type CountryCode } from "libphonenumber-js";

export const CODIGOS_PAIS = getCountries();
export type CodigoPais = CountryCode;

export function nomePais(codigo: string, locale = "pt-BR") {
  if (!CODIGOS_PAIS.includes(codigo as CodigoPais)) return "";
  return new Intl.DisplayNames([locale], { type: "region" }).of(codigo) ?? codigo;
}

export type OpcaoPais = { codigo: CodigoPais; nome: string };

export const LISTA_PAISES: OpcaoPais[] = CODIGOS_PAIS.map((codigo) => ({ codigo, nome: nomePais(codigo) })).sort((a, b) => {
  if (a.codigo === "BR") return -1;
  if (b.codigo === "BR") return 1;
  return a.nome.localeCompare(b.nome, "pt-BR");
});

/** Recupera o país quando só ficou guardada a localidade legível da busca. */
export function codigoPaisNaLocalidade(localidade: string | null | undefined): CodigoPais | undefined {
  const partes = (localidade ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const ultimo = partes.at(-1)?.replace(/\s*\([A-Z]{2}\)$/, "").toLocaleLowerCase("pt-BR");
  if (!ultimo) return undefined;
  for (const codigo of CODIGOS_PAIS) {
    for (const idioma of ["pt-BR", "en", "es", "fr", "de", "it", "ar", "hi", "id", "tr"]) {
      if (nomePais(codigo, idioma).toLocaleLowerCase(idioma) === ultimo) return codigo;
    }
  }
  return undefined;
}

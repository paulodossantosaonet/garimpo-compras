"use client";

import { Copy, ExternalLink, Sparkles } from "lucide-react";
import { useState, useTransition } from "react";

import { gerarPrimeiroContato } from "@/acoes/conversas";

export function PrimeiroContato({ negocioId, telefone }: { negocioId: string; telefone: string | null }) {
  const [texto, setTexto] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [ocupado, iniciar] = useTransition();
  const numero = (telefone ?? "").replace(/\D/g, "");
  const link = numero && texto.trim() ? `https://wa.me/${numero}?text=${encodeURIComponent(texto.trim())}` : "";

  return (
    <div className="flex flex-col gap-4">
      <p className="rounded-xl bg-alerta-suave px-3.5 py-3 text-[13px] leading-relaxed text-alerta">
        O sistema prepara o texto, mas não envia. Revise o idioma, a empresa e o contato. Ao abrir o WhatsApp, confira se o número está disponível e se a conversa pertence ao lead.
      </p>
      <button
        type="button"
        className="btn btn-acao btn-lg w-full"
        disabled={ocupado}
        onClick={() =>
          iniciar(async () => {
            setErro(false);
            const r = await gerarPrimeiroContato(negocioId);
            setMensagem(r?.mensagem ?? "Não foi possível preparar o rascunho.");
            setErro(!r?.ok);
            if (r?.ok && typeof r.dados?.texto === "string") setTexto(r.dados.texto);
          })
        }
      >
        <Sparkles className={`h-4 w-4 ${ocupado ? "animate-pulse" : ""}`} />
        {ocupado ? "Preparando rascunho…" : texto ? "Gerar outra versão" : "Preparar mensagem"}
      </button>
      {mensagem && <p role={erro ? "alert" : "status"} className={`text-[13px] ${erro ? "text-erro" : "text-ok"}`}>{mensagem}</p>}
      {texto && (
        <>
          <label className="flex flex-col gap-2 text-[13px] font-semibold text-tinta-2">
            Mensagem para revisar
            <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={5} className="campo min-h-32 resize-y text-[15px] font-normal leading-relaxed" />
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              className="btn btn-linha btn-lg w-full"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(texto);
                  setCopiado(true);
                  window.setTimeout(() => setCopiado(false), 1800);
                } catch {
                  setMensagem("Não consegui copiar. Selecione o texto e copie manualmente.");
                  setErro(true);
                }
              }}
            >
              <Copy className="h-4 w-4" /> {copiado ? "Copiado" : "Copiar mensagem"}
            </button>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-acao btn-lg w-full">
                <ExternalLink className="h-4 w-4" /> Abrir WhatsApp · +{numero}
              </a>
            ) : (
              <span className="flex min-h-11 items-center justify-center rounded-xl border border-linha px-3 text-center text-[13px] text-tinta-3">Cadastre um telefone internacional válido para abrir o WhatsApp.</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

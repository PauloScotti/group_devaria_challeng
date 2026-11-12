const CONTEXT = 80;

// Recorta o trecho do texto em volta do termo buscado, para exibir no
// resultado com o termo em destaque. Devolve partes de texto puro: quem exibe
// é o React, nunca HTML montado com o conteúdo da notícia.
export function excerptWithHighlight(text = "", term = "") {
  const source = String(text ?? "");
  const keyword = String(term ?? "").trim();
  const index = keyword ? source.toLowerCase().indexOf(keyword.toLowerCase()) : -1;

  if (index < 0) {
    const short = source.length > CONTEXT * 2;
    return { before: short ? source.slice(0, CONTEXT * 2) + "..." : source, match: "", after: "" };
  }

  const start = Math.max(index - CONTEXT, 0);
  const end = Math.min(index + keyword.length + CONTEXT, source.length);
  return {
    before: (start > 0 ? "..." : "") + source.slice(start, index),
    match: source.slice(index, index + keyword.length),
    after: source.slice(index + keyword.length, end) + (end < source.length ? "..." : ""),
  };
}

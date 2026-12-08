// Datas exibidas em UTC: a data gravada é o dia da publicação.
export function formatDate(iso) {
  const date = new Date(iso);
  if (!iso || Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

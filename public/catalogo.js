export function precioTotal(valor) {
  const texto = String(valor ?? "").trim().replace(/^\$\s*/, "").replace(/\s*MXN$/i, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(texto)) return null;
  const importe = Number(texto.replaceAll(",", ""));
  return importe > 0 ? importe : null;
}

const normalizar = valor => String(valor ?? "").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function filtrarCatalogo(datos, params) {
  const palabras = normalizar(params.get("q")).split(/\s+/);
  const min = params.get("min");
  const max = params.get("max");
  return datos.filter(item => {
    const texto = normalizar([item.titulo, item.ubicacion, item.tipo].join(" "));
    if (!palabras.every(p => texto.includes(p))) return false;
    if (!min && !max) return true;
    const importe = precioTotal(item.precio);
    return importe !== null && (!min || importe >= Number(min)) && (!max || importe <= Number(max));
  });
}

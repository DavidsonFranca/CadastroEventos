const STORAGE_KEY = "cadastroEventos.eventos";

function getEventos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function salvarEventos(eventos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(eventos));
}

function adicionarEvento(evento) {
  const eventos = getEventos();
  evento.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  eventos.push(evento);
  salvarEventos(eventos);
  return evento;
}

function removerEvento(id) {
  const eventos = getEventos().filter((evento) => evento.id !== id);
  salvarEventos(eventos);
}

function formatarData(data, hora) {
  if (!data) return "";
  const [ano, mes, dia] = data.split("-");
  const dataFormatada = `${dia}/${mes}/${ano}`;
  return hora ? `${dataFormatada} às ${hora}` : dataFormatada;
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

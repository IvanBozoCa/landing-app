import { LOCAL, CARTA, pesos, initialState, cambiarCantidad, resumen, falta, mensaje, enviar } from './carta-state.mjs';

const screen = document.getElementById('screen');
const tasksEl = document.getElementById('tasks');
const progressEl = document.getElementById('progress');
let s = initialState();
let focusSel = null;

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const igIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';

function tareas() {
  const r = resumen(s);
  return [
    { t: 'Agrega dos o tres productos', d: 'Usa el botón + de cada producto.', ok: r.cantidad >= 2 },
    { t: 'Escribe tu nombre y elige la entrega', d: 'Si es a domicilio, agrega la dirección.', ok: !!s.nombre.trim() && (s.entrega === 'local' || !!s.direccion.trim()) },
    { t: 'Prueba pagar con transferencia', d: 'Los datos del local aparecen en pantalla.', ok: s.pago === 'transferencia' },
    { t: 'Toca «Pedir por WhatsApp»', d: 'Mira el mensaje que le llega al local.', ok: s.enviado },
  ];
}

function render() {
  const r = resumen(s);
  const motivo = falta(s);
  const cat = CARTA.find((c) => c.cat === s.cat);
  const ts = tareas();
  progressEl.textContent = `${ts.filter((x) => x.ok).length} DE ${ts.length} PROBADAS`;
  tasksEl.innerHTML = ts.map((x) => `<li class="${x.ok ? 'done' : ''}"><span class="check-tarea" aria-hidden="true">${x.ok ? "✓" : ""}</span><span><b>${x.t}</b><small>${x.d}</small></span></li>`).join('');

  screen.innerHTML = `
  <div class="browser">
    <div class="browser-bar"><span></span><span></span><span></span><div class="url">🔒 carta.eunomi.cl/cafe-marejada</div></div>
    <div class="carta">
      <div class="carta-top"><div><h2>${LOCAL.nombre}</h2><small>${LOCAL.lugar}</small></div>
        <a class="ig" href="#" aria-label="Instagram de ${LOCAL.nombre} (ejemplo)" data-ig>${igIcon}</a></div>
      <div class="cats" role="group" aria-label="Categorías">${CARTA.map((c) => `<button data-cat="${c.cat}" aria-pressed="${c.cat === s.cat}">${c.cat}</button>`).join('')}</div>
      <ul class="productos">${cat.items.map((it) => {
        const q = s.qty[it.id] || 0;
        return `<li class="producto"><img src="/demo/carta/img/${it.id}.svg" alt="Imagen referencial de ${it.name}" width="64" height="64">
          <div class="info"><b>${it.name}</b><small>${it.desc}</small><span class="precio">${pesos(it.price)}</span></div>
          <div class="cant">${q ? `<button class="menos" data-id="${it.id}" data-d="-1" aria-label="Quitar un ${it.name}">−</button><span aria-label="Cantidad">${q}</span>` : ''}
          <button class="mas" data-id="${it.id}" data-d="1" aria-label="Agregar un ${it.name}">+</button></div></li>`;
      }).join('')}</ul>
      <div class="checkout">
        <label>Tu nombre<input id="nombre" value="${esc(s.nombre)}" placeholder="Ej: Camila" autocomplete="off"></label>
        <span class="rotulo">Entrega</span>
        <div class="opciones"><button data-entrega="local" aria-pressed="${s.entrega === 'local'}">Retiro en el local</button><button data-entrega="domicilio" aria-pressed="${s.entrega === 'domicilio'}">Para llevar a domicilio</button></div>
        ${s.entrega === 'domicilio' ? `<label>Dirección de entrega<input id="direccion" value="${esc(s.direccion)}" placeholder="Calle, número y sector" autocomplete="off"></label>` : ''}
        <span class="rotulo">Pago</span>
        <div class="opciones"><button data-pago="efectivo" aria-pressed="${s.pago === 'efectivo'}">Efectivo</button><button data-pago="transferencia" aria-pressed="${s.pago === 'transferencia'}">Transferencia</button></div>
        ${s.pago === 'transferencia' ? `<div class="datos-transfer"><strong>Datos para transferir (ejemplo)</strong>${LOCAL.transferencia.map((l) => `<span>${l}</span>`).join('')}<small>Transfiere ${pesos(r.total)} y envía el comprobante por WhatsApp después de tu pedido.</small></div>` : ''}
        <button class="enviar" id="enviar" ${motivo ? 'disabled' : ''}>${motivo || `Pedir por WhatsApp · ${r.cantidad} productos · ${pesos(r.total)}`}</button>
      </div>
    </div>
  </div>
  ${s.enviado ? `<div class="whatsapp" role="status"><p class="eyebrow">ASÍ LE LLEGA AL LOCAL POR WHATSAPP</p><div class="burbuja">${esc(mensaje(s))}</div>${s.pago === 'transferencia' ? '<p>Luego el cliente adjunta la foto del comprobante.</p>' : ''}</div>` : ''}`;

  if (focusSel) {
    const el = screen.querySelector(focusSel);
    if (el) { el.focus(); if (el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); }
    focusSel = null;
  }
}

screen.addEventListener('click', (e) => {
  const b = e.target.closest('button, a[data-ig]');
  if (!b) return;
  if (b.dataset.ig !== undefined) { e.preventDefault(); return; }
  if (b.dataset.cat) s = { ...s, cat: b.dataset.cat };
  else if (b.dataset.id) { s = cambiarCantidad(s, b.dataset.id, Number(b.dataset.d)); focusSel = `.mas[data-id="${b.dataset.id}"]`; }
  else if (b.dataset.entrega) s = { ...s, entrega: b.dataset.entrega, enviado: false };
  else if (b.dataset.pago) s = { ...s, pago: b.dataset.pago, enviado: false };
  else if (b.id === 'enviar') s = enviar(s);
  else return;
  render();
});

screen.addEventListener('input', (e) => {
  if (e.target.id === 'nombre') s = { ...s, nombre: e.target.value, enviado: false };
  else if (e.target.id === 'direccion') s = { ...s, direccion: e.target.value, enviado: false };
  else return;
  focusSel = '#' + e.target.id;
  render();
});

document.getElementById('reset').addEventListener('click', () => { s = initialState(); render(); });
render();

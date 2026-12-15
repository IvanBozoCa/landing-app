// Estado puro de la demo "Carta en línea con pedido por WhatsApp".
// Todo es ficticio: el local, la carta y los datos de transferencia.

export const LOCAL = {
  nombre: 'Café Marejada',
  lugar: 'Pichilemu · abierto hasta las 20:00 · ejemplo',
  transferencia: [
    'Café Marejada SpA · RUT 11.111.111-1',
    'Banco Ejemplo · Cuenta corriente 0000000000',
    'pagos@cafemarejada.ejemplo',
  ],
};

export const CARTA = [
  { cat: 'Café', items: [
    { id: 'esp', name: 'Espresso', desc: 'Grano de tueste medio', price: 2200 },
    { id: 'cap', name: 'Cappuccino', desc: 'Leche entera o vegetal', price: 3200 },
    { id: 'mok', name: 'Mocaccino', desc: 'Con cacao amargo', price: 3600 },
  ] },
  { cat: 'Para comer', items: [
    { id: 'sap', name: 'Sándwich de pollo pesto', desc: 'Pan de masa madre', price: 7900 },
    { id: 'emp', name: 'Empanada de queso camarón', desc: 'Horneada', price: 3500 },
    { id: 'ens', name: 'Ensalada de quinoa', desc: 'Palta, tomate y semillas', price: 8200 },
  ] },
  { cat: 'Dulces', items: [
    { id: 'kuc', name: 'Kuchen de murta', desc: 'Porción', price: 3900 },
    { id: 'bro', name: 'Brownie', desc: 'Con nueces', price: 2900 },
  ] },
];

const TODOS = CARTA.flatMap((c) => c.items);

export const pesos = (n) => '$' + n.toLocaleString('es-CL');

export function initialState() {
  return { cat: CARTA[0].cat, qty: {}, entrega: 'local', pago: 'efectivo', nombre: '', direccion: '', enviado: false };
}

export function cambiarCantidad(s, id, delta) {
  if (!TODOS.some((it) => it.id === id)) return s;
  const n = Math.max(0, (s.qty[id] || 0) + delta);
  return { ...s, qty: { ...s.qty, [id]: n }, enviado: false };
}

export function elegidos(s) {
  return TODOS.filter((it) => (s.qty[it.id] || 0) > 0).map((it) => ({ ...it, qty: s.qty[it.id], subtotal: s.qty[it.id] * it.price }));
}

export function resumen(s) {
  const lista = elegidos(s);
  return { lista, cantidad: lista.reduce((a, it) => a + it.qty, 0), total: lista.reduce((a, it) => a + it.subtotal, 0) };
}

// Qué le falta al pedido para poder enviarse, o null si está listo.
export function falta(s) {
  if (resumen(s).cantidad === 0) return 'Agrega productos para pedir';
  if (!s.nombre.trim()) return 'Escribe tu nombre';
  if (s.entrega === 'domicilio' && !s.direccion.trim()) return 'Falta la dirección de entrega';
  return null;
}

// Mensaje que recibe el local por WhatsApp. El total va al final; los datos de
// transferencia NO van en el mensaje (el cliente los ve en pantalla).
export function mensaje(s) {
  const { lista, total } = resumen(s);
  const lineas = [
    `Hola ${LOCAL.nombre}, soy ${s.nombre.trim()} y quiero hacer este pedido:`,
    '',
    ...lista.map((it) => `${it.qty} × ${it.name} · ${pesos(it.subtotal)}`),
    '',
    'Entrega: ' + (s.entrega === 'domicilio' ? 'para llevar a domicilio' : 'retiro en el local'),
  ];
  if (s.entrega === 'domicilio') lineas.push('Dirección: ' + s.direccion.trim());
  lineas.push('Pago: ' + (s.pago === 'transferencia' ? 'transferencia' : 'efectivo'));
  lineas.push('', 'TOTAL: ' + pesos(total));
  if (s.pago === 'transferencia') lineas.push('', 'Te envío el comprobante a continuación.');
  return lineas.join('\n');
}

export function enviar(s) {
  return falta(s) ? s : { ...s, enviado: true };
}

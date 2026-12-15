import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, cambiarCantidad, resumen, falta, mensaje, enviar } from '../public/demo/carta/carta-state.mjs';

const conPedido = () => {
  let s = initialState();
  s = cambiarCantidad(s, 'cap', 2);
  s = cambiarCantidad(s, 'kuc', 1);
  return { ...s, nombre: 'Camila' };
};

test('suma cantidades y total; no baja de cero', () => {
  let s = conPedido();
  assert.deepEqual([resumen(s).cantidad, resumen(s).total], [3, 10300]);
  s = cambiarCantidad(s, 'kuc', -5);
  assert.equal(resumen(s).cantidad, 2);
});

test('pide productos, nombre y, si es a domicilio, dirección', () => {
  assert.match(falta(initialState()), /productos/);
  assert.match(falta({ ...conPedido(), nombre: ' ' }), /nombre/);
  const dom = { ...conPedido(), entrega: 'domicilio' };
  assert.match(falta(dom), /dirección/);
  assert.equal(enviar(dom).enviado, false);
  assert.equal(enviar({ ...dom, direccion: 'Ortúzar 123' }).enviado, true);
});

test('el total va al final y la transferencia no incluye datos bancarios en el mensaje', () => {
  const efectivo = mensaje(conPedido()).split('\n');
  assert.equal(efectivo.at(-1), 'TOTAL: $10.300');
  const t = mensaje({ ...conPedido(), pago: 'transferencia', entrega: 'domicilio', direccion: 'Ortúzar 123' });
  assert.match(t, /Dirección: Ortúzar 123/);
  assert.ok(t.trim().endsWith('Te envío el comprobante a continuación.'));
  assert.ok(t.indexOf('TOTAL') < t.indexOf('comprobante'));
  assert.doesNotMatch(t, /RUT|Cuenta corriente/);
});

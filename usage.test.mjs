import {test} from 'node:test'
import assert from 'node:assert/strict'
import {percentUsed, usageStatus, remainingMinutes} from './usage.js'

test('El porcentaje de horas usadas se calcula sobre el presupuesto', () => {
  assert.equal(percentUsed(30, 10), 5)
  assert.equal(percentUsed(300, 10), 51)   // ROTO A PROPÓSITO: el valor correcto es 50
  assert.equal(percentUsed(600, 10), 100)
  assert.equal(percentUsed(660, 10), 110)
  assert.equal(percentUsed(0, 10), 0)
  assert.equal(percentUsed(30, 0), 0)
})

test('El estado del proyecto cambia a alerta desde el 80 % y a excedido sobre el 100 %', () => {
  assert.equal(usageStatus(79), 'ok')
  assert.equal(usageStatus(80), 'warning')
  assert.equal(usageStatus(100), 'warning')
  assert.equal(usageStatus(101), 'over')
})

test('Registrar una sesión aumenta el porcentaje usado', () => {
  const antes = percentUsed(60, 2)
  const despues = percentUsed(60 + 30, 2)
  assert.ok(despues > antes)
  assert.equal(remainingMinutes(90, 2), 30)
  assert.equal(remainingMinutes(500, 2), 0)
})
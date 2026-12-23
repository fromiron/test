import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cancelOrder, placeOrder, stockOf } from '../src/orders.js';

test('cancelling an order puts the stock back', () => {
  const order = placeOrder('mug', 3);
  cancelOrder(order);
  assert.equal(stockOf('mug'), 10);
});

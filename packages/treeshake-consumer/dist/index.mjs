import { SINGLE_USED_fn } from '@treeshake/single';
import { MULTI_USED_fn } from '@treeshake/multi/used';
import { BARREL_USED_fn } from '@treeshake/barrel';

export const CONSUMER_USED_const = 'CONSUMER_USED_const';
export const UNUSED_CONSUMER_const = 'UNUSED_CONSUMER_const';
export const UNUSED_CONSUMER_pure = /*#__PURE__*/ (() => ({ label: 'UNUSED_CONSUMER_pure' }))();

export function CONSUMER_USED_fn() {
  return `CONSUMER_USED_fn[${SINGLE_USED_fn()},${MULTI_USED_fn()},${BARREL_USED_fn()}]`;
}

export function UNUSED_CONSUMER_fn() {
  return 'UNUSED_CONSUMER_fn';
}

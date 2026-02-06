import { SINGLE_USED_fn, SINGLE_USED_const } from '@treeshake/single';
import { MULTI_USED_fn, MULTI_USED_const } from '@treeshake/multi/used';

console.log('MIXED IMPORTS (static):');
console.log(SINGLE_USED_fn(), SINGLE_USED_const);
console.log(MULTI_USED_fn(), MULTI_USED_const);

console.log('MIXED IMPORTS (dynamic):');

// Load each package as separate chunk with magic comment names
const barrel = await import(/* webpackChunkName: "pkg-barrel" */ '@treeshake/barrel');
console.log(barrel.BARREL_USED_fn(), barrel.BARREL_USED_const);

const consumer = await import(/* webpackChunkName: "pkg-consumer" */ '@treeshake/consumer');
console.log(consumer.CONSUMER_USED_fn(), consumer.CONSUMER_USED_const);

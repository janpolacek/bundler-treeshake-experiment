import { SINGLE_USED_fn, SINGLE_USED_const } from '@treeshake/single';
import { MULTI_USED_fn, MULTI_USED_const } from '@treeshake/multi/used';
import { BARREL_USED_fn, BARREL_USED_const } from '@treeshake/barrel';
import { CONSUMER_USED_fn, CONSUMER_USED_const } from '@treeshake/consumer';

console.log('STATIC IMPORTS:');
console.log(SINGLE_USED_fn(), SINGLE_USED_const);
console.log(MULTI_USED_fn(), MULTI_USED_const);
console.log(BARREL_USED_fn(), BARREL_USED_const);
console.log(CONSUMER_USED_fn(), CONSUMER_USED_const);


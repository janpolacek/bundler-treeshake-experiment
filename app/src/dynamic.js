console.log('DYNAMIC IMPORTS:');

// Load each package as separate chunk with magic comment names
const single = await import(/* webpackChunkName: "pkg-single" */ '@treeshake/single');
console.log(single.SINGLE_USED_fn(), single.SINGLE_USED_const);

const multi = await import(/* webpackChunkName: "pkg-multi-used" */ '@treeshake/multi/used');
console.log(multi.MULTI_USED_fn(), multi.MULTI_USED_const);

const barrel = await import(/* webpackChunkName: "pkg-barrel" */ '@treeshake/barrel');
console.log(barrel.BARREL_USED_fn(), barrel.BARREL_USED_const);

const consumer = await import(/* webpackChunkName: "pkg-consumer" */ '@treeshake/consumer');
console.log(consumer.CONSUMER_USED_fn(), consumer.CONSUMER_USED_const);



// // Wrapping dynamic imports in functions to test tree shaking of unused functions
// const single = async () => {
//     return await import(/* webpackChunkName: "pkg-single" */ '@treeshake/single').then(single => single.SINGLE_USED_fn())
// };

// // IIFE with direct access in then
// (() => import(/* webpackChunkName: "pkg-single" */ '@treeshake/single').then(single => single.SINGLE_USED_fn()))();

// // IIFE with direct more complicated step does not work
// (() => import(/* webpackChunkName: "pkg-single" */ '@treeshake/single').then(single => single).then(single => single.SINGLE_USED_fn()))();

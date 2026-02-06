var hasSymbol, webpackQueues, webpackExports, webpackError, resolveQueue, installedChunks, installChunk, __webpack_modules__ = {
    656(__webpack_module__, __unused_webpack___webpack_exports__, __webpack_require__) {
        __webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => {
            try {
                console.log("DYNAMIC IMPORTS:");
                const single = await __webpack_require__.e(904).then(__webpack_require__.bind(__webpack_require__, 86));
                console.log(single.SINGLE_USED_fn(), single.SINGLE_USED_const);
                const multi = await __webpack_require__.e(731).then(__webpack_require__.bind(__webpack_require__, 705));
                console.log(multi.MULTI_USED_fn(), multi.MULTI_USED_const);
                const barrel = await __webpack_require__.e(952).then(__webpack_require__.bind(__webpack_require__, 630));
                console.log(barrel.BARREL_USED_fn(), barrel.BARREL_USED_const);
                const consumer = await __webpack_require__.e(416).then(__webpack_require__.bind(__webpack_require__, 486));
                console.log(consumer.CONSUMER_USED_fn(), consumer.CONSUMER_USED_const), __webpack_async_result__();
            } catch (e) {
                __webpack_async_result__(e);
            }
        }, 1);
    }
}, __webpack_module_cache__ = {};

function __webpack_require__(moduleId) {
    var cachedModule = __webpack_module_cache__[moduleId];
    if (void 0 !== cachedModule) return cachedModule.exports;
    var module = __webpack_module_cache__[moduleId] = {
        exports: {}
    };
    return __webpack_modules__[moduleId](module, module.exports, __webpack_require__), 
    module.exports;
}

__webpack_require__.m = __webpack_modules__, hasSymbol = "function" == typeof Symbol, 
webpackQueues = hasSymbol ? Symbol("webpack queues") : "__webpack_queues__", webpackExports = hasSymbol ? Symbol("webpack exports") : "__webpack_exports__", 
webpackError = hasSymbol ? Symbol("webpack error") : "__webpack_error__", resolveQueue = queue => {
    queue && queue.d < 1 && (queue.d = 1, queue.forEach(fn => fn.r--), queue.forEach(fn => fn.r-- ? fn.r++ : fn()));
}, __webpack_require__.a = (module, body, hasAwait) => {
    var queue;
    hasAwait && ((queue = []).d = -1);
    var currentDeps, outerResolve, reject, depQueues = new Set, exports = module.exports, promise = new Promise((resolve, rej) => {
        reject = rej, outerResolve = resolve;
    });
    promise[webpackExports] = exports, promise[webpackQueues] = fn => (queue && fn(queue), 
    depQueues.forEach(fn), promise.catch(x => {})), module.exports = promise, body(deps => {
        var fn;
        currentDeps = (deps => deps.map(dep => {
            if (null !== dep && "object" == typeof dep) {
                if (dep[webpackQueues]) return dep;
                if (dep.then) {
                    var queue = [];
                    queue.d = 0, dep.then(r => {
                        obj[webpackExports] = r, resolveQueue(queue);
                    }, e => {
                        obj[webpackError] = e, resolveQueue(queue);
                    });
                    var obj = {};
                    return obj[webpackQueues] = fn => fn(queue), obj;
                }
            }
            var ret = {};
            return ret[webpackQueues] = x => {}, ret[webpackExports] = dep, ret;
        }))(deps);
        var getResult = () => currentDeps.map(d => {
            if (d[webpackError]) throw d[webpackError];
            return d[webpackExports];
        }), promise = new Promise(resolve => {
            (fn = () => resolve(getResult)).r = 0;
            var fnQueue = q => q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, 
            q.push(fn)));
            currentDeps.map(dep => dep[webpackQueues](fnQueue));
        });
        return fn.r ? promise : getResult();
    }, err => (err ? reject(promise[webpackError] = err) : outerResolve(exports), resolveQueue(queue))), 
    queue && queue.d < 0 && (queue.d = 0);
}, __webpack_require__.d = (exports, definition) => {
    for (var key in definition) __webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key) && Object.defineProperty(exports, key, {
        enumerable: !0,
        get: definition[key]
    });
}, __webpack_require__.f = {}, __webpack_require__.e = chunkId => Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => (__webpack_require__.f[key](chunkId, promises), 
promises), [])), __webpack_require__.u = chunkId => ({
    416: "pkg-consumer",
    731: "pkg-multi-used",
    904: "pkg-single",
    952: "pkg-barrel"
}[chunkId] + ".js"), __webpack_require__.o = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop), 
installedChunks = {
    792: 0
}, installChunk = data => {
    var moduleId, chunkId, {__webpack_esm_ids__, __webpack_esm_modules__, __webpack_esm_runtime__} = data, i = 0;
    for (moduleId in __webpack_esm_modules__) __webpack_require__.o(__webpack_esm_modules__, moduleId) && (__webpack_require__.m[moduleId] = __webpack_esm_modules__[moduleId]);
    for (__webpack_esm_runtime__ && __webpack_esm_runtime__(__webpack_require__); i < __webpack_esm_ids__.length; i++) chunkId = __webpack_esm_ids__[i], 
    __webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId] && installedChunks[chunkId][0](), 
    installedChunks[__webpack_esm_ids__[i]] = 0;
}, __webpack_require__.f.j = (chunkId, promises) => {
    var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : void 0;
    if (0 !== installedChunkData) if (installedChunkData) promises.push(installedChunkData[1]); else {
        var promise = import("./" + __webpack_require__.u(chunkId)).then(installChunk, e => {
            throw 0 !== installedChunks[chunkId] && (installedChunks[chunkId] = void 0), e;
        });
        promise = Promise.race([ promise, new Promise(resolve => installedChunkData = installedChunks[chunkId] = [ resolve ]) ]), 
        promises.push(installedChunkData[1] = promise);
    }
}, __webpack_require__(656);
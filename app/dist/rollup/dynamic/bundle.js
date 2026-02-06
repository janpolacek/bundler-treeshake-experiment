const seen = {}, __vitePreload = function(baseModule, deps, importerUrl) {
    let promise = Promise.resolve();
    if (deps && deps.length > 0) {
        let allSettled = function(promises$2) {
            return Promise.all(promises$2.map(p => Promise.resolve(p).then(value$1 => ({
                status: "fulfilled",
                value: value$1
            }), reason => ({
                status: "rejected",
                reason: reason
            }))));
        };
        document.getElementsByTagName("link");
        const cspNonceMeta = document.querySelector("meta[property=csp-nonce]"), cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
        promise = allSettled(deps.map(dep => {
            if ((dep = function(dep) {
                return "/" + dep;
            }(dep)) in seen) return;
            seen[dep] = !0;
            const isCss = dep.endsWith(".css"), cssSelector = isCss ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) return;
            const link = document.createElement("link");
            return link.rel = isCss ? "stylesheet" : "modulepreload", isCss || (link.as = "script"), 
            link.crossOrigin = "", link.href = dep, cspNonce && link.setAttribute("nonce", cspNonce), 
            document.head.appendChild(link), isCss ? new Promise((res, rej) => {
                link.addEventListener("load", res), link.addEventListener("error", () => rej(new Error(`Unable to preload CSS for ${dep}`)));
            }) : void 0;
        }));
    }
    function handlePreloadError(err$2) {
        const e$1 = new Event("vite:preloadError", {
            cancelable: !0
        });
        if (e$1.payload = err$2, window.dispatchEvent(e$1), !e$1.defaultPrevented) throw err$2;
    }
    return promise.then(res => {
        for (const item of res || []) "rejected" === item.status && handlePreloadError(item.reason);
        return baseModule().catch(handlePreloadError);
    });
}, UNUSED_SINGLE_pure = (() => ({
    label: "UNUSED_SINGLE_pure"
}))();

const index$2 = Object.freeze(Object.defineProperty({
    __proto__: null,
    SINGLE_USED_const: "SINGLE_USED_const",
    SINGLE_USED_fn: function() {
        return "SINGLE_USED_fn";
    },
    UNUSED_SINGLE_const: "UNUSED_SINGLE_const",
    UNUSED_SINGLE_fn: function() {
        return "UNUSED_SINGLE_fn";
    },
    UNUSED_SINGLE_pure: UNUSED_SINGLE_pure
}, Symbol.toStringTag, {
    value: "Module"
}));

const used = Object.freeze(Object.defineProperty({
    __proto__: null,
    MULTI_USED_const: "MULTI_USED_const",
    MULTI_USED_fn: function() {
        return "MULTI_USED_fn";
    }
}, Symbol.toStringTag, {
    value: "Module"
}));

const UNUSED_BARREL_pure = (() => ({
    label: "UNUSED_BARREL_pure"
}))(), index$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    BARREL_USED_const: "BARREL_USED_const",
    BARREL_USED_fn: function() {
        return "BARREL_USED_fn";
    },
    UNUSED_BARREL_const: "UNUSED_BARREL_const",
    UNUSED_BARREL_fn: function() {
        return "UNUSED_BARREL_fn";
    },
    UNUSED_BARREL_pure: UNUSED_BARREL_pure
}, Symbol.toStringTag, {
    value: "Module"
})), UNUSED_CONSUMER_pure = (() => ({
    label: "UNUSED_CONSUMER_pure"
}))(), index = Object.freeze(Object.defineProperty({
    __proto__: null,
    CONSUMER_USED_const: "CONSUMER_USED_const",
    CONSUMER_USED_fn: function() {
        return "CONSUMER_USED_fn[SINGLE_USED_fn,MULTI_USED_fn,BARREL_USED_fn]";
    },
    UNUSED_CONSUMER_const: "UNUSED_CONSUMER_const",
    UNUSED_CONSUMER_fn: function() {
        return "UNUSED_CONSUMER_fn";
    },
    UNUSED_CONSUMER_pure: UNUSED_CONSUMER_pure
}, Symbol.toStringTag, {
    value: "Module"
}));

console.log("DYNAMIC IMPORTS:");

const single = await __vitePreload(() => Promise.resolve().then(() => index$2), void 0);

console.log(single.SINGLE_USED_fn(), single.SINGLE_USED_const);

const multi = await __vitePreload(() => Promise.resolve().then(() => used), void 0);

console.log(multi.MULTI_USED_fn(), multi.MULTI_USED_const);

const barrel = await __vitePreload(() => Promise.resolve().then(() => index$1), void 0);

console.log(barrel.BARREL_USED_fn(), barrel.BARREL_USED_const);

const consumer = await __vitePreload(() => Promise.resolve().then(() => index), void 0);

console.log(consumer.CONSUMER_USED_fn(), consumer.CONSUMER_USED_const);

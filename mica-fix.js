/*! miller-ica-fix.js - Custom behavior for Miller ICA image loading */
(() => {
    var t = {
        480: (t, e, i) => {
            "use strict";
            function o(t, e = document, i = null) {
                return n(t, !0, e, i)
            }
            function n(t, e, i, o = null) {
                t = function(t) {
                    function e() {
                        o && (s.length > 0 && /^[~+>]$/.test(s[s.length - 1]) && s.push(" "), s.push(o))
                    }
                    var i, o, n, a, s = [],
                        r = [0],
                        l = 0,
                        c = /(?:[^\\]|(?:^|[^\\])(?:\\\\)+)$/,
                        d = /^\s+$/,
                        h = [/\s+|\/\*|["'>~+[(]/g, /\s+|\/\*|["'[\]()]/g, /\s+|\/\*|["'[\]()]/g, null, /\*\//g];
                    for (t = t.trim();;) {
                        if (o = "", (n = h[r[r.length - 1]]).lastIndex = l, !(i = n.exec(t))) {
                            o = t.substr(l), e();
                            break
                        }
                        if ((a = l) < (l = n.lastIndex) - i[0].length && (o = t.substring(a, l - i[0].length)), r[r.length - 1] < 3) {
                            if (e(), "[" === i[0]) r.push(1);
                            else if ("(" === i[0]) r.push(2);
                            else if (/^["']$/.test(i[0])) r.push(3), h[3] = new RegExp(i[0], "g");
                            else if ("/*" === i[0]) r.push(4);
                            else if (/^[\])]$/.test(i[0]) && r.length > 0) r.pop();
                            else if (/^(?:\s+|[~+>])$/.test(i[0]) && (s.length > 0 && !d.test(s[s.length - 1]) && 0 === r[r.length - 1] && s.push(" "), 1 === r[r.length - 1] && 5 === s.length && "=" === s[2].charAt(s[2].length - 1) && (s[4] = " " + s[4]), d.test(i[0]))) continue;
                            s.push(i[0])
                        } else s[s.length - 1] += o, c.test(s[s.length - 1]) && (4 === r[r.length - 1] && (s.length < 2 || d.test(s[s.length - 2]) ? s.pop() : s[s.length - 1] = " ", i[0] = ""), r.pop()), s[s.length - 1] += i[0]
                    }
                    return s.join("").trim()
                }(t);
                let n = i.querySelector(t);
                if (document.head.createShadowRoot || document.head.attachShadow) {
                    if (!e && n) return n;
                    return a(t, ",").reduce(((t, n) => {
                        if (!e && t) return t;
                        const l = a(n.replace(/^\s+/g, "").replace(/\s*([>+~]+)\s*/g, "$1"), " ").filter((t => !!t)).map((t => a(t, ">"))),
                            c = l.length - 1,
                            d = function(t = null, e, i = null) {
                                let o = [];
                                if (i) o = i;
                                else {
                                    const t = function(e) {
                                        for (let i = 0; i < e.length; i++) {
                                            const n = e[i];
                                            o.push(n), n.shadowRoot && t(n.shadowRoot.querySelectorAll("*"))
                                        }
                                    };
                                    e.shadowRoot && t(e.shadowRoot.querySelectorAll("*")), t(e.querySelectorAll("*"))
                                }
                                return t ? o.filter((e => e.matches(t))) : o
                            }(l[c][l[c].length - 1], i, o),
                            h = function(t, e, i) {
                                return o => {
                                    let n = e,
                                        a = o,
                                        l = !1;
                                    for (; a && !s(a);) {
                                        let e = !0;
                                        if (1 === t[n].length) e = a.matches(t[n]);
                                        else {
                                            const o = [].concat(t[n]).reverse();
                                            let s = a;
                                            for (const t of o) {
                                                if (!s || !s.matches(t)) {
                                                    e = !1;
                                                    break
                                                }
                                                s = r(s, i)
                                            }
                                        }
                                        if (e && 0 === n) {
                                            l = !0;
                                            break
                                        }
                                        e && n--, a = r(a, i)
                                    }
                                    return l
                                }
                            }(l, c, i);
                        return e ? t = t.concat(d.filter(h)) : (t = d.find(h)) || null
                    }), e ? [] : null)
                }
                return e ? i.querySelectorAll(t) : n
            }
            function a(t, e) {
                return t.match(/\\?.|^$/g).reduce(((t, i) => ('"' !== i || t.sQuote ? "'" !== i || t.quote ? t.quote || t.sQuote || i !== e ? t.a[t.a.length - 1] += i : t.a.push("") : (t.sQuote ^= 1, t.a[t.a.length - 1] += i) : (t.quote ^= 1, t.a[t.a.length - 1] += i), t)), {
                    a: [""]
                }).a
            }
            function s(t) {
                return t.nodeType === Node.DOCUMENT_FRAGMENT_NODE || t.nodeType === Node.DOCUMENT_NODE
            }
            function r(t, e) {
                const i = t.parentNode;
                return i && i.host && 11 === i.nodeType ? i.host : i === e ? null : i
            }
            i.d(e, {
                Jp: () => o
            })
        },
        721: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                HistoryState: () => T,
                RestoreState: () => P,
                _setBehaviorManager: () => A,
                _setLogFunc: () => _,
                addLink: () => y,
                addToExternalSet: () => v,
                assertContentValid: () => L,
                awaitLoad: () => h,
                behaviorLog: () => f,
                callBinding: () => w,
                checkToJsonOverride: () => p,
                doExternalFetch: () => b,
                getState: () => U,
                initFlow: () => S,
                installBehaviors: () => N,
                isInViewport: () => O,
                iterChildElem: () => B,
                iterChildMatches: () => M,
                nextFlowStep: () => E,
                openWindow: () => k,
                scrollAndClick: () => s,
                scrollIntoView: () => V,
                scrollToOffset: () => $,
                sleep: () => l,
                waitForNetworkIdle: () => x,
                waitUnit: () => r,
                waitUntil: () => c,
                waitUntilNode: () => d,
                xpathNode: () => C,
                xpathNodes: () => R,
                xpathString: () => I
            });
            let o = console.log,
                n = null;
            const a = {
                behavior: "smooth",
                block: "center",
                inline: "center"
            };

            async function s(t, e = 500, i = a) {
                t.scrollIntoView(i), await l(e), t.click()
            }
            const r = 200;

            async function l(t) {
                return new Promise((e => setTimeout(e, t)))
            }

            async function c(t, e = r) {
                for (; !t();) await l(e)
            }

            async function d(t, e = document, i = null, o = 1e3, n = r) {
                let a = null,
                    s = !1;
                const l = c((() => (a = C(t, e), s || a !== i && null !== a)), n),
                    d = new Promise((t => setTimeout((() => {
                        s = !0, t("TIMEOUT")
                    }), o)));
                return await Promise.race([l, d]), a
            }

            async function h(t) {
                const e = t ? t.contentDocument : document,
                    i = t ? t.contentWindow : window;
                return new Promise((t => {
                    "complete" === e.readyState ? t(null) : i.addEventListener("load", t)
                }))
            }

            function u(t) {
                if (t.toJSON) try {
                    t.__bx__toJSON = t.toJSON, delete t.toJSON
                } catch (t) {}
            }

            function m(t) {
                if (t.__bx__toJSON) try {
                    t.toJSON = t.__bx__toJSON, delete t.__bx__toJSON
                } catch (t) {}
            }
            let g = !1;

            function p() {
                g = !!(Object.toJSON || Object.prototype.toJSON || Array.toJSON || Array.prototype.toJSON)
            }

            async function w(t, e) {
                try {
                    return g && (u(Object), u(Object.prototype), u(Array), u(Array.prototype)), t(e)
                } catch (i) {
                    return t(JSON.stringify(e))
                } finally {
                    g && (m(Object), m(Object.prototype), m(Array), m(Array.prototype))
                }
            }

            async function f(t, e = "debug") {
                o && await w(o, {
                    data: t,
                    type: e
                })
            }

            async function y(t) {
                if ("function" == typeof self.__bx_addLink) return await w(self.__bx_addLink, t)
            }

            async function b(t) {
                return "function" == typeof self.__bx_fetch && await w(self.__bx_fetch, t)
            }

            async function v(t) {
                return "function" != typeof self.__bx_addSet || await w(self.__bx_addSet, t)
            }

            async function x(t = 500, e = 0) {
                if ("function" == typeof self.__bx_netIdle) return await w(self.__bx_netIdle, {
                    idleTime: t,
                    concurrency: e
                })
            }

            async function S(t) {
                return "function" == typeof self.__bx_initFlow ? await w(self.__bx_initFlow, t) : -1
            }

            async function E(t) {
                return "function" == typeof self.__bx_nextFlowStep ? await w(self.__bx_nextFlowStep, t) : {
                    done: !0,
                    msg: ""
                }
            }

            function L(t, e = "invalid") {
                "function" == typeof self.__bx_contentCheckFailed && (t() || (f("Behavior content check failed: " + e, "error"), w(self.__bx_contentCheckFailed, e)))
            }

            async function k(t) {
                if (self.__bx_open) {
                    const e = new Promise((t => self.__bx_openResolve = t));
                    await w(self.__bx_open, {
                        url: t
                    });
                    let i = null;
                    try {
                        if (i = await e, i) return i
                    } catch (t) {
                        console.warn(t)
                    } finally {
                        delete self.__bx_openResolve
                    }
                }
                return window.open(t)
            }

            function _(t) {
                o = t
            }

            function A(t) {
                n = t
            }

            function N(t) {
                t.__bx_behaviors = new n
            }

            class P {
                matchValue;

                constructor(t, e) {
                    this.matchValue = I(t, e)
                }

                async restore(t, e) {
                    let i = null;
                    for (; i = C(t), !i;) await l(100);
                    return C(e.replace("$1", this.matchValue), i)
                }
            }

            class T {
                loc;

                constructor(t) {
                    this.loc = window.location.href, t()
                }

                get changed() {
                    return window.location.href !== this.loc
                }

                async goBack(t) {
                    if (!this.changed) return Promise.resolve(!0);
                    const e = C(t);
                    return new Promise((t => {
                        window.addEventListener("popstate", (() => {
                            t(null)
                        }), {
                            once: !0
                        }), e ? e.click() : window.history.back()
                    }))
                }
            }

            function C(t, e) {
                return e = e || document, document.evaluate(t, e, null, XPathResult.FIRST_ORDERED_NODE_TYPE).singleNodeValue
            }

            function* R(t, e) {
                e = e || document;
                const i = document.evaluate(t, e, null, XPathResult.ORDERED_NODE_ITERATOR_TYPE);
                let o = null;
                for (; null !== (o = i.iterateNext());) yield o
            }

            function I(t, e) {
                return e = e || document, document.evaluate(t, e, null, XPathResult.STRING_TYPE).stringValue
            }

            async function* B(t, e, i) {
                let o = t.firstElementChild;
                for (; o;) yield o, o.nextElementSibling || await Promise.race([c((() => !!o.nextElementSibling), e), l(i)]), o = o.nextElementSibling
            }

            async function* M(t, e, i = r, o = 5e3) {
                let n = C(`.//${t}`, e);
                const a = e => C(`./following-sibling::${t}`, e);
                for (; n;) {
                    yield n;
                    let t = a(n);
                    t ? n = t : (await Promise.race([c((() => (t = a(n), t)), i), l(o)]), n = t)
                }
            }

            function O(t) {
                const e = t.getBoundingClientRect();
                return e.top >= 0 && e.left >= 0 && e.bottom <= (window.innerHeight || document.documentElement.clientHeight) && e.right <= (window.innerWidth || document.documentElement.clientWidth)
            }

            function $(t, e = 0) {
                const i = t.getBoundingClientRect().top + window.pageYOffset - e;
                window.scrollTo({
                    top: i,
                    behavior: "smooth"
                })
            }

            function V(t, e = {
                behavior: "smooth",
                block: "center",
                inline: "center"
            }) {
                t.scrollIntoView(e)
            }

            function U(t, e, i) {
                return void 0 === t.state && (t.state = {}), i && (void 0 === t.state[i] ? t.state[i] = 1 : t.state[i]++), {
                    state: t.state,
                    msg: e
                }
            }
        },
        841: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                BackgroundBehavior: () => n,
                Behavior: () => a,
                BehaviorRunner: () => s
            });
            var o = i(721);

            class n {
                debug(t) {
                    (0, o.behaviorLog)(t, "debug")
                }
                error(t) {
                    (0, o.behaviorLog)(t, "error")
                }
                log(t, e = "info") {
                    (0, o.behaviorLog)(t, e)
                }
            }

            class a extends n {
                _running;
                paused;
                _unpause;
                state;
                scrollOpts;

                constructor() {
                    super(), this._running = null, this.paused = null, this._unpause = null, this.state = {}, this.scrollOpts = {
                        behavior: "smooth",
                        block: "center",
                        inline: "center"
                    }
                }
                start() {
                    this._running = this.run()
                }
                done() {
                    return this._running ? this._running : Promise.resolve()
                }
                async run() {
                    try {
                        for await (const t of this) this.debug(t), this.paused && await this.paused;
                        this.debug(this.getState("done!"))
                    } catch (t) {
                        this.error(t.toString())
                    }
                }
                pause() {
                    this.paused || (this.paused = new Promise((t => {
                        this._unpause = t
                    })))
                }
                unpause() {
                    this._unpause && (this._unpause(), this.paused = null, this._unpause = null)
                }
                getState(t, e) {
                    return e && (void 0 === this.state[e] ? this.state[e] = 1 : this.state[e]++), {
                        state: this.state,
                        msg: t
                    }
                }
                cleanup() {}
                async awaitPageLoad(t) {}
                static load() {
                    self.__bx_behaviors ? self.__bx_behaviors.load(this) : console.warn(`Could not load ${this.name} behavior: window.__bx_behaviors is not initialized`)
                }
                async* [Symbol.asyncIterator]() {
                    yield
                }
            }

            class s extends n {
                inst;
                behaviorProps;
                ctx;
                _running;
                paused;
                _unpause;

                get id() {
                    return this.inst?.constructor.id
                }

                constructor(t, e = {}) {
                    if (super(), this.behaviorProps = t, this.inst = new t, "function" != typeof this.inst.run || "AsyncGeneratorFunction" !== this.inst.run.constructor.name) throw Error("Invalid behavior: missing `async run*` instance method");
                    let {
                        state: i,
                        opts: n
                    } = t.init();
                    i = i || {}, n = n ? { ...n,
                        ...e
                    } : e;
                    this.ctx = {
                        Lib: o,
                        state: i,
                        opts: n,
                        log: async (t, e) => this.wrappedLog(t, e)
                    }, this._running = null, this.paused = null, this._unpause = null
                }
                wrappedLog(t, e = "info") {
                    let i;
                    i = "string" == typeof t || t instanceof String ? {
                        msg: t
                    } : t, this.log({ ...i,
                        behavior: this.behaviorProps.id,
                        siteSpecific: !0
                    }, e)
                }
                start() {
                    this._running = this.run()
                }
                done() {
                    return this._running ? this._running : Promise.resolve()
                }
                async run() {
                    try {
                        for await (const t of this.inst.run(this.ctx)) t && this.wrappedLog(t), this.paused && await this.paused;
                        this.debug({
                            msg: "done!",
                            behavior: this.behaviorProps.id
                        })
                    } catch (t) {
                        this.error({
                            msg: t.toString(),
                            behavior: this.behaviorProps.id
                        })
                    }
                }
                pause() {
                    this.paused || (this.paused = new Promise((t => {
                        this._unpause = t
                    })))
                }
                unpause() {
                    this._unpause && (this._unpause(), this.paused = null, this._unpause = null)
                }
                cleanup() {}
                async awaitPageLoad() {
                    this.inst.awaitPageLoad && await this.inst.awaitPageLoad(this.ctx)
                }
                static load() {
                    self.__bx_behaviors ? self.__bx_behaviors.load(this) : console.warn(`Could not load ${this.name} behavior: window.__bx_behaviors is not initialized`)
                }
            }
        }
    };

    function e(e) {
        var n = t[e];
        if (void 0 !== n) return n.exports;
        var a = t[e] = {
            exports: {}
        };
        return e[0](a, a.exports, e), a.exports
    }
    e.d = (t, e) => {
        for (var o in e) e.o(e, o) && !e.o(t, o) && Object.defineProperty(t, o, {
            enumerable: !0,
            get: e[o]
        })
    }, e.e = () => Promise.resolve(), e.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e), e.r = t => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(t, "__esModule", {
            value: !0
        })
    };

    /*! Miller ICA Image Loader Behavior */
    class MillerICAImageLoader {
        static id = "MillerICAImageLoader";
        
        static init() {
            return {
                state: {
                    imagesProcessed: 0,
                    lazyImagesFound: 0,
                    scrollsCompleted: 0,
                    totalInteractions: 0
                },
                opts: {
                    maxScrollAttempts: 10,
                    scrollDelay: 1000,
                    waitAfterScroll: 3000,
                    forceLoadAllImages: true,
                    maxRuntime: 45000
                }
            };
        }

        static isMatch() {
            const url = window.location.href;
            const path = window.location.pathname;
            return url.includes("miller-ica.cmu.edu") && 
                   (path.startsWith("/exhibitions") || 
                    path.includes("/exhibition/") ||
                    document.querySelector('img.lazy, img[data-src], img[data-srcset]'));
        }

        async* run(t) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a, xpathNodes: s, scrollIntoView: r, behaviorLog: l } = e;
            
            const startTime = Date.now();
            
            try {
                yield n("Starting Miller ICA Image Loader behavior");
                yield n(`Current URL: ${window.location.href}`);
                
                // Initial wait for page to settle
                yield n("Waiting for initial page load...");
                await a(3000);
                
                // Step 1: Find and count all lazy images
                yield* this.findLazyImages(t);
                
                // Step 2: Force load all lazy images
                if (o.forceLoadAllImages) {
                    yield* this.forceLoadLazyImages(t);
                }
                
                // Step 3: Scroll to trigger lazy loading
                yield* this.scrollToLoadImages(t, startTime);
                
                // Step 4: Final image processing
                yield* this.finalImageProcessing(t);
                
                yield n(`Miller ICA Image Loader complete. Processed ${i.imagesProcessed} images, found ${i.lazyImagesFound} lazy images.`);
                
            } catch (t) {
                yield n(`Miller ICA Image Loader error: ${t.message}`);
            }
        }

        async* findLazyImages(t) {
            const { Lib: e, state: i, log: n } = t;
            const { xpathNodes: o } = e;
            
            const lazySelectors = [
                '//img[@loading="lazy"]',
                '//img[contains(@class, "lazy")]',
                '//img[@data-src]',
                '//img[@data-srcset]',
                '//img[contains(@class, "lazyload")]',
                '//source[@data-srcset]',
                '//picture source[@data-srcset]'
            ];
            
            for (const selector of lazySelectors) {
                const elements = Array.from(o(selector));
                if (elements.length > 0) {
                    yield n(`Found ${elements.length} elements with selector: ${selector}`);
                    i.lazyImagesFound += elements.length;
                }
            }
            
            yield n(`Total lazy images found: ${i.lazyImagesFound}`);
        }

        async* forceLoadLazyImages(t) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Forcing lazy images to load...");
            
            // Force load data-src attributes to src
            const lazyImages = document.querySelectorAll('img[data-src], img[data-srcset]');
            let processed = 0;
            
            for (const img of lazyImages) {
                try {
                    if (img.dataset.src && !img.src) {
                        img.src = img.dataset.src;
                        processed++;
                    }
                    if (img.dataset.srcset && !img.srcset) {
                        img.srcset = img.dataset.srcset;
                        processed++;
                    }
                    
                    // Remove lazy loading attributes to ensure immediate loading
                    img.loading = "eager";
                    
                    if (processed % 10 === 0) {
                        yield n(`Processed ${processed} lazy images...`);
                        await a(100);
                    }
                } catch (error) {
                    yield n(`Error processing image: ${error.message}`);
                }
            }
            
            i.imagesProcessed += processed;
            yield n(`Forced ${processed} lazy images to load`);
        }

        async* scrollToLoadImages(t, startTime) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Scrolling to trigger lazy image loading...");
            
            let scrollAttempt = 0;
            let lastHeight = document.documentElement.scrollHeight;
            
            while (scrollAttempt < o.maxScrollAttempts && (Date.now() - startTime) < o.maxRuntime) {
                // Scroll to bottom
                window.scrollTo({
                    top: document.documentElement.scrollHeight,
                    behavior: "smooth"
                });
                
                yield n(`Scroll attempt ${scrollAttempt + 1}/${o.maxScrollAttempts}`);
                await a(o.scrollDelay);
                
                // Wait for potential lazy loading
                yield n("Waiting for images to load after scroll...");
                await a(o.waitAfterScroll);
                
                // Check if we've reached the bottom
                const newHeight = document.documentElement.scrollHeight;
                if (newHeight === lastHeight) {
                    yield n("No new content loaded, stopping scroll");
                    break;
                }
                
                lastHeight = newHeight;
                scrollAttempt++;
                i.scrollsCompleted++;
                
                // Process any new lazy images that appeared
                const newLazyImages = document.querySelectorAll('img[data-src]:not([src]), img[data-srcset]:not([srcset])');
                if (newLazyImages.length > 0) {
                    yield n(`Found ${newLazyImages.length} new lazy images after scroll`);
                    for (const img of newLazyImages) {
                        if (img.dataset.src) img.src = img.dataset.src;
                        if (img.dataset.srcset) img.srcset = img.dataset.srcset;
                        img.loading = "eager";
                        i.imagesProcessed++;
                    }
                    await a(500);
                }
                
                i.totalInteractions++;
                yield {
                    state: i,
                    msg: `Scroll ${scrollAttempt} completed, processed ${i.imagesProcessed} images total`
                };
            }
            
            yield n(`Scroll complete. Total scrolls: ${i.scrollsCompleted}`);
        }

        async* finalImageProcessing(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Performing final image processing...");
            
            // Final pass to ensure all images are loaded
            const allImages = document.querySelectorAll('img');
            yield n(`Total images on page: ${allImages.length}`);
            
            // Force load any remaining lazy images
            const remainingLazy = document.querySelectorAll('img[data-src], img[data-srcset]');
            if (remainingLazy.length > 0) {
                yield n(`Processing ${remainingLazy.length} remaining lazy images`);
                for (const img of remainingLazy) {
                    if (img.dataset.src && !img.src) img.src = img.dataset.src;
                    if (img.dataset.srcset && !img.srcset) img.srcset = img.dataset.srcset;
                    i.imagesProcessed++;
                }
                await a(1000);
            }
            
            // Scroll through all images one more time to ensure they're in viewport
            yield n("Final scroll through all images...");
            for (let index = 0; index < allImages.length; index++) {
                const img = allImages[index];
                if (img.offsetParent !== null) { // Only if visible
                    img.scrollIntoView({
                        behavior: "instant",
                        block: "center",
                        inline: "center"
                    });
                    
                    if (index % 20 === 0 && index > 0) {
                        await a(200);
                        yield n(`Scrolled to image ${index + 1}/${allImages.length}`);
                    }
                }
            }
            
            yield n("Final image processing complete");
        }

        async awaitPageLoad(t) {
            const { Lib: e, log: i } = t;
            const { sleep: o, waitUntil: n } = e;
            
            i("MillerICAImageLoader waiting for page to fully load");
            
            // Wait for key elements that indicate the page is ready
            await n(() => {
                return document.readyState === 'complete' && 
                       document.querySelector('body') !== null &&
                       (document.querySelector('img') !== null || 
                        document.querySelector('.exhibition') !== null ||
                        document.querySelector('[data-src]') !== null);
            }, 10000);
            
            // Additional wait for any initial lazy loading
            await o(3000);
            
            i("Page load wait complete");
        }
    }

    // Install the behavior
    if (typeof self !== 'undefined') {
        if (self.__bx_behaviors) {
            self.__bx_behaviors.load(MillerICAImageLoader);
            console.log("[MILLER-ICA-IMAGE-LOADER] Behavior loaded successfully");
        } else {
            console.log("[MILLER-ICA-IMAGE-LOADER] Behavior system not available, but behavior is defined");
            self.MillerICAImageLoader = MillerICAImageLoader;
        }
    }

    // Export for module systems
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = MillerICAImageLoader;
    }

    console.log("[MILLER-ICA-IMAGE-LOADER] Custom behavior script loaded");
})();
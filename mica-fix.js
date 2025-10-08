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
    class MillerICAEnhanced {
        static id = "MillerICAEnhanced";
        
        static init() {
            return {
                state: {
                    highResImages: 0,
                    placeholdersReplaced: 0,
                    exhibitionLinks: 0,
                    scrollsCompleted: 0,
                    thumbnailsProcessed: 0
                },
                opts: {
                    maxScrolls: 20,
                    scrollDelay: 1500,
                    waitAfterAction: 3000,
                    clickThumbnails: true,
                    maxRuntime: 60000,
                    viewportWidth: 1920,
                    viewportHeight: 1080
                }
            };
        }

        static isMatch() {
            const url = window.location.href;
            return url.includes("miller-ica.cmu.edu") && 
                   (url.includes("/exhibitions") || 
                    url.includes("/exhibition/") ||
                    document.querySelector('.exhibition, [class*="exhibition"], .gallery, [class*="gallery"]'));
        }

        async* run(t) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a, xpathNodes: s, scrollIntoView: r, behaviorLog: l } = e;
            
            const startTime = Date.now();
            
            try {
                yield n("=== MILLER ICA ENHANCED BEHAVIOR STARTED ===");
                yield n(`URL: ${window.location.href}`);
                
                // Set larger viewport to trigger high-res images
                yield* this.setViewport(t);
                
                // Wait for critical page elements
                yield* this.waitForExhibitionContent(t);
                
                // Process all image containers and exhibition items
                yield* this.processExhibitionGrid(t);
                
                // Aggressive scroll to trigger all lazy loading
                yield* this.aggressiveScrollStrategy(t, startTime);
                
                // Force load all potential image sources
                yield* this.forceAllImageSources(t);
                
                // Click on exhibition thumbnails if enabled
                if (o.clickThumbnails) {
                    yield* this.clickExhibitionThumbnails(t);
                }
                
                // Final comprehensive image processing
                yield* this.finalImageHarvest(t);
                
                yield n(`=== ENHANCED BEHAVIOR COMPLETE ===`);
                yield n(`High-res images: ${i.highResImages}, Placeholders replaced: ${i.placeholdersReplaced}`);
                yield n(`Exhibition links: ${i.exhibitionLinks}, Thumbnails processed: ${i.thumbnailsProcessed}`);
                
            } catch (error) {
                yield n(`Enhanced behavior error: ${error.message}`);
                yield n(`Stack: ${error.stack}`);
            }
        }

        async* setViewport(t) {
            const { Lib: e, opts: o, log: n } = t;
            
            yield n("Setting viewport for high-resolution images...");
            
            // Set viewport size to trigger high-res images
            window.innerWidth = o.viewportWidth;
            window.innerHeight = o.viewportHeight;
            document.documentElement.style.width = `${o.viewportWidth}px`;
            document.documentElement.style.height = `${o.viewportHeight}px`;
            
            // Trigger resize event
            window.dispatchEvent(new Event('resize'));
            
            yield n(`Viewport set to ${o.viewportWidth}x${o.viewportHeight}`);
        }

        async* waitForExhibitionContent(t) {
            const { Lib: e, log: n } = t;
            const { sleep: a, waitUntil: o } = e;
            
            yield n("Waiting for exhibition content to load...");
            
            // Wait for exhibition-specific elements
            const exhibitionSelectors = [
                '.exhibition',
                '[class*="exhibition"]',
                '.gallery',
                '.thumbnail',
                '.grid',
                '.portfolio',
                '[data-exhibition]',
                'img[src*="exhibition"]',
                'img[src*="gallery"]'
            ];
            
            let exhibitionElements = [];
            for (const selector of exhibitionSelectors) {
                const elements = document.querySelectorAll(selector);
                if (elements.length > 0) {
                    exhibitionElements.push(...Array.from(elements));
                    yield n(`Found ${elements.length} elements with selector: ${selector}`);
                }
            }
            
            if (exhibitionElements.length === 0) {
                yield n("No exhibition-specific elements found, waiting for general content...");
                await a(5000);
            } else {
                yield n(`Found ${exhibitionElements.length} exhibition-related elements total`);
            }
            
            // Wait for any initial images to load
            await a(3000);
        }

        async* processExhibitionGrid(t) {
            const { Lib: e, state: i, log: n } = t;
            const { xpathNodes: o, scrollIntoView: a, sleep: s } = e;
            
            yield n("Processing exhibition grid structure...");
            
            // Look for grid containers that might hold exhibitions
            const gridSelectors = [
                '//div[contains(@class, "grid")]',
                '//div[contains(@class, "row")]',
                '//div[contains(@class, "container")]//div[contains(@class, "col")]',
                '//div[contains(@class, "exhibition")]',
                '//div[contains(@class, "gallery")]',
                '//section[.//img]',
                '//div[.//img[contains(@src, "exhibition") or contains(@src, "gallery")]]'
            ];
            
            for (const selector of gridSelectors) {
                try {
                    const elements = Array.from(o(selector));
                    if (elements.length > 0) {
                        yield n(`Found ${elements.length} grid elements with: ${selector}`);
                        
                        for (const element of elements.slice(0, 50)) { // Limit to first 50
                            await a(s);
                            yield* this.processGridElement(t, element);
                        }
                    }
                } catch (error) {
                    yield n(`Error processing selector ${selector}: ${error.message}`);
                }
            }
        }

        async* processGridElement(t, element) {
            const { Lib: e, state: i, log: n } = t;
            const { scrollIntoView: o, sleep: a } = e;
            
            // Scroll element into view
            o(element, { behavior: "instant", block: "center" });
            await a(500);
            
            // Find all images in this element
            const images = element.querySelectorAll('img');
            yield n(`Found ${images.length} images in grid element`);
            
            for (const img of images) {
                yield* this.forceImageLoad(t, img);
            }
            
            // Find and process links
            const links = element.querySelectorAll('a[href*="exhibition"], a[href*="/20"], a[href*="/19"]');
            for (const link of links) {
                i.exhibitionLinks++;
                yield n(`Found exhibition link: ${link.href}`);
            }
        }

        async* forceImageLoad(t, img) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            const originalSrc = img.src;
            const originalSrcset = img.srcset;
            
            // Check for data attributes that might contain high-res versions
            const highResCandidates = [
                img.dataset.src,
                img.dataset.srcset,
                img.dataset.original,
                img.dataset.large,
                img.dataset.highres,
                img.getAttribute('data-lazy-src'),
                img.getAttribute('data-original')
            ];
            
            for (const candidate of highResCandidates) {
                if (candidate && candidate !== originalSrc) {
                    yield n(`Found high-res candidate: ${candidate}`);
                    
                    try {
                        // Create a new image to test if it loads
                        const testImg = new Image();
                        testImg.onload = () => {
                            yield n(`High-res image loaded successfully: ${candidate}`);
                            img.src = candidate;
                            i.highResImages++;
                        };
                        testImg.onerror = () => {
                            yield n(`High-res candidate failed: ${candidate}`);
                        };
                        testImg.src = candidate;
                        
                        await a(1000);
                    } catch (error) {
                        yield n(`Error testing high-res candidate: ${error.message}`);
                    }
                }
            }
            
            // Force reload of current image with cache busting
            if (originalSrc && !originalSrc.includes('data:') && !originalSrc.includes('placeholder')) {
                try {
                    const timestamp = new Date().getTime();
                    const separator = originalSrc.includes('?') ? '&' : '?';
                    const bustedSrc = `${originalSrc}${separator}_=${timestamp}`;
                    
                    img.src = bustedSrc;
                    i.placeholdersReplaced++;
                    yield n(`Cache-busted image: ${bustedSrc}`);
                    await a(500);
                } catch (error) {
                    yield n(`Error cache-busting image: ${error.message}`);
                }
            }
            
            // Remove any lazy loading attributes
            img.loading = 'eager';
            img.removeAttribute('loading');
        }

        async* aggressiveScrollStrategy(t, startTime) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a, waitUntil: s } = e;
            
            yield n("Starting aggressive scroll strategy...");
            
            let scrollCount = 0;
            const scrollIncrement = 300;
            let currentPosition = 0;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            
            while (scrollCount < o.maxScrolls && currentPosition < maxScroll && (Date.now() - startTime) < o.maxRuntime) {
                // Scroll in smaller increments to ensure all images are triggered
                currentPosition += scrollIncrement;
                window.scrollTo({
                    top: currentPosition,
                    behavior: 'instant'
                });
                
                scrollCount++;
                i.scrollsCompleted++;
                
                yield n(`Scroll ${scrollCount}/${o.maxScrolls} - Position: ${currentPosition}/${maxScroll}`);
                
                // Wait for images to load after scroll
                await a(o.scrollDelay);
                
                // Process any new images that came into view
                const visibleImages = Array.from(document.querySelectorAll('img')).filter(img => {
                    const rect = img.getBoundingClientRect();
                    return rect.top >= 0 && rect.bottom <= window.innerHeight;
                });
                
                for (const img of visibleImages) {
                    yield* this.forceImageLoad(t, img);
                }
                
                // Small delay between scrolls
                await a(200);
            }
            
            yield n(`Aggressive scroll completed: ${scrollCount} scrolls`);
        }

        async* forceAllImageSources(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Forcing all potential image sources to load...");
            
            // Handle picture elements
            const pictures = document.querySelectorAll('picture');
            yield n(`Found ${pictures.length} picture elements`);
            
            for (const picture of pictures) {
                const sources = picture.querySelectorAll('source');
                const img = picture.querySelector('img');
                
                for (const source of sources) {
                    if (source.dataset.srcset && !source.srcset) {
                        source.srcset = source.dataset.srcset;
                        i.highResImages++;
                        yield n(`Forced source srcset: ${source.dataset.srcset}`);
                    }
                }
                
                if (img) {
                    yield* this.forceImageLoad(t, img);
                }
            }
            
            // Handle background images
            const elementsWithBg = document.querySelectorAll('[style*="background-image"], [class*="background"]');
            yield n(`Found ${elementsWithBg.length} elements with potential background images`);
            
            for (const element of elementsWithBg) {
                const style = window.getComputedStyle(element);
                const bgImage = style.backgroundImage;
                
                if (bgImage && bgImage !== 'none') {
                    const urlMatch = bgImage.match(/url\(["']?(.*?)["']?\)/);
                    if (urlMatch && urlMatch[1]) {
                        yield n(`Found background image: ${urlMatch[1]}`);
                        i.highResImages++;
                    }
                }
            }
            
            await a(2000);
        }

        async* clickExhibitionThumbnails(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a, scrollIntoView: o } = e;
            
            yield n("Clicking exhibition thumbnails to trigger high-res loads...");
            
            // Find clickable exhibition elements
            const thumbnailSelectors = [
                'a[href*="exhibition"] img',
                '.thumbnail img',
                '.gallery-item img',
                '.exhibition-item img',
                '[data-exhibition] img',
                '.grid img[src*="exhibition"]',
                '.row img[src*="exhibition"]'
            ];
            
            const thumbnails = [];
            for (const selector of thumbnailSelectors) {
                const elements = document.querySelectorAll(selector);
                thumbnails.push(...Array.from(elements));
            }
            
            yield n(`Found ${thumbnails.length} potential thumbnails to click`);
            
            for (const thumbnail of thumbnails.slice(0, 20)) { // Limit to first 20
                try {
                    i.thumbnailsProcessed++;
                    
                    // Find the clickable parent (usually an <a> tag)
                    let clickable = thumbnail.closest('a');
                    if (!clickable && thumbnail.parentElement) {
                        clickable = thumbnail.parentElement;
                    }
                    
                    if (clickable && clickable.click) {
                        yield n(`Clicking thumbnail ${i.thumbnailsProcessed}/${thumbnails.length}`);
                        o(clickable, { behavior: "instant", block: "center" });
                        await a(1000);
                        clickable.click();
                        await a(3000);
                        
                        // Go back if we navigated away
                        if (window.location.href !== t.initialUrl) {
                            window.history.back();
                            await a(2000);
                        }
                    }
                } catch (error) {
                    yield n(`Error clicking thumbnail: ${error.message}`);
                }
            }
        }

        async* finalImageHarvest(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Performing final image harvest...");
            
            // One final pass through all images
            const allImages = document.querySelectorAll('img');
            yield n(`Final harvest: ${allImages.length} total images found`);
            
            let highResCount = 0;
            for (const img of allImages) {
                const src = img.src || img.currentSrc;
                if (src && !src.includes('data:') && !src.includes('placeholder')) {
                    // Check if image is likely high-res (based on URL patterns)
                    if (src.includes('large') || src.includes('high') || src.includes('original') || 
                        src.includes('1920') || src.includes('1080') || src.includes('1440')) {
                        highResCount++;
                    }
                    
                    // Force one final reload
                    img.loading = 'eager';
                }
            }
            
            i.highResImages = highResCount;
            yield n(`Final count: ${highResCount} high-resolution images identified`);
            
            // Wait for any final loads
            await a(3000);
        }

        async awaitPageLoad(t) {
            const { Lib: e, log: i } = t;
            const { sleep: o, waitUntil: n } = e;
            
            i("Enhanced Miller ICA behavior waiting for page...");
            
            // Store initial URL for navigation detection
            t.initialUrl = window.location.href;
            
            // Wait for exhibition-specific content
            await n(() => {
                return document.querySelector('body') && 
                       (document.querySelector('.exhibition') || 
                        document.querySelector('[class*="exhibition"]') ||
                        document.querySelector('img[src*="exhibition"]') ||
                        document.readyState === 'complete');
            }, 20000);
            
            await o(5000);
            i("Enhanced page load wait complete");
        }
    }

    // Install the behavior
    if (typeof self !== 'undefined') {
        if (self.__bx_behaviors) {
            self.__bx_behaviors.load(MillerICAEnhanced);
            console.log("[MILLER-ICA-ENHANCED] Behavior loaded successfully");
        } else {
            console.log("[MILLER-ICA-ENHANCED] Behavior system not available");
            self.MillerICAEnhanced = MillerICAEnhanced;
        }
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = MillerICAEnhanced;
    }

    console.log("[MILLER-ICA-ENHANCED] Enhanced behavior script loaded");
})();
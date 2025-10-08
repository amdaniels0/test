/*! miller-ica-enhanced.js - Enhanced behavior for Miller ICA exhibitions */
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
                            else if ("("===i[0]) r.push(2);
                            else if (/^["']$/.test(i[0])) r.push(3), h[3] = new RegExp(i[0], "g");
                            else if ("/*"===i[0]) r.push(4);
                            else if (/^[\])]$/.test(i[0]) && r.length > 0) r.pop();
                            else if (/^(?:\s+|[~+>])$/.test(i[0]) && (s.length > 0 && !d.test(s[s.length - 1]) && 0 === r[r.length - 1] && s.push(" "), 1 === r[r.length - 1] && 5 === s.length && "="===s[2].charAt(s[2].length - 1) && (s[4] = " " + s[4]), d.test(i[0]))) continue;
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
                return t.match(/\\?.|^$/g).reduce(((t, i) => ('"'!==i || t.sQuote?"'"!==i || t.quote?t.quote || t.sQuote || i!==e?t.a[t.a.length - 1] += i : t.a.push("") : (t.sQuote ^= 1, t.a[t.a.length - 1] += i) : (t.quote ^= 1, t.a[t.a.length - 1] += i), t)), {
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
                    "complete"===e.readyState ? t(null) : i.addEventListener("load", t)
                }))
            }

            function u(t) {
                if (t.toJSON) try {
                    t.__bx__toJSON = t.toJSON, delete t.toJSON
                } catch(t) {}
            }

            function m(t) {
                if (t.__bx__toJSON) try {
                    t.toJSON = t.__bx__toJSON, delete t.__bx__toJSON
                } catch(t) {}
            }
            let g = !1;

            function p() {
                g = !!(Object.toJSON || Object.prototype.toJSON || Array.toJSON || Array.prototype.toJSON)
            }

            async function w(t, e) {
                try {
                    return g && (u(Object), u(Object.prototype), u(Array), u(Array.prototype)), t(e)
                } catch(i) {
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
                if ("function"==typeof self.__bx_addLink) return await w(self.__bx_addLink, t)
            }

            async function b(t) {
                return "function"==typeof self.__bx_fetch && await w(self.__bx_fetch, t)
            }

            async function v(t) {
                return "function"!=typeof self.__bx_addSet || await w(self.__bx_addSet, t)
            }

            async function x(t = 500, e = 0) {
                if ("function"==typeof self.__bx_netIdle) return await w(self.__bx_netIdle, {
                    idleTime: t,
                    concurrency: e
                })
            }

            async function S(t) {
                return "function"==typeof self.__bx_initFlow ? await w(self.__bx_initFlow, t) : -1
            }

            async function E(t) {
                return "function"==typeof self.__bx_nextFlowStep ? await w(self.__bx_nextFlowStep, t) : {
                    done: !0,
                    msg: ""
                }
            }

            function L(t, e = "invalid") {
                "function"==typeof self.__bx_contentCheckFailed && (t() || (f("Behavior content check failed: " + e, "error"), w(self.__bx_contentCheckFailed, e)))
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
                    } catch(t) {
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
                for (; null!==(o = i.iterateNext());) yield o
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
                    } catch(t) {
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
                    if (super(), this.behaviorProps = t, this.inst = new t, "function"!=typeof this.inst.run || "AsyncGeneratorFunction"!==this.inst.run.constructor.name) throw Error("Invalid behavior: missing `async run*` instance method");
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
                    i = "string"==typeof t || t instanceof String ? {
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
                    } catch(t) {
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

    /*! Miller ICA Enhanced Image Loader Behavior */
    var MillerICAEnhanced = function() {
        function MillerICAEnhanced() {
            // Instance properties if needed
        }
        
        // Static properties
        MillerICAEnhanced.id = "MillerICAEnhanced";
        
        MillerICAEnhanced.init = function() {
            return {
                state: {
                    highResImages: 0,
                    placeholdersReplaced: 0,
                    exhibitionLinks: 0,
                    scrollsCompleted: 0,
                    thumbnailsProcessed: 0,
                    backgroundImages: 0,
                    totalImagesFound: 0
                },
                opts: {
                    maxScrolls: 25,
                    scrollDelay: 1500,
                    waitAfterAction: 3000,
                    clickThumbnails: true,
                    maxRuntime: 90000,
                    viewportWidth: 1920,
                    viewportHeight: 1080,
                    aggressiveMode: true
                }
            };
        };

        MillerICAEnhanced.isMatch = function() {
            var url = window.location.href;
            var path = window.location.pathname;
            console.log("[MILLER-ICA-ENHANCED] Checking match for URL:", url);
            
            var isMatch = url.includes("miller-ica.cmu.edu") && 
                   (path.includes("/exhibitions") || 
                    path.includes("/exhibition/") ||
                    document.querySelector('.exhibition, [class*="exhibition"], .gallery, [class*="gallery"], img[src*="exhibition"], img[src*="gallery"]'));
            
            console.log("[MILLER-ICA-ENHANCED] Match result:", isMatch);
            return isMatch;
        };

        MillerICAEnhanced.prototype.run = function*(t) {
            var e = t.Lib,
                i = t.state,
                o = t.opts,
                n = t.log,
                a = e.sleep,
                s = e.xpathNodes,
                r = e.scrollIntoView,
                l = e.behaviorLog,
                c = e.HistoryState;
            
            // Store initial URL for navigation detection
            t.initialUrl = window.location.href;
            var startTime = Date.now();
            
            try {
                yield n("=== MILLER ICA ENHANCED BEHAVIOR STARTED ===");
                yield n("URL: " + window.location.href);
                yield n("Page Title: " + document.title);
                
                // Set larger viewport to trigger high-res images
                yield* this.setViewport(t);
                
                // Wait for critical page elements
                yield* this.waitForExhibitionContent(t);
                
                // Initial image discovery
                yield* this.discoverAllImages(t);
                
                // Process all image containers and exhibition items
                yield* this.processExhibitionGrid(t);
                
                // Aggressive scroll to trigger all lazy loading
                yield* this.aggressiveScrollStrategy(t, startTime);
                
                // Force load all potential image sources
                yield* this.forceAllImageSources(t);
                
                // Click on exhibition thumbnails if enabled
                if (o.clickThumbnails) {
                    yield* this.clickExhibitionThumbnails(t, startTime);
                }
                
                // Final comprehensive image processing
                yield* this.finalImageHarvest(t);
                
                yield n("=== ENHANCED BEHAVIOR COMPLETE ===");
                yield n("High-res images: " + i.highResImages + ", Placeholders replaced: " + i.placeholdersReplaced);
                yield n("Exhibition links: " + i.exhibitionLinks + ", Thumbnails processed: " + i.thumbnailsProcessed);
                yield n("Background images: " + i.backgroundImages + ", Total images found: " + i.totalImagesFound);
                
            } catch (error) {
                yield n("Enhanced behavior error: " + error.message);
                yield n("Stack: " + error.stack);
            }
        };

        MillerICAEnhanced.prototype.setViewport = function*(t) {
            var e = t.Lib,
                i = t.opts,
                o = t.log;
            
            yield o("Setting viewport for high-resolution images...");
            
            try {
                // Set viewport size to trigger high-res images
                window.innerWidth = i.viewportWidth;
                window.innerHeight = i.viewportHeight;
                
                // Set document dimensions
                document.documentElement.style.width = i.viewportWidth + "px";
                document.documentElement.style.height = i.viewportHeight + "px";
                document.body.style.width = i.viewportWidth + "px";
                document.body.style.height = i.viewportHeight + "px";
                
                // Trigger resize event
                window.dispatchEvent(new Event('resize'));
                window.dispatchEvent(new Event('load'));
                
                yield o("Viewport set to " + i.viewportWidth + "x" + i.viewportHeight);
            } catch (error) {
                yield o("Error setting viewport: " + error.message);
            }
        };

        MillerICAEnhanced.prototype.waitForExhibitionContent = function*(t) {
            var e = t.Lib,
                i = t.log,
                o = e.sleep,
                n = e.waitUntil;
            
            yield i("Waiting for exhibition content to load...");
            
            // Wait for exhibition-specific elements
            var exhibitionSelectors = [
                '.exhibition',
                '[class*="exhibition"]',
                '.gallery',
                '.thumbnail',
                '.grid',
                '.portfolio',
                '[data-exhibition]',
                'img[src*="exhibition"]',
                'img[src*="gallery"]',
                '.artwork',
                '.display',
                '.show'
            ];
            
            var maxWaitTime = 15000;
            var startTime = Date.now();
            
            while (Date.now() - startTime < maxWaitTime) {
                var foundElements = false;
                
                for (var a = 0; a < exhibitionSelectors.length; a++) {
                    var selector = exhibitionSelectors[a];
                    var elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        foundElements = true;
                        yield i("Found " + elements.length + " elements with selector: " + selector);
                    }
                }
                
                if (foundElements) break;
                
                yield i("No exhibition elements found yet, waiting...");
                yield o(1000);
            }
            
            if (Date.now() - startTime >= maxWaitTime) {
                yield i("Timeout waiting for exhibition content, proceeding anyway...");
            }
            
            // Wait for any initial images to load
            yield o(3000);
        };

        MillerICAEnhanced.prototype.discoverAllImages = function*(t) {
            var e = t.Lib,
                i = t.state,
                o = t.log;
            
            yield o("Discovering all images on page...");
            
            // Find all images using various methods
            var allImages = document.querySelectorAll('img');
            i.totalImagesFound = allImages.length;
            yield o("Found " + allImages.length + " total image elements");
            
            // Analyze image sources
            var highResCount = 0;
            var placeholderCount = 0;
            
            for (var n = 0; n < allImages.length; n++) {
                var img = allImages[n];
                var src = img.src || img.currentSrc || '';
                
                if (!src || src.includes('data:') || src.includes('placeholder')) {
                    placeholderCount++;
                } else if (this.isHighResImage(src)) {
                    highResCount++;
                    yield o("High-res image detected: " + src.substring(0, 100) + "...");
                }
                
                // Check for data attributes
                if (img.dataset.src || img.dataset.srcset) {
                    yield o("Image has data attributes - src: " + (img.dataset.src || 'none') + ", srcset: " + (img.dataset.srcset || 'none'));
                }
            }
            
            i.highResImages = highResCount;
            i.placeholdersReplaced = placeholderCount;
            
            yield o("Initial analysis - High-res: " + highResCount + ", Placeholders: " + placeholderCount);
        };

        MillerICAEnhanced.prototype.processExhibitionGrid = function*(t) {
            var e = t.Lib,
                i = t.state,
                o = t.log,
                n = e.xpathNodes,
                a = e.scrollIntoView,
                s = e.sleep;
            
            yield o("Processing exhibition grid structure...");
            
            // Look for grid containers that might hold exhibitions
            var gridSelectors = [
                '//div[contains(@class, "grid")]',
                '//div[contains(@class, "row")]',
                '//div[contains(@class, "container")]//div[contains(@class, "col")]',
                '//div[contains(@class, "exhibition")]',
                '//div[contains(@class, "gallery")]',
                '//section[.//img]',
                '//div[.//img[contains(@src, "exhibition") or contains(@src, "gallery")]]',
                '//main//div[.//img]',
                '//article[.//img]'
            ];
            
            var processedElements = 0;
            
            for (var r = 0; r < gridSelectors.length; r++) {
                try {
                    var selector = gridSelectors[r];
                    var elements = Array.from(n(selector));
                    if (elements.length > 0) {
                        yield o("Found " + elements.length + " grid elements with: " + selector);
                        
                        for (var l = 0; l < Math.min(elements.length, 30); l++) {
                            if (processedElements >= 50) break; // Overall limit
                            
                            var element = elements[l];
                            yield s(100);
                            yield* this.processGridElement(t, element);
                            processedElements++;
                        }
                    }
                } catch (error) {
                    yield o("Error processing selector " + selector + ": " + error.message);
                }
            }
            
            yield o("Processed " + processedElements + " grid elements total");
        };

        MillerICAEnhanced.prototype.processGridElement = function*(t, element) {
            var e = t.Lib,
                i = t.state,
                o = t.log,
                n = e.scrollIntoView,
                a = e.sleep;
            
            try {
                // Scroll element into view
                n(element, { behavior: "instant", block: "center" });
                yield a(300);
                
                // Find all images in this element
                var images = element.querySelectorAll('img');
                if (images.length > 0) {
                    yield o("Processing " + images.length + " images in grid element");
                    
                    for (var s = 0; s < images.length; s++) {
                        var img = images[s];
                        yield* this.forceImageLoad(t, img);
                    }
                }
                
                // Find and process links to exhibitions
                var links = element.querySelectorAll('a[href*="exhibition"], a[href*="/20"], a[href*="/19"], a[href*="gallery"]');
                for (var r = 0; r < links.length; r++) {
                    var link = links[r];
                    if (link.href && link.href !== window.location.href) {
                        i.exhibitionLinks++;
                        yield o("Found exhibition link: " + link.href);
                    }
                }
                
                // Process background images
                yield* this.processElementBackgrounds(t, element);
                
            } catch (error) {
                yield o("Error processing grid element: " + error.message);
            }
        };

        MillerICAEnhanced.prototype.forceImageLoad = function*(t, img) {
            var e = t.Lib,
                i = t.state,
                o = t.log,
                n = e.sleep;
            
            try {
                var originalSrc = img.src;
                var originalSrcset = img.srcset;
                
                yield o("Processing image: " + (originalSrc ? originalSrc.substring(0, 100) : 'no src'));
                
                // Remove lazy loading
                img.loading = 'eager';
                if (img.hasAttribute('loading')) {
                    img.removeAttribute('loading');
                }
                
                // Check for data attributes that might contain high-res versions
                var highResCandidates = [
                    img.dataset.src,
                    img.dataset.srcset,
                    img.dataset.original,
                    img.dataset.large,
                    img.dataset.highres,
                    img.dataset.highResolution,
                    img.getAttribute('data-lazy-src'),
                    img.getAttribute('data-original'),
                    img.getAttribute('data-large'),
                    img.getAttribute('data-highres')
                ].filter(function(candidate) { return candidate; });
                
                for (var a = 0; a < highResCandidates.length; a++) {
                    var candidate = highResCandidates[a];
                    if (candidate && candidate !== originalSrc) {
                        yield o("Found high-res candidate: " + candidate.substring(0, 100) + "...");
                        
                        try {
                            // Test if this is a better image source
                            if (this.isHighResImage(candidate)) {
                                yield o("Setting high-res source: " + candidate.substring(0, 100) + "...");
                                
                                if (candidate.includes(',')) {
                                    // It's a srcset
                                    img.srcset = candidate;
                                } else {
                                    // It's a src
                                    img.src = candidate;
                                }
                                
                                i.highResImages++;
                                yield n(500);
                            }
                        } catch (error) {
                            yield o("Error setting high-res candidate: " + error.message);
                        }
                    }
                }
                
                // Force reload of current image with cache busting if it's low quality
                if (originalSrc && !originalSrc.includes('data:') && !this.isHighResImage(originalSrc)) {
                    try {
                        var timestamp = new Date().getTime();
                        var separator = originalSrc.includes('?') ? '&' : '?';
                        var bustedSrc = originalSrc + separator + "_=" + timestamp;
                        
                        // Create test image to see if we get a better version
                        var testImg = new Image();
                        testImg.onload = function() {
                            // This would need to be handled differently in async generator
                        };
                        testImg.onerror = function() {
                            // This would need to be handled differently in async generator
                        };
                        testImg.src = bustedSrc;
                        
                        i.placeholdersReplaced++;
                        yield o("Cache-busted image attempt");
                        yield n(300);
                    } catch (error) {
                        yield o("Error cache-busting image: " + error.message);
                    }
                }
                
            } catch (error) {
                yield o("Error in forceImageLoad: " + error.message);
            }
        };

        MillerICAEnhanced.prototype.processElementBackgrounds = function*(t, element) {
            var e = t.Lib,
                i = t.state,
                o = t.log;
            
            try {
                var style = window.getComputedStyle(element);
                var bgImage = style.backgroundImage;
                
                if (bgImage && bgImage !== 'none') {
                    var urlMatch = bgImage.match(/url\(["']?(.*?)["']?\)/);
                    if (urlMatch && urlMatch[1]) {
                        var bgUrl = urlMatch[1].replace(/^["']|["']$/g, '');
                        if (bgUrl && !bgUrl.includes('data:')) {
                            yield o("Found background image: " + bgUrl.substring(0, 100) + "...");
                            i.backgroundImages++;
                            
                            // Create a hidden image element to force load the background
                            var bgImg = new Image();
                            bgImg.style.display = 'none';
                            bgImg.src = bgUrl;
                            document.body.appendChild(bgImg);
                            
                            // Clean up after a moment
                            setTimeout(function() {
                                if (document.body.contains(bgImg)) {
                                    document.body.removeChild(bgImg);
                                }
                            }, 1000);
                        }
                    }
                }
                
                // Check children for background images
                var childrenWithBg = element.querySelectorAll('[style*="background-image"]');
                for (var n = 0; n < childrenWithBg.length; n++) {
                    var child = childrenWithBg[n];
                    var childStyle = window.getComputedStyle(child);
                    var childBg = childStyle.backgroundImage;
                    if (childBg && childBg !== 'none') {
                        var childUrlMatch = childBg.match(/url\(["']?(.*?)["']?\)/);
                        if (childUrlMatch && childUrlMatch[1]) {
                            var childBgUrl = childUrlMatch[1].replace(/^["']|["']$/g, '');
                            yield o("Found child background image: " + childBgUrl.substring(0, 100) + "...");
                            i.backgroundImages++;
                        }
                    }
                }
            } catch (error) {
                yield o("Error processing backgrounds: " + error.message);
            }
        };

        MillerICAEnhanced.prototype.aggressiveScrollStrategy = function*(t, startTime) {
            var e = t.Lib,
                i = t.state,
                o = t.opts,
                n = t.log,
                a = e.sleep,
                s = e.waitUntil;
            
            yield n("Starting aggressive scroll strategy...");
            
            var scrollCount = 0;
            var scrollIncrement = 400;
            var currentPosition = 0;
            var maxScroll = Math.max(
                document.documentElement.scrollHeight,
                document.body.scrollHeight,
                document.documentElement.offsetHeight,
                document.body.offsetHeight,
                document.documentElement.clientHeight,
                document.body.clientHeight
            ) - window.innerHeight;
            
            while (scrollCount < o.maxScrolls && currentPosition < maxScroll && (Date.now() - startTime) < o.maxRuntime) {
                // Scroll in increments
                currentPosition = Math.min(currentPosition + scrollIncrement, maxScroll);
                window.scrollTo({
                    top: currentPosition,
                    behavior: 'instant'
                });
                
                scrollCount++;
                i.scrollsCompleted++;
                
                yield n("Scroll " + scrollCount + "/" + o.maxScrolls + " - Position: " + currentPosition + "/" + maxScroll);
                
                // Wait for images to load after scroll
                yield a(o.scrollDelay);
                
                // Process any visible images
                var allImages = document.querySelectorAll('img');
                var visibleImages = [];
                for (var r = 0; r < allImages.length; r++) {
                    var img = allImages[r];
                    try {
                        var rect = img.getBoundingClientRect();
                        if (rect.top >= -100 && rect.bottom <= (window.innerHeight + 100)) {
                            visibleImages.push(img);
                        }
                    } catch (e) {
                        // Skip if error getting bounding rect
                    }
                }
                
                if (visibleImages.length > 0) {
                    yield n("Processing " + visibleImages.length + " visible images after scroll");
                    for (var l = 0; l < Math.min(visibleImages.length, 20); l++) {
                        var visibleImg = visibleImages[l];
                        yield* this.forceImageLoad(t, visibleImg);
                    }
                }
                
                // Small delay between scrolls
                yield a(300);
            }
            
            yield n("Aggressive scroll completed: " + scrollCount + " scrolls");
        };

        MillerICAEnhanced.prototype.forceAllImageSources = function*(t) {
            var e = t.Lib,
                i = t.state,
                o = t.log,
                n = e.sleep;
            
            yield o("Forcing all potential image sources to load...");
            
            // Handle picture elements
            var pictures = document.querySelectorAll('picture');
            yield o("Found " + pictures.length + " picture elements");
            
            for (var a = 0; a < pictures.length; a++) {
                try {
                    var picture = pictures[a];
                    var sources = picture.querySelectorAll('source');
                    var img = picture.querySelector('img');
                    
                    for (var s = 0; s < sources.length; s++) {
                        var source = sources[s];
                        if (source.dataset.srcset && !source.srcset) {
                            source.srcset = source.dataset.srcset;
                            i.highResImages++;
                            yield o("Forced source srcset: " + source.dataset.srcset.substring(0, 100) + "...");
                        }
                    }
                    
                    if (img) {
                        yield* this.forceImageLoad(t, img);
                    }
                } catch (error) {
                    yield o("Error processing picture element: " + error.message);
                }
            }
            
            yield n(2000);
        };

        MillerICAEnhanced.prototype.clickExhibitionThumbnails = function*(t, startTime) {
            var e = t.Lib,
                i = t.state,
                o = t.opts,
                n = t.log,
                a = e.sleep,
                s = e.scrollIntoView,
                r = e.HistoryState;
            
            yield n("Clicking exhibition thumbnails to trigger high-res loads...");
            
            // Find clickable exhibition elements
            var thumbnailSelectors = [
                'a[href*="exhibition"] img',
                '.thumbnail img',
                '.gallery-item img',
                '.exhibition-item img',
                '[data-exhibition] img',
                '.grid img[src*="exhibition"]',
                '.row img[src*="exhibition"]',
                'a[href*="/20"] img',
                'a[href*="/19"] img'
            ];
            
            var thumbnails = [];
            for (var l = 0; l < thumbnailSelectors.length; l++) {
                try {
                    var selector = thumbnailSelectors[l];
                    var elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        for (var c = 0; c < elements.length; c++) {
                            thumbnails.push(elements[c]);
                        }
                        yield n("Found " + elements.length + " thumbnails with: " + selector);
                    }
                } catch (error) {
                    yield n("Error finding thumbnails with " + selector + ": " + error.message);
                }
            }
            
            // Remove duplicates
            var uniqueThumbnails = [];
            var seen = {};
            for (var d = 0; d < thumbnails.length; d++) {
                var thumb = thumbnails[d];
                if (!seen[thumb.src]) {
                    seen[thumb.src] = true;
                    uniqueThumbnails.push(thumb);
                }
            }
            
            yield n("Found " + uniqueThumbnails.length + " unique thumbnails to click");
            
            for (var h = 0; h < Math.min(uniqueThumbnails.length, 15); h++) {
                if ((Date.now() - startTime) > o.maxRuntime) {
                    yield n("Time limit reached, stopping thumbnail clicks");
                    break;
                }
                
                try {
                    i.thumbnailsProcessed++;
                    var thumbnail = uniqueThumbnails[h];
                    
                    // Find the clickable parent (usually an <a> tag)
                    var clickable = thumbnail.closest('a');
                    if (!clickable) {
                        clickable = thumbnail.parentElement;
                    }
                    
                    if (clickable && typeof clickable.click === 'function') {
                        var originalUrl = window.location.href;
                        
                        yield n("Clicking thumbnail " + i.thumbnailsProcessed + "/" + uniqueThumbnails.length);
                        s(clickable, { behavior: "instant", block: "center" });
                        yield a(1000);
                        
                        // Store current state for navigation
                        var historyState = new r(function() { clickable.click(); });
                        
                        yield a(3000);
                        
                        // Check if we navigated away
                        if (window.location.href !== originalUrl) {
                            yield n("Navigated to: " + window.location.href);
                            
                            // Wait for the new page to load
                            yield a(5000);
                            
                            // Process images on the new page
                            yield* this.discoverAllImages(t);
                            yield* this.forceAllImageSources(t);
                            
                            // Go back to exhibitions page
                            yield n("Returning to exhibitions page...");
                            yield historyState.goBack();
                            yield a(3000);
                        }
                    }
                } catch (error) {
                    yield n("Error clicking thumbnail: " + error.message);
                }
            }
        };

        MillerICAEnhanced.prototype.finalImageHarvest = function*(t) {
            var e = t.Lib,
                i = t.state,
                o = t.log,
                n = e.sleep;
            
            yield o("Performing final image harvest...");
            
            // Final pass through all images
            var allImages = document.querySelectorAll('img');
            yield o("Final harvest: " + allImages.length + " total images found");
            
            var highResCount = 0;
            var finalHighResUrls = [];
            
            for (var a = 0; a < allImages.length; a++) {
                var img = allImages[a];
                var src = img.src || img.currentSrc || '';
                if (src && !src.includes('data:') && !src.includes('placeholder')) {
                    if (this.isHighResImage(src)) {
                        highResCount++;
                        finalHighResUrls.push(src);
                    }
                    
                    // Final forced load
                    img.loading = 'eager';
                }
            }
            
            i.highResImages = highResCount;
            
            // Log some high-res URLs for debugging
            if (finalHighResUrls.length > 0) {
                yield o("Sample high-res URLs found:");
                for (var s = 0; s < Math.min(finalHighResUrls.length, 5); s++) {
                    yield o("  - " + finalHighResUrls[s].substring(0, 150) + "...");
                }
            }
            
            yield o("Final count: " + highResCount + " high-resolution images identified");
            
            // Wait for any final loads
            yield o("Waiting for final image loads...");
            yield n(5000);
        };

        MillerICAEnhanced.prototype.isHighResImage = function(url) {
            if (!url) return false;
            
            var highResIndicators = [
                'large', 'high', 'original', 'full', 'max', 'big',
                '1920', '1080', '1440', '2048', '2560', '3840',
                'xlarge', 'xxlarge', 'hq', 'highres', 'high-resolution'
            ];
            
            var lowResIndicators = [
                'thumb', 'small', 'tiny', 'mini', 'placeholder',
                '50x50', '100x100', '150x150', '200x200', '300x300'
            ];
            
            var urlLower = url.toLowerCase();
            
            // Check for low-res indicators first
            for (var i = 0; i < lowResIndicators.length; i++) {
                if (urlLower.includes(lowResIndicators[i])) {
                    return false;
                }
            }
            
            // Check for high-res indicators
            for (var o = 0; o < highResIndicators.length; o++) {
                if (urlLower.includes(highResIndicators[o])) {
                    return true;
                }
            }
            
            // Check file size indicators in URL (common in CDN URLs)
            if (urlLower.match(/\d{4,}x\d{3,}/)) {
                return true;
            }
            
            return false;
        };

        MillerICAEnhanced.prototype.awaitPageLoad = function(t) {
            var e = t.Lib,
                i = t.log,
                o = e.sleep,
                n = e.waitUntil;
            
            i("Enhanced Miller ICA behavior waiting for page...");
            
            // Store initial URL for navigation detection
            t.initialUrl = window.location.href;
            
            return new Promise(function(resolve) {
                var checkContent = function() {
                    if (document.readyState === 'complete' && 
                        document.querySelector('body') && 
                        (document.querySelector('.exhibition') || 
                         document.querySelector('[class*="exhibition"]') ||
                         document.querySelector('img') ||
                         document.querySelector('main') ||
                         document.querySelector('#main'))) {
                        i("Enhanced page load wait complete");
                        resolve();
                    } else {
                        setTimeout(checkContent, 1000);
                    }
                };
                
                // Start checking
                checkContent();
                
                // Timeout after 25 seconds
                setTimeout(function() {
                    i("Page load timeout, proceeding anyway");
                    resolve();
                }, 25000);
            });
        };

        return MillerICAEnhanced;
    }();

    // Install the behavior
    if (typeof self !== 'undefined') {
        if (self.__bx_behaviors) {
            self.__bx_behaviors.load(MillerICAEnhanced);
            console.log("[MILLER-ICA-ENHANCED] Behavior loaded successfully");
        } else {
            console.log("[MILLER-ICA-ENHANCED] Behavior system not available, but behavior is defined");
            self.MillerICAEnhanced = MillerICAEnhanced;
        }
    }

    // Export for module systems
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = MillerICAEnhanced;
    }

    console.log("[MILLER-ICA-ENHANCED] Enhanced behavior script loaded completely");
})();
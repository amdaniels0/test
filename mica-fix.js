/*! miller-ica-enhanced.js - Enhanced behavior for Miller ICA exhibitions */
(function() {
    'use strict';

    // Miller ICA Enhanced Behavior - ES5 Compatible Version
    function MillerICAEnhanced() {
        // Constructor if needed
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
        
        var isMatch = url.indexOf("miller-ica.cmu.edu") !== -1 && 
               (path.indexOf("/exhibitions") !== -1 || 
                path.indexOf("/exhibition/") !== -1 ||
                document.querySelector('.exhibition, [class*="exhibition"], .gallery, [class*="gallery"], img[src*="exhibition"], img[src*="gallery"]'));
        
        console.log("[MILLER-ICA-ENHANCED] Match result:", isMatch);
        return isMatch;
    };

    MillerICAEnhanced.prototype.run = function(t) {
        var self = this;
        var ctx = t;
        var Lib = t.Lib;
        var state = t.state;
        var opts = t.opts;
        var log = t.log;
        
        return (async function*() {
            var sleep = Lib.sleep;
            var xpathNodes = Lib.xpathNodes;
            var scrollIntoView = Lib.scrollIntoView;
            var behaviorLog = Lib.behaviorLog;
            var HistoryState = Lib.HistoryState;
            
            // Store initial URL for navigation detection
            ctx.initialUrl = window.location.href;
            var startTime = Date.now();
            
            try {
                yield log("=== MILLER ICA ENHANCED BEHAVIOR STARTED ===");
                yield log("URL: " + window.location.href);
                yield log("Page Title: " + document.title);
                
                // Set larger viewport to trigger high-res images
                yield* self.setViewport(ctx);
                
                // Wait for critical page elements
                yield* self.waitForExhibitionContent(ctx);
                
                // Initial image discovery
                yield* self.discoverAllImages(ctx);
                
                // Process all image containers and exhibition items
                yield* self.processExhibitionGrid(ctx);
                
                // Aggressive scroll to trigger all lazy loading
                yield* self.aggressiveScrollStrategy(ctx, startTime);
                
                // Force load all potential image sources
                yield* self.forceAllImageSources(ctx);
                
                // Click on exhibition thumbnails if enabled
                if (opts.clickThumbnails) {
                    yield* self.clickExhibitionThumbnails(ctx, startTime);
                }
                
                // Final comprehensive image processing
                yield* self.finalImageHarvest(ctx);
                
                yield log("=== ENHANCED BEHAVIOR COMPLETE ===");
                yield log("High-res images: " + state.highResImages + ", Placeholders replaced: " + state.placeholdersReplaced);
                yield log("Exhibition links: " + state.exhibitionLinks + ", Thumbnails processed: " + state.thumbnailsProcessed);
                yield log("Background images: " + state.backgroundImages + ", Total images found: " + state.totalImagesFound);
                
            } catch (error) {
                yield log("Enhanced behavior error: " + error.message);
                if (error.stack) {
                    yield log("Stack: " + error.stack);
                }
            }
        })();
    };

    MillerICAEnhanced.prototype.setViewport = function(t) {
        var Lib = t.Lib;
        var opts = t.opts;
        var log = t.log;
        
        return (async function*() {
            yield log("Setting viewport for high-resolution images...");
            
            try {
                // Set viewport size to trigger high-res images
                window.innerWidth = opts.viewportWidth;
                window.innerHeight = opts.viewportHeight;
                
                // Set document dimensions
                document.documentElement.style.width = opts.viewportWidth + "px";
                document.documentElement.style.height = opts.viewportHeight + "px";
                document.body.style.width = opts.viewportWidth + "px";
                document.body.style.height = opts.viewportHeight + "px";
                
                // Trigger resize event
                if (window.dispatchEvent) {
                    try {
                        window.dispatchEvent(new Event('resize'));
                        window.dispatchEvent(new Event('load'));
                    } catch (e) {
                        // Fallback for older browsers
                        var resizeEvent = document.createEvent('HTMLEvents');
                        resizeEvent.initEvent('resize', true, false);
                        window.dispatchEvent(resizeEvent);
                    }
                }
                
                yield log("Viewport set to " + opts.viewportWidth + "x" + opts.viewportHeight);
            } catch (error) {
                yield log("Error setting viewport: " + error.message);
            }
        })();
    };

    MillerICAEnhanced.prototype.waitForExhibitionContent = function(t) {
        var Lib = t.Lib;
        var log = t.log;
        var sleep = Lib.sleep;
        
        return (async function*() {
            yield log("Waiting for exhibition content to load...");
            
            // Wait for exhibition-specific elements
            var exhibitionSelectors = [
                '.exhibition',
                '.gallery',
                '.thumbnail',
                '.grid',
                '.portfolio',
                '.artwork',
                '.display',
                '.show',
                'img'
            ];
            
            var maxWaitTime = 15000;
            var startTime = Date.now();
            
            while (Date.now() - startTime < maxWaitTime) {
                var foundElements = false;
                
                for (var i = 0; i < exhibitionSelectors.length; i++) {
                    var selector = exhibitionSelectors[i];
                    var elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        foundElements = true;
                        break;
                    }
                }
                
                if (foundElements) break;
                
                yield log("No exhibition elements found yet, waiting...");
                yield sleep(1000);
            }
            
            if (Date.now() - startTime >= maxWaitTime) {
                yield log("Timeout waiting for exhibition content, proceeding anyway...");
            }
            
            // Wait for any initial images to load
            yield sleep(3000);
        })();
    };

    MillerICAEnhanced.prototype.discoverAllImages = function(t) {
        var state = t.state;
        var log = t.log;
        
        return (async function*() {
            yield log("Discovering all images on page...");
            
            // Find all images using various methods
            var allImages = document.querySelectorAll('img');
            state.totalImagesFound = allImages.length;
            yield log("Found " + allImages.length + " total image elements");
            
            // Analyze image sources
            var highResCount = 0;
            var placeholderCount = 0;
            
            for (var i = 0; i < allImages.length; i++) {
                var img = allImages[i];
                var src = img.src || img.currentSrc || '';
                
                if (!src || src.indexOf('data:') !== -1 || src.indexOf('placeholder') !== -1) {
                    placeholderCount++;
                } else if (this.isHighResImage(src)) {
                    highResCount++;
                    yield log("High-res image detected: " + src.substring(0, 100) + "...");
                }
                
                // Check for data attributes
                if (img.getAttribute('data-src') || img.getAttribute('data-srcset')) {
                    yield log("Image has data attributes");
                }
            }
            
            state.highResImages = highResCount;
            state.placeholdersReplaced = placeholderCount;
            
            yield log("Initial analysis - High-res: " + highResCount + ", Placeholders: " + placeholderCount);
        }.bind(this));
    };

    MillerICAEnhanced.prototype.processExhibitionGrid = function(t) {
        var self = this;
        var Lib = t.Lib;
        var state = t.state;
        var log = t.log;
        var sleep = Lib.sleep;
        
        return (async function*() {
            yield log("Processing exhibition grid structure...");
            
            // Look for grid containers that might hold exhibitions
            var gridSelectors = [
                '.grid',
                '.row',
                '.container .col',
                '.exhibition',
                '.gallery',
                'section',
                'article',
                'main div'
            ];
            
            var processedElements = 0;
            
            for (var i = 0; i < gridSelectors.length; i++) {
                try {
                    var selector = gridSelectors[i];
                    var elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        yield log("Found " + elements.length + " grid elements with: " + selector);
                        
                        for (var j = 0; j < Math.min(elements.length, 30); j++) {
                            if (processedElements >= 50) break;
                            
                            var element = elements[j];
                            yield sleep(100);
                            yield* self.processGridElement(t, element);
                            processedElements++;
                        }
                    }
                } catch (error) {
                    yield log("Error processing selector " + selector + ": " + error.message);
                }
            }
            
            yield log("Processed " + processedElements + " grid elements total");
        });
    };

    MillerICAEnhanced.prototype.processGridElement = function(t, element) {
        var self = this;
        var Lib = t.Lib;
        var state = t.state;
        var log = t.log;
        var scrollIntoView = Lib.scrollIntoView;
        var sleep = Lib.sleep;
        
        return (async function*() {
            try {
                // Scroll element into view
                scrollIntoView(element, { behavior: "instant", block: "center" });
                yield sleep(300);
                
                // Find all images in this element
                var images = element.querySelectorAll('img');
                if (images.length > 0) {
                    yield log("Processing " + images.length + " images in grid element");
                    
                    for (var i = 0; i < images.length; i++) {
                        var img = images[i];
                        yield* self.forceImageLoad(t, img);
                    }
                }
                
                // Find and process links to exhibitions
                var links = element.querySelectorAll('a');
                for (var i = 0; i < links.length; i++) {
                    var link = links[i];
                    var href = link.getAttribute('href');
                    if (href && href !== window.location.href && 
                        (href.indexOf('exhibition') !== -1 || href.indexOf('/20') !== -1 || href.indexOf('/19') !== -1 || href.indexOf('gallery') !== -1)) {
                        state.exhibitionLinks++;
                        yield log("Found exhibition link: " + href);
                    }
                }
                
                // Process background images
                yield* self.processElementBackgrounds(t, element);
                
            } catch (error) {
                yield log("Error processing grid element: " + error.message);
            }
        });
    };

    MillerICAEnhanced.prototype.forceImageLoad = function(t, img) {
        var state = t.state;
        var log = t.log;
        var sleep = t.Lib.sleep;
        
        return (async function*() {
            try {
                var originalSrc = img.src;
                
                yield log("Processing image: " + (originalSrc ? originalSrc.substring(0, 100) : 'no src'));
                
                // Remove lazy loading
                img.loading = 'eager';
                if (img.hasAttribute('loading')) {
                    img.removeAttribute('loading');
                }
                
                // Check for data attributes that might contain high-res versions
                var dataSrc = img.getAttribute('data-src');
                var dataSrcset = img.getAttribute('data-srcset');
                var dataOriginal = img.getAttribute('data-original');
                
                var highResCandidates = [dataSrc, dataSrcset, dataOriginal].filter(function(candidate) { 
                    return candidate && candidate !== originalSrc; 
                });
                
                for (var i = 0; i < highResCandidates.length; i++) {
                    var candidate = highResCandidates[i];
                    yield log("Found high-res candidate: " + candidate.substring(0, 100) + "...");
                    
                    try {
                        if (this.isHighResImage(candidate)) {
                            yield log("Setting high-res source: " + candidate.substring(0, 100) + "...");
                            
                            if (candidate.indexOf(',') !== -1) {
                                // It's a srcset
                                img.setAttribute('srcset', candidate);
                            } else {
                                // It's a src
                                img.src = candidate;
                            }
                            
                            state.highResImages++;
                            yield sleep(500);
                        }
                    } catch (error) {
                        yield log("Error setting high-res candidate: " + error.message);
                    }
                }
                
                // Force reload of current image with cache busting if it's low quality
                if (originalSrc && originalSrc.indexOf('data:') === -1 && !this.isHighResImage(originalSrc)) {
                    try {
                        var timestamp = new Date().getTime();
                        var separator = originalSrc.indexOf('?') !== -1 ? '&' : '?';
                        var bustedSrc = originalSrc + separator + "_=" + timestamp;
                        
                        // Create test image
                        var testImg = new Image();
                        testImg.src = bustedSrc;
                        
                        state.placeholdersReplaced++;
                        yield log("Cache-busted image attempt");
                        yield sleep(300);
                    } catch (error) {
                        yield log("Error cache-busting image: " + error.message);
                    }
                }
                
            } catch (error) {
                yield log("Error in forceImageLoad: " + error.message);
            }
        }.bind(this));
    };

    MillerICAEnhanced.prototype.processElementBackgrounds = function(t, element) {
        var state = t.state;
        var log = t.log;
        
        return (async function*() {
            try {
                var style = window.getComputedStyle(element);
                var bgImage = style.backgroundImage;
                
                if (bgImage && bgImage !== 'none') {
                    var urlMatch = bgImage.match(/url\(["']?(.*?)["']?\)/);
                    if (urlMatch && urlMatch[1]) {
                        var bgUrl = urlMatch[1].replace(/^["']|["']$/g, '');
                        if (bgUrl && bgUrl.indexOf('data:') === -1) {
                            yield log("Found background image: " + bgUrl.substring(0, 100) + "...");
                            state.backgroundImages++;
                            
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
            } catch (error) {
                yield log("Error processing backgrounds: " + error.message);
            }
        });
    };

    MillerICAEnhanced.prototype.aggressiveScrollStrategy = function(t, startTime) {
        var self = this;
        var Lib = t.Lib;
        var state = t.state;
        var opts = t.opts;
        var log = t.log;
        var sleep = Lib.sleep;
        
        return (async function*() {
            yield log("Starting aggressive scroll strategy...");
            
            var scrollCount = 0;
            var scrollIncrement = 400;
            var currentPosition = 0;
            var maxScroll = Math.max(
                document.documentElement.scrollHeight,
                document.body.scrollHeight
            ) - window.innerHeight;
            
            while (scrollCount < opts.maxScrolls && currentPosition < maxScroll && (Date.now() - startTime) < opts.maxRuntime) {
                // Scroll in increments
                currentPosition = Math.min(currentPosition + scrollIncrement, maxScroll);
                window.scrollTo(0, currentPosition);
                
                scrollCount++;
                state.scrollsCompleted++;
                
                yield log("Scroll " + scrollCount + "/" + opts.maxScrolls + " - Position: " + currentPosition + "/" + maxScroll);
                
                // Wait for images to load after scroll
                yield sleep(opts.scrollDelay);
                
                // Process any visible images
                var allImages = document.querySelectorAll('img');
                var visibleImages = [];
                for (var i = 0; i < allImages.length; i++) {
                    var img = allImages[i];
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
                    yield log("Processing " + visibleImages.length + " visible images after scroll");
                    for (var j = 0; j < Math.min(visibleImages.length, 20); j++) {
                        var visibleImg = visibleImages[j];
                        yield* self.forceImageLoad(t, visibleImg);
                    }
                }
                
                // Small delay between scrolls
                yield sleep(300);
            }
            
            yield log("Aggressive scroll completed: " + scrollCount + " scrolls");
        });
    };

    MillerICAEnhanced.prototype.forceAllImageSources = function(t) {
        var self = this;
        var state = t.state;
        var log = t.log;
        var sleep = t.Lib.sleep;
        
        return (async function*() {
            yield log("Forcing all potential image sources to load...");
            
            // Handle picture elements
            var pictures = document.querySelectorAll('picture');
            yield log("Found " + pictures.length + " picture elements");
            
            for (var i = 0; i < pictures.length; i++) {
                try {
                    var picture = pictures[i];
                    var sources = picture.querySelectorAll('source');
                    var img = picture.querySelector('img');
                    
                    for (var j = 0; j < sources.length; j++) {
                        var source = sources[j];
                        var dataSrcset = source.getAttribute('data-srcset');
                        if (dataSrcset && !source.getAttribute('srcset')) {
                            source.setAttribute('srcset', dataSrcset);
                            state.highResImages++;
                            yield log("Forced source srcset");
                        }
                    }
                    
                    if (img) {
                        yield* self.forceImageLoad(t, img);
                    }
                } catch (error) {
                    yield log("Error processing picture element: " + error.message);
                }
            }
            
            yield sleep(2000);
        });
    };

    MillerICAEnhanced.prototype.clickExhibitionThumbnails = function(t, startTime) {
        var self = this;
        var Lib = t.Lib;
        var state = t.state;
        var opts = t.opts;
        var log = t.log;
        var sleep = Lib.sleep;
        var scrollIntoView = Lib.scrollIntoView;
        
        return (async function*() {
            yield log("Clicking exhibition thumbnails to trigger high-res loads...");
            
            // Find clickable exhibition elements
            var thumbnailSelectors = [
                'a[href*="exhibition"] img',
                '.thumbnail img',
                '.gallery-item img',
                '.exhibition-item img',
                '[data-exhibition] img'
            ];
            
            var thumbnails = [];
            for (var i = 0; i < thumbnailSelectors.length; i++) {
                try {
                    var selector = thumbnailSelectors[i];
                    var elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        for (var j = 0; j < elements.length; j++) {
                            thumbnails.push(elements[j]);
                        }
                        yield log("Found " + elements.length + " thumbnails with: " + selector);
                    }
                } catch (error) {
                    yield log("Error finding thumbnails: " + error.message);
                }
            }
            
            yield log("Found " + thumbnails.length + " thumbnails to click");
            
            for (var i = 0; i < Math.min(thumbnails.length, 10); i++) {
                if ((Date.now() - startTime) > opts.maxRuntime) {
                    yield log("Time limit reached, stopping thumbnail clicks");
                    break;
                }
                
                try {
                    state.thumbnailsProcessed++;
                    var thumbnail = thumbnails[i];
                    
                    // Find the clickable parent (usually an <a> tag)
                    var clickable = thumbnail.closest('a');
                    if (!clickable) {
                        clickable = thumbnail.parentElement;
                    }
                    
                    if (clickable && typeof clickable.click === 'function') {
                        var originalUrl = window.location.href;
                        
                        yield log("Clicking thumbnail " + state.thumbnailsProcessed + "/" + thumbnails.length);
                        scrollIntoView(clickable, { behavior: "instant", block: "center" });
                        yield sleep(1000);
                        
                        clickable.click();
                        yield sleep(3000);
                        
                        // Check if we navigated away
                        if (window.location.href !== originalUrl) {
                            yield log("Navigated to: " + window.location.href);
                            
                            // Wait for the new page to load
                            yield sleep(5000);
                            
                            // Process images on the new page
                            yield* self.discoverAllImages(t);
                            yield* self.forceAllImageSources(t);
                            
                            // Go back to exhibitions page
                            yield log("Returning to exhibitions page...");
                            window.history.back();
                            yield sleep(3000);
                        }
                    }
                } catch (error) {
                    yield log("Error clicking thumbnail: " + error.message);
                }
            }
        });
    };

    MillerICAEnhanced.prototype.finalImageHarvest = function(t) {
        var state = t.state;
        var log = t.log;
        var sleep = t.Lib.sleep;
        
        return (async function*() {
            yield log("Performing final image harvest...");
            
            // Final pass through all images
            var allImages = document.querySelectorAll('img');
            yield log("Final harvest: " + allImages.length + " total images found");
            
            var highResCount = 0;
            
            for (var i = 0; i < allImages.length; i++) {
                var img = allImages[i];
                var src = img.src || img.currentSrc || '';
                if (src && src.indexOf('data:') === -1 && src.indexOf('placeholder') === -1) {
                    if (this.isHighResImage(src)) {
                        highResCount++;
                    }
                    
                    // Final forced load
                    img.loading = 'eager';
                }
            }
            
            state.highResImages = highResCount;
            
            yield log("Final count: " + highResCount + " high-resolution images identified");
            
            // Wait for any final loads
            yield log("Waiting for final image loads...");
            yield sleep(5000);
        }.bind(this));
    };

    MillerICAEnhanced.prototype.isHighResImage = function(url) {
        if (!url) return false;
        
        var highResIndicators = [
            'large', 'high', 'original', 'full', 'max', 'big',
            '1920', '1080', '1440', '2048', '2560', '3840'
        ];
        
        var lowResIndicators = [
            'thumb', 'small', 'tiny', 'mini', 'placeholder'
        ];
        
        var urlLower = url.toLowerCase();
        
        // Check for low-res indicators first
        for (var i = 0; i < lowResIndicators.length; i++) {
            if (urlLower.indexOf(lowResIndicators[i]) !== -1) {
                return false;
            }
        }
        
        // Check for high-res indicators
        for (var i = 0; i < highResIndicators.length; i++) {
            if (urlLower.indexOf(highResIndicators[i]) !== -1) {
                return true;
            }
        }
        
        return false;
    };

    MillerICAEnhanced.prototype.awaitPageLoad = function(t) {
        var log = t.log;
        var sleep = t.Lib.sleep;
        
        return new Promise(function(resolve) {
            log("Enhanced Miller ICA behavior waiting for page...");
            
            var checkReady = function() {
                if (document.readyState === 'complete') {
                    log("Page loaded successfully");
                    resolve();
                } else {
                    setTimeout(checkReady, 100);
                }
            };
            
            checkReady();
            
            // Fallback timeout
            setTimeout(function() {
                log("Page load timeout, proceeding");
                resolve();
            }, 10000);
        });
    };

    // Install the behavior
    if (typeof self !== 'undefined') {
        if (self.__bx_behaviors) {
            self.__bx_behaviors.load(MillerICAEnhanced);
            console.log("[MILLER-ICA-ENHANCED] Behavior loaded successfully");
        } else {
            console.log("[MILLER-ICA-ENHANCED] Behavior system not available");
        }
    }

    console.log("[MILLER-ICA-ENHANCED] Enhanced behavior script loaded completely");
})();
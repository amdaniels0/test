/*! miller-ica-enhanced.js - Enhanced behavior for Miller ICA exhibitions */
(function() {
    'use strict';

    class MillerICAEnhanced {
        static get id() {
            return "MillerICAEnhanced";
        }
        
        static init() {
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
        }

        static isMatch() {
            const url = window.location.href;
            const path = window.location.pathname;
            console.log("[MILLER-ICA-ENHANCED] Checking match for URL:", url);
            
            const isMatch = url.includes("miller-ica.cmu.edu") && 
                   (path.includes("/exhibitions") || 
                    path.includes("/exhibition/") ||
                    document.querySelector('.exhibition, [class*="exhibition"], .gallery, [class*="gallery"], img[src*="exhibition"], img[src*="gallery"]'));
            
            console.log("[MILLER-ICA-ENHANCED] Match result:", isMatch);
            return isMatch;
        }

        async *run(t) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a, xpathNodes: s, scrollIntoView: r, behaviorLog: l } = e;
            
            // Store initial URL for navigation detection
            t.initialUrl = window.location.href;
            const startTime = Date.now();
            
            try {
                yield n("=== MILLER ICA ENHANCED BEHAVIOR STARTED ===");
                yield n(`URL: ${window.location.href}`);
                yield n(`Page Title: ${document.title}`);
                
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
                
                yield n(`=== ENHANCED BEHAVIOR COMPLETE ===`);
                yield n(`High-res images: ${i.highResImages}, Placeholders replaced: ${i.placeholdersReplaced}`);
                yield n(`Exhibition links: ${i.exhibitionLinks}, Thumbnails processed: ${i.thumbnailsProcessed}`);
                yield n(`Background images: ${i.backgroundImages}, Total images found: ${i.totalImagesFound}`);
                
            } catch (error) {
                yield n(`Enhanced behavior error: ${error.message}`);
                yield n(`Stack: ${error.stack}`);
            }
        }

        async *setViewport(t) {
            const { Lib: e, opts: o, log: n } = t;
            
            yield n("Setting viewport for high-resolution images...");
            
            try {
                // Set viewport size to trigger high-res images
                window.innerWidth = o.viewportWidth;
                window.innerHeight = o.viewportHeight;
                
                // Set document dimensions
                document.documentElement.style.width = `${o.viewportWidth}px`;
                document.documentElement.style.height = `${o.viewportHeight}px`;
                document.body.style.width = `${o.viewportWidth}px`;
                document.body.style.height = `${o.viewportHeight}px`;
                
                // Trigger resize event
                window.dispatchEvent(new Event('resize'));
                window.dispatchEvent(new Event('load'));
                
                yield n(`Viewport set to ${o.viewportWidth}x${o.viewportHeight}`);
            } catch (error) {
                yield n(`Error setting viewport: ${error.message}`);
            }
        }

        async *waitForExhibitionContent(t) {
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
                'img[src*="gallery"]',
                '.artwork',
                '.display',
                '.show'
            ];
            
            let maxWaitTime = 15000;
            const startTime = Date.now();
            
            while (Date.now() - startTime < maxWaitTime) {
                let foundElements = false;
                
                for (const selector of exhibitionSelectors) {
                    const elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        foundElements = true;
                        yield n(`Found ${elements.length} elements with selector: ${selector}`);
                    }
                }
                
                if (foundElements) break;
                
                yield n("No exhibition elements found yet, waiting...");
                await a(1000);
            }
            
            if (Date.now() - startTime >= maxWaitTime) {
                yield n("Timeout waiting for exhibition content, proceeding anyway...");
            }
            
            // Wait for any initial images to load
            await a(3000);
        }

        async *discoverAllImages(t) {
            const { Lib: e, state: i, log: n } = t;
            const { xpathNodes: o } = e;
            
            yield n("Discovering all images on page...");
            
            // Find all images using various methods
            const allImages = document.querySelectorAll('img');
            i.totalImagesFound = allImages.length;
            yield n(`Found ${allImages.length} total image elements`);
            
            // Analyze image sources
            let highResCount = 0;
            let placeholderCount = 0;
            
            for (const img of allImages) {
                const src = img.src || img.currentSrc || '';
                
                if (!src || src.includes('data:') || src.includes('placeholder')) {
                    placeholderCount++;
                } else if (this.isHighResImage(src)) {
                    highResCount++;
                    yield n(`High-res image detected: ${src.substring(0, 100)}...`);
                }
                
                // Check for data attributes
                if (img.dataset.src || img.dataset.srcset) {
                    yield n(`Image has data attributes - src: ${img.dataset.src}, srcset: ${img.dataset.srcset}`);
                }
            }
            
            i.highResImages = highResCount;
            i.placeholdersReplaced = placeholderCount;
            
            yield n(`Initial analysis - High-res: ${highResCount}, Placeholders: ${placeholderCount}`);
        }

        async *processExhibitionGrid(t) {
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
                '//div[.//img[contains(@src, "exhibition") or contains(@src, "gallery")]]',
                '//main//div[.//img]',
                '//article[.//img]'
            ];
            
            let processedElements = 0;
            
            for (const selector of gridSelectors) {
                try {
                    const elements = Array.from(o(selector));
                    if (elements.length > 0) {
                        yield n(`Found ${elements.length} grid elements with: ${selector}`);
                        
                        for (const element of elements.slice(0, 30)) {
                            if (processedElements >= 50) break;
                            
                            await a(s);
                            yield* this.processGridElement(t, element);
                            processedElements++;
                        }
                    }
                } catch (error) {
                    yield n(`Error processing selector ${selector}: ${error.message}`);
                }
            }
            
            yield n(`Processed ${processedElements} grid elements total`);
        }

        async *processGridElement(t, element) {
            const { Lib: e, state: i, log: n } = t;
            const { scrollIntoView: o, sleep: a } = e;
            
            try {
                // Scroll element into view
                o(element, { behavior: "instant", block: "center" });
                await a(300);
                
                // Find all images in this element
                const images = element.querySelectorAll('img');
                if (images.length > 0) {
                    yield n(`Processing ${images.length} images in grid element`);
                    
                    for (const img of images) {
                        yield* this.forceImageLoad(t, img);
                    }
                }
                
                // Find and process links to exhibitions
                const links = element.querySelectorAll('a[href*="exhibition"], a[href*="/20"], a[href*="/19"], a[href*="gallery"]');
                for (const link of links) {
                    if (link.href && link.href !== window.location.href) {
                        i.exhibitionLinks++;
                        yield n(`Found exhibition link: ${link.href}`);
                    }
                }
                
                // Process background images
                yield* this.processElementBackgrounds(t, element);
                
            } catch (error) {
                yield n(`Error processing grid element: ${error.message}`);
            }
        }

        async *forceImageLoad(t, img) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            try {
                const originalSrc = img.src;
                const originalSrcset = img.srcset;
                
                yield n(`Processing image: ${originalSrc ? originalSrc.substring(0, 100) : 'no src'}`);
                
                // Remove lazy loading
                img.loading = 'eager';
                if (img.hasAttribute('loading')) {
                    img.removeAttribute('loading');
                }
                
                // Check for data attributes that might contain high-res versions
                const highResCandidates = [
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
                ].filter(Boolean);
                
                for (const candidate of highResCandidates) {
                    if (candidate && candidate !== originalSrc) {
                        yield n(`Found high-res candidate: ${candidate.substring(0, 100)}...`);
                        
                        try {
                            // Test if this is a better image source
                            if (this.isHighResImage(candidate)) {
                                yield n(`Setting high-res source: ${candidate.substring(0, 100)}...`);
                                
                                if (candidate.includes(',')) {
                                    // It's a srcset
                                    img.srcset = candidate;
                                } else {
                                    // It's a src
                                    img.src = candidate;
                                }
                                
                                i.highResImages++;
                                await a(500);
                            }
                        } catch (error) {
                            yield n(`Error setting high-res candidate: ${error.message}`);
                        }
                    }
                }
                
                // Force reload of current image with cache busting if it's low quality
                if (originalSrc && !originalSrc.includes('data:') && !this.isHighResImage(originalSrc)) {
                    try {
                        const timestamp = new Date().getTime();
                        const separator = originalSrc.includes('?') ? '&' : '?';
                        const bustedSrc = `${originalSrc}${separator}_=${timestamp}`;
                        
                        // Create test image to see if we get a better version
                        const testImg = new Image();
                        testImg.onload = function() {
                            console.log(`Cache-busted image loaded successfully`);
                        };
                        testImg.onerror = function() {
                            console.log(`Cache-busted image failed to load`);
                        };
                        testImg.src = bustedSrc;
                        
                        i.placeholdersReplaced++;
                        yield n(`Cache-busted image attempt`);
                        await a(300);
                    } catch (error) {
                        yield n(`Error cache-busting image: ${error.message}`);
                    }
                }
                
            } catch (error) {
                yield n(`Error in forceImageLoad: ${error.message}`);
            }
        }

        async *processElementBackgrounds(t, element) {
            const { Lib: e, state: i, log: n } = t;
            
            try {
                const style = window.getComputedStyle(element);
                const bgImage = style.backgroundImage;
                
                if (bgImage && bgImage !== 'none') {
                    const urlMatch = bgImage.match(/url\(["']?(.*?)["']?\)/);
                    if (urlMatch && urlMatch[1]) {
                        const bgUrl = urlMatch[1].replace(/^["']|["']$/g, '');
                        if (bgUrl && !bgUrl.includes('data:')) {
                            yield n(`Found background image: ${bgUrl.substring(0, 100)}...`);
                            i.backgroundImages++;
                            
                            // Create a hidden image element to force load the background
                            const bgImg = new Image();
                            bgImg.style.display = 'none';
                            bgImg.src = bgUrl;
                            document.body.appendChild(bgImg);
                            
                            // Clean up after a moment
                            setTimeout(() => {
                                if (document.body.contains(bgImg)) {
                                    document.body.removeChild(bgImg);
                                }
                            }, 1000);
                        }
                    }
                }
                
                // Check children for background images
                const childrenWithBg = element.querySelectorAll('[style*="background-image"]');
                for (const child of childrenWithBg) {
                    const childStyle = window.getComputedStyle(child);
                    const childBg = childStyle.backgroundImage;
                    if (childBg && childBg !== 'none') {
                        const urlMatch = childBg.match(/url\(["']?(.*?)["']?\)/);
                        if (urlMatch && urlMatch[1]) {
                            const bgUrl = urlMatch[1].replace(/^["']|["']$/g, '');
                            yield n(`Found child background image: ${bgUrl.substring(0, 100)}...`);
                            i.backgroundImages++;
                        }
                    }
                }
            } catch (error) {
                yield n(`Error processing backgrounds: ${error.message}`);
            }
        }

        async *aggressiveScrollStrategy(t, startTime) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Starting aggressive scroll strategy...");
            
            let scrollCount = 0;
            const scrollIncrement = 400;
            let currentPosition = 0;
            const maxScroll = Math.max(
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
                
                yield n(`Scroll ${scrollCount}/${o.maxScrolls} - Position: ${currentPosition}/${maxScroll}`);
                
                // Wait for images to load after scroll
                await a(o.scrollDelay);
                
                // Process any visible images
                const visibleImages = Array.from(document.querySelectorAll('img')).filter(img => {
                    try {
                        const rect = img.getBoundingClientRect();
                        return rect.top >= -100 && rect.bottom <= (window.innerHeight + 100);
                    } catch (e) {
                        return false;
                    }
                });
                
                if (visibleImages.length > 0) {
                    yield n(`Processing ${visibleImages.length} visible images after scroll`);
                    for (const img of visibleImages.slice(0, 20)) {
                        yield* this.forceImageLoad(t, img);
                    }
                }
                
                // Small delay between scrolls
                await a(300);
            }
            
            yield n(`Aggressive scroll completed: ${scrollCount} scrolls`);
        }

        async *forceAllImageSources(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Forcing all potential image sources to load...");
            
            // Handle picture elements
            const pictures = document.querySelectorAll('picture');
            yield n(`Found ${pictures.length} picture elements`);
            
            for (const picture of pictures) {
                try {
                    const sources = picture.querySelectorAll('source');
                    const img = picture.querySelector('img');
                    
                    for (const source of sources) {
                        if (source.dataset.srcset && !source.srcset) {
                            source.srcset = source.dataset.srcset;
                            i.highResImages++;
                            yield n(`Forced source srcset: ${source.dataset.srcset.substring(0, 100)}...`);
                        }
                    }
                    
                    if (img) {
                        yield* this.forceImageLoad(t, img);
                    }
                } catch (error) {
                    yield n(`Error processing picture element: ${error.message}`);
                }
            }
            
            await a(2000);
        }

        async *clickExhibitionThumbnails(t, startTime) {
            const { Lib: e, state: i, opts: o, log: n } = t;
            const { sleep: a, scrollIntoView: s } = e;
            
            yield n("Clicking exhibition thumbnails to trigger high-res loads...");
            
            // Find clickable exhibition elements
            const thumbnailSelectors = [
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
            
            const thumbnails = [];
            for (const selector of thumbnailSelectors) {
                try {
                    const elements = document.querySelectorAll(selector);
                    if (elements.length > 0) {
                        thumbnails.push(...Array.from(elements));
                        yield n(`Found ${elements.length} thumbnails with: ${selector}`);
                    }
                } catch (error) {
                    yield n(`Error finding thumbnails with ${selector}: ${error.message}`);
                }
            }
            
            // Remove duplicates
            const uniqueThumbnails = [...new Set(thumbnails)];
            yield n(`Found ${uniqueThumbnails.length} unique thumbnails to click`);
            
            for (const thumbnail of uniqueThumbnails.slice(0, 15)) {
                if ((Date.now() - startTime) > o.maxRuntime) {
                    yield n("Time limit reached, stopping thumbnail clicks");
                    break;
                }
                
                try {
                    i.thumbnailsProcessed++;
                    
                    // Find the clickable parent (usually an <a> tag)
                    let clickable = thumbnail.closest('a');
                    if (!clickable) {
                        clickable = thumbnail.parentElement;
                    }
                    
                    if (clickable && typeof clickable.click === 'function') {
                        const originalUrl = window.location.href;
                        
                        yield n(`Clicking thumbnail ${i.thumbnailsProcessed}/${uniqueThumbnails.length}`);
                        s(clickable, { behavior: "instant", block: "center" });
                        await a(1000);
                        
                        clickable.click();
                        await a(3000);
                        
                        // Check if we navigated away
                        if (window.location.href !== originalUrl) {
                            yield n(`Navigated to: ${window.location.href}`);
                            
                            // Wait for the new page to load
                            await a(5000);
                            
                            // Process images on the new page
                            yield* this.discoverAllImages(t);
                            yield* this.forceAllImageSources(t);
                            
                            // Go back to exhibitions page
                            yield n("Returning to exhibitions page...");
                            window.history.back();
                            await a(3000);
                        }
                    }
                } catch (error) {
                    yield n(`Error clicking thumbnail: ${error.message}`);
                }
            }
        }

        async *finalImageHarvest(t) {
            const { Lib: e, state: i, log: n } = t;
            const { sleep: a } = e;
            
            yield n("Performing final image harvest...");
            
            // Final pass through all images
            const allImages = document.querySelectorAll('img');
            yield n(`Final harvest: ${allImages.length} total images found`);
            
            let highResCount = 0;
            let finalHighResUrls = [];
            
            for (const img of allImages) {
                const src = img.src || img.currentSrc || '';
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
                yield n("Sample high-res URLs found:");
                for (const url of finalHighResUrls.slice(0, 5)) {
                    yield n(`  - ${url.substring(0, 150)}...`);
                }
            }
            
            yield n(`Final count: ${highResCount} high-resolution images identified`);
            
            // Wait for any final loads
            yield n("Waiting for final image loads...");
            await a(5000);
        }

        isHighResImage(url) {
            if (!url) return false;
            
            const highResIndicators = [
                'large', 'high', 'original', 'full', 'max', 'big',
                '1920', '1080', '1440', '2048', '2560', '3840',
                'xlarge', 'xxlarge', 'hq', 'highres', 'high-resolution'
            ];
            
            const lowResIndicators = [
                'thumb', 'small', 'tiny', 'mini', 'placeholder',
                '50x50', '100x100', '150x150', '200x200', '300x300'
            ];
            
            const urlLower = url.toLowerCase();
            
            // Check for low-res indicators first
            for (const indicator of lowResIndicators) {
                if (urlLower.includes(indicator)) {
                    return false;
                }
            }
            
            // Check for high-res indicators
            for (const indicator of highResIndicators) {
                if (urlLower.includes(indicator)) {
                    return true;
                }
            }
            
            // Check file size indicators in URL (common in CDN URLs)
            if (urlLower.match(/\d{4,}x\d{3,}/)) {
                return true;
            }
            
            return false;
        }

        async awaitPageLoad(t) {
            const { Lib: e, log: i } = t;
            const { sleep: o, waitUntil: n } = e;
            
            i("Enhanced Miller ICA behavior waiting for page...");
            
            // Store initial URL for navigation detection
            t.initialUrl = window.location.href;
            
            // Wait for exhibition-specific content or general page load
            await n(() => {
                return document.readyState === 'complete' && 
                       document.querySelector('body') && 
                       (document.querySelector('.exhibition') || 
                        document.querySelector('[class*="exhibition"]') ||
                        document.querySelector('img') ||
                        document.querySelector('main') ||
                        document.querySelector('#main'));
            }, 25000);
            
            // Additional wait for dynamic content
            await o(5000);
            i("Enhanced page load wait complete");
        }
    }

    // Register the behavior
    if (typeof self !== 'undefined') {
        // Check if we're in a Browsertrix environment
        if (self.__bx_behaviors) {
            self.__bx_behaviors.load(MillerICAEnhanced);
            console.log("[MILLER-ICA-ENHANCED] Behavior registered with Browsertrix");
        } else {
            // Fallback for direct testing
            console.log("[MILLER-ICA-ENHANCED] Behavior defined but not in Browsertrix environment");
            self.MillerICAEnhanced = MillerICAEnhanced;
        }
    }

    // Export for Node.js/testing
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = MillerICAEnhanced;
    }
})();

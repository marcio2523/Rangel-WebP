/**
 * PAINTED BY RANGEL - WEBSITE INTERACTIVE SCRIPTS
 * 
 * Includes:
 * 1. Navigation Scroll Effect & Mobile Toggle
 * 2. Before/After Slider for Roof Restoration
 * 3. Instant Quotation Estimator
 * 4. Filterable Portfolio Gallery
 * 5. Testimonial Carousel
 * 6. Contact Form Processing
 */

document.addEventListener('DOMContentLoaded', () => {


    /* ==========================================================================
       1. NAVIGATION & NAVBAR
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll styling effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link tracking on scroll
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset navbar height

        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Navigation Menu Toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu on click of nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }





    /* ==========================================================================
       4. PORTFOLIO GALLERY FILTERS & VIEW MORE
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const viewMoreContainer = document.getElementById('view-more-container');
    const viewMoreBtn = document.getElementById('view-more-btn');

    // State object to track expanded status for each category independently
    const expandedCategories = {
        'exterior-painting': false,
        'interior-painting': false,
        'gib-plastering': false,
        'roof-painting': false,
        'house-washing': false,
        'metal-joinery': false,
        'all': false
    };

    const filterGallery = () => {
        const activeBtn = document.querySelector('.filter-btn.active');
        if (!activeBtn) return;
        const filterValue = activeBtn.getAttribute('data-filter');
        const isExpanded = expandedCategories[filterValue];

        let hasHiddenItemsInCat = false;

        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const matchesCategory = (filterValue === 'all' || category === filterValue);
            const isHiddenProject = item.classList.contains('hidden-project');

            if (isHiddenProject && matchesCategory) {
                hasHiddenItemsInCat = true;
            }

            if (matchesCategory) {
                if (isExpanded || !isHiddenProject) {
                    item.classList.remove('hide');
                    item.style.opacity = '1';
                } else {
                    item.classList.add('hide');
                    item.style.opacity = '0';
                }
            } else {
                item.classList.add('hide');
                item.style.opacity = '0';
            }
        });

        // Show/hide and update button based on hidden items and expansion state
        if (viewMoreContainer && viewMoreBtn) {
            if (hasHiddenItemsInCat) {
                viewMoreContainer.style.display = 'block';
                if (isExpanded) {
                    viewMoreBtn.innerHTML = `See Less Projects <i class="fa-solid fa-chevron-up"></i>`;
                } else {
                    viewMoreBtn.innerHTML = `View More Projects <i class="fa-solid fa-chevron-down"></i>`;
                }
            } else {
                viewMoreContainer.style.display = 'none';
            }
        }
    };

    if (filterButtons && galleryItems) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                filterGallery();
            });
        });

        // Initialize gallery state on load
        filterGallery();
    }

    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            const activeBtn = document.querySelector('.filter-btn.active');
            if (!activeBtn) return;
            const filterValue = activeBtn.getAttribute('data-filter');

            // Toggle expanded status
            expandedCategories[filterValue] = !expandedCategories[filterValue];
            filterGallery();
        });
    }

    /* ==========================================================================
       5. TESTIMONIALS CAROUSEL
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');
    let currentSlide = 0;
    let carouselInterval;

    if (slides.length > 0) {
        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Adjust loop bounds
            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            showSlide(currentSlide + 1);
        };

        const prevSlide = () => {
            showSlide(currentSlide - 1);
        };

        // Navigation clicks
        if (btnNext) btnNext.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        if (btnPrev) btnPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        // Dot indicators clicks
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                showSlide(idx);
                resetAutoplay();
            });
        });

        // Autoplay setup
        const startAutoplay = () => {
            carouselInterval = setInterval(nextSlide, 6000);
        };

        const resetAutoplay = () => {
            clearInterval(carouselInterval);
            startAutoplay();
        };

        startAutoplay();
    }

    /* ==========================================================================
       5. GALLERY BEFORE/AFTER SLIDER
       ========================================================================== */
    const comparisonSliders = document.querySelectorAll('.comparison-item');
    comparisonSliders.forEach(slider => {
        const range = slider.querySelector('.comparison-range');
        const afterImg = slider.querySelector('.comparison-after');
        const handle = slider.querySelector('.comparison-handle');
        
        if (range && afterImg && handle) {
            range.addEventListener('input', (e) => {
                const value = e.target.value;
                afterImg.style.width = `${value}%`;
                handle.style.left = `${value}%`;
            });
        }
    });

    /* ==========================================================================
       6. 3-STAGE PROGRESSION SLIDERS
       ========================================================================== */
    const stageButtons = document.querySelectorAll('.stage-tab-btn');
    stageButtons.forEach(btn => {
        const switchStage = () => {
            const container = btn.closest('.stage-3-container');
            if (!container) return;
            
            const target = btn.getAttribute('data-target');
            
            // Update active button
            container.querySelectorAll('.stage-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active image
            container.querySelectorAll('.stage-image').forEach(img => {
                if (img.getAttribute('data-stage') === target) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });
        };

        btn.addEventListener('click', switchStage);
        btn.addEventListener('mouseenter', switchStage);
    });

    /* ==========================================================================
       7. IMAGE LIGHTBOX / ZOOM
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxSliderContent = document.getElementById('lightbox-slider-content');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxBtnPrev = document.getElementById('lightbox-prev');
    const lightboxBtnNext = document.getElementById('lightbox-next');
    const btnZoomIn = document.getElementById('lightbox-zoom-in');
    const btnZoomOut = document.getElementById('lightbox-zoom-out');

    // Only target standard gallery items (not comparison sliders or 3-stage cards)
    const zoomableImages = document.querySelectorAll('.gallery-item:not(.comparison-item):not(.stage-3-card) img');

    if (lightbox && lightboxImg && lightboxCaption) {
        let currentVisibleItems = [];
        let currentActiveIndex = -1;
        let isZoomedMode = false;

        // Query only currently visible items based on selected category filter
        const getVisibleItems = () => {
            return Array.from(document.querySelectorAll('.gallery-item:not(.hide)'));
        };

        // Zoom helper function
        const updateZoomState = (isZoomed) => {
            isZoomedMode = isZoomed;
            const activeEl = lightboxImg.style.display === 'block' ? lightboxImg : lightboxSliderContent;
            if (!activeEl) return;

            if (isZoomed) {
                activeEl.classList.add('zoomed');
                if (btnZoomIn) btnZoomIn.disabled = true;
                if (btnZoomOut) btnZoomOut.disabled = false;
            } else {
                activeEl.classList.remove('zoomed');
                if (btnZoomIn) btnZoomIn.disabled = false;
                if (btnZoomOut) btnZoomOut.disabled = true;
                
                // Reset scroll coordinates of parent modal back to top-left
                lightbox.scrollLeft = 0;
                lightbox.scrollTop = 0;
            }
        };

        // Click on static image itself to toggle zoom
        lightboxImg.addEventListener('click', () => {
            updateZoomState(!isZoomedMode);
        });

        // Click toolbar Zoom In
        if (btnZoomIn) {
            btnZoomIn.addEventListener('click', (e) => {
                e.stopPropagation();
                updateZoomState(true);
            });
        }

        // Click toolbar Zoom Out
        if (btnZoomOut) {
            btnZoomOut.addEventListener('click', (e) => {
                e.stopPropagation();
                updateZoomState(false);
            });
        }

        // Core lightbox content loader and binder
        const showGalleryItem = (index) => {
            if (!currentVisibleItems || currentVisibleItems.length === 0) return;

            // Reset zoom state before switching images
            updateZoomState(false);

            // Loop wrapping
            if (index < 0) {
                currentActiveIndex = currentVisibleItems.length - 1;
            } else if (index >= currentVisibleItems.length) {
                currentActiveIndex = 0;
            } else {
                currentActiveIndex = index;
            }

            const activeItem = currentVisibleItems[currentActiveIndex];
            if (!activeItem) return;

            const overlayTitle = activeItem.querySelector('.gallery-overlay h4');
            const overlayDesc = activeItem.querySelector('.gallery-overlay p');

            // Reset modal structures
            lightboxImg.src = '';
            if (lightboxSliderContent) {
                lightboxSliderContent.innerHTML = '';
            }

            const isComparison = activeItem.classList.contains('comparison-item');
            const isThreeStage = activeItem.classList.contains('stage-3-card');

            if (isComparison || isThreeStage) {
                // Show slider container, hide standard image
                lightboxImg.style.display = 'none';
                if (lightboxSliderContent) {
                    lightboxSliderContent.style.display = 'block';
                    
                    const container = isThreeStage ? activeItem.querySelector('.stage-3-container') : activeItem.querySelector('.comparison-slider-inner');
                    if (container) {
                        // Clone the slider container
                        const clone = container.cloneNode(true);
                        
                        // Remove zoom button inside clone to avoid nesting
                        const cloneZoomBtn = clone.querySelector('.slider-zoom-btn');
                        if (cloneZoomBtn) {
                            cloneZoomBtn.remove();
                        }
                        
                        lightboxSliderContent.appendChild(clone);
                        
                        // Bind cloned interactive controls
                        if (isComparison) {
                            const range = clone.querySelector('.comparison-range');
                            const afterImg = clone.querySelector('.comparison-after');
                            const handle = clone.querySelector('.comparison-handle');
                            const originalRange = container.querySelector('.comparison-range');
                            
                            // Initialize clone position based on original card position
                            if (originalRange && range) {
                                range.value = originalRange.value;
                                if (afterImg) afterImg.style.width = `${range.value}%`;
                                if (handle) handle.style.left = `${range.value}%`;
                            }
                            
                            if (range && afterImg && handle) {
                                range.addEventListener('input', (event) => {
                                    const value = event.target.value;
                                    afterImg.style.width = `${value}%`;
                                    handle.style.left = `${value}%`;
                                    
                                    // Sync back to original cards in active gallery view
                                    if (originalRange) {
                                        originalRange.value = value;
                                        const origAfterImg = container.querySelector('.comparison-after');
                                        const origHandle = container.querySelector('.comparison-handle');
                                        if (origAfterImg) origAfterImg.style.width = `${value}%`;
                                        if (origHandle) origHandle.style.left = `${value}%`;
                                    }
                                });
                            }
                        } else {
                            // 3-stage progression tabs binding
                            const cloneBtns = clone.querySelectorAll('.stage-tab-btn');
                            cloneBtns.forEach(cloneBtn => {
                                const switchStage = () => {
                                    const target = cloneBtn.getAttribute('data-target');
                                    
                                    // Update clone view
                                    clone.querySelectorAll('.stage-tab-btn').forEach(b => b.classList.remove('active'));
                                    cloneBtn.classList.add('active');
                                    clone.querySelectorAll('.stage-image').forEach(img => {
                                        if (img.getAttribute('data-stage') === target) {
                                            img.classList.add('active');
                                        } else {
                                            img.classList.remove('active');
                                        }
                                    });
                                    
                                    // Sync back to background original cards
                                    const origBtn = container.querySelector(`.stage-tab-btn[data-target="${target}"]`);
                                    if (origBtn) {
                                        container.querySelectorAll('.stage-tab-btn').forEach(b => b.classList.remove('active'));
                                        origBtn.classList.add('active');
                                    }
                                    container.querySelectorAll('.stage-image').forEach(img => {
                                        if (img.getAttribute('data-stage') === target) {
                                            img.classList.add('active');
                                        } else {
                                            img.classList.remove('active');
                                        }
                                    });
                                };
                                
                                cloneBtn.addEventListener('click', switchStage);
                                cloneBtn.addEventListener('mouseenter', switchStage);
                            });
                        }
                    }
                }
            } else {
                // Regular static image cards
                lightboxImg.style.display = 'block';
                if (lightboxSliderContent) {
                    lightboxSliderContent.style.display = 'none';
                }
                
                const img = activeItem.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                }
            }

            // Render descriptive captions
            let captionText = '';
            if (overlayTitle) {
                captionText = overlayTitle.textContent;
                if (overlayDesc) {
                    captionText += ` - ${overlayDesc.textContent}`;
                }
            } else if (lightboxImg.alt) {
                captionText = lightboxImg.alt;
            }
            lightboxCaption.textContent = captionText;
        };

        // Zoom click handler for static images
        zoomableImages.forEach(img => {
            img.addEventListener('click', () => {
                const parentItem = img.closest('.gallery-item');
                if (!parentItem) return;

                currentVisibleItems = getVisibleItems();
                currentActiveIndex = currentVisibleItems.indexOf(parentItem);

                lightbox.style.display = 'block';
                void lightbox.offsetWidth; // reflow
                lightbox.classList.add('show');

                showGalleryItem(currentActiveIndex);
                document.body.style.overflow = 'hidden';
            });
        });

        // Zoom click handler for interactive before/after sliders + 3-stage progression card
        const zoomButtons = document.querySelectorAll('.slider-zoom-btn');
        if (zoomButtons) {
            zoomButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation(); // Stop click propagating to the card background or trigger overlays

                    const parentItem = btn.closest('.gallery-item');
                    if (!parentItem) return;

                    currentVisibleItems = getVisibleItems();
                    currentActiveIndex = currentVisibleItems.indexOf(parentItem);

                    lightbox.style.display = 'block';
                    void lightbox.offsetWidth; // reflow
                    lightbox.classList.add('show');

                    showGalleryItem(currentActiveIndex);
                    document.body.style.overflow = 'hidden';
                });
            });
        }

        // Close Lightbox handler
        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                lightbox.style.display = 'none';
                lightboxImg.src = '';
                if (lightboxSliderContent) {
                    lightboxSliderContent.innerHTML = '';
                    lightboxSliderContent.style.display = 'none';
                }
                lightboxImg.style.display = 'block';
                document.body.style.overflow = '';
                
                // Reset zoom state
                updateZoomState(false);

                // Clear state
                currentVisibleItems = [];
                currentActiveIndex = -1;
            }, 300);
        };

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        // Previous button click
        if (lightboxBtnPrev) {
            lightboxBtnPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                showGalleryItem(currentActiveIndex - 1);
            });
        }

        // Next button click
        if (lightboxBtnNext) {
            lightboxBtnNext.addEventListener('click', (e) => {
                e.stopPropagation();
                showGalleryItem(currentActiveIndex + 1);
            });
        }

        // Close on clicking the backdrop / empty spaces around content
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightboxClose || e.target.classList.contains('lightbox-media-wrapper')) {
                closeLightbox();
            }
        });

        // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'block') {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    showGalleryItem(currentActiveIndex - 1);
                } else if (e.key === 'ArrowRight') {
                    showGalleryItem(currentActiveIndex + 1);
                }
            }
        });

        // Touch Swipe Gestures for Mobile devices
        let touchStartX = 0;
        let touchEndX = 0;

        lightbox.addEventListener('touchstart', (e) => {
            // Ignore swipe gesture trigger if user touches the draggable before/after comparison slider range input
            if (e.target.classList.contains('comparison-range')) {
                touchStartX = 0;
                return;
            }
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            if (touchStartX === 0) return;
            if (e.target.classList.contains('comparison-range')) return;
            // Ignore swipe changes while zoomed in so touch swipes scroll/pan the image instead
            if (isZoomedMode) return;

            touchEndX = e.changedTouches[0].screenX;
            const diffX = touchEndX - touchStartX;

            // Swipe threshold of 50px
            if (diffX > 50) {
                // Swipe Right -> Show Previous Item
                showGalleryItem(currentActiveIndex - 1);
            } else if (diffX < -50) {
                // Swipe Left -> Show Next Item
                showGalleryItem(currentActiveIndex + 1);
            }
        }, { passive: true });
    }

    /* ==========================================================================
       8. DYNAMIC EXPERIENCE BADGE
       ========================================================================== */
    const dynamicExpText = document.getElementById('dynamic-experience-text');
    if (dynamicExpText) {
        const startYear = 2015;
        const currentYear = new Date().getFullYear();
        const yearsOfExperience = currentYear - startYear;
        dynamicExpText.textContent = `OVER ${yearsOfExperience} YEARS EXP`;
    }
});

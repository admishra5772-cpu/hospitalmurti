/* =========================================================
   MARUTI MEDICARE
   MAIN JAVASCRIPT
   PREMIUM VERSION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const header =
        document.getElementById("mainHeader");

    const mobileToggle =
        document.getElementById("mobileToggle");

    const navMenu =
        document.getElementById("navMenu");

    const navLinks =
        document.querySelectorAll(".nav-link");


    /* =====================================================
       NAVBAR SCROLL EFFECT
    ===================================================== */

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        handleHeaderScroll,
        { passive: true }
    );

    handleHeaderScroll();


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    if (mobileToggle && navMenu) {

        mobileToggle.addEventListener(
            "click",
            () => {

                navMenu.classList.toggle("open");

                mobileToggle.classList.toggle("active");

                const isOpen =
                    navMenu.classList.contains("open");

                mobileToggle.setAttribute(
                    "aria-expanded",
                    isOpen
                );

            }
        );

    }


    /* =====================================================
       CLOSE MOBILE MENU AFTER CLICK
    ===================================================== */

    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                if (navMenu) {

                    navMenu.classList.remove("open");

                }

                if (mobileToggle) {

                    mobileToggle.classList.remove("active");

                    mobileToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    });


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    function updateActiveNavigation() {

        let currentSection = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionBottom =
                sectionTop +
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");


            const href =
                link.getAttribute("href");


            if (
                href ===
                `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* =====================================================
       SMOOTH CTA / NAVIGATION SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                function (event) {

                    const href =
                        this.getAttribute("href");


                    if (
                        !href ||
                        href === "#"
                    ) {

                        return;

                    }


                    const target =
                        document.querySelector(href);


                    if (!target) {

                        return;

                    }


                    event.preventDefault();


                    target.scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

                }
            );

        });


    /* =====================================================
       PREMIUM HERO IMAGE SLIDER
    ===================================================== */

    const slides =
        document.querySelectorAll(
            ".hero-image-slide"
        );

    const pagination =
        document.querySelectorAll(
            ".pagination-item"
        );

    const nextButton =
        document.getElementById(
            "heroNext"
        );

    const prevButton =
        document.getElementById(
            "heroPrev"
        );

    const heroVisual =
        document.querySelector(
            ".hero-visual"
        );


    /* =====================================================
       SLIDER VARIABLES
    ===================================================== */

    let currentSlide = 0;

    let sliderTimer = null;

    const slideDuration = 5000;


    /* =====================================================
       CHECK SLIDER
    ===================================================== */

    if (slides.length > 0) {


        /* ================================================
           SHOW SLIDE
        ================================================ */

        function showSlide(index) {


            /*
             * Keep index inside range
             */

            if (
                index >= slides.length
            ) {

                index = 0;

            }


            if (index < 0) {

                index =
                    slides.length - 1;

            }


            currentSlide = index;


            /* ==========================================
               REMOVE ACTIVE FROM ALL SLIDES
            ========================================== */

            slides.forEach(
                slide => {

                    slide.classList.remove(
                        "active"
                    );

                }
            );


            /* ==========================================
               REMOVE ACTIVE FROM PAGINATION
            ========================================== */

            pagination.forEach(
                item => {

                    item.classList.remove(
                        "active"
                    );

                }
            );


            /* ==========================================
               ACTIVATE CURRENT SLIDE
            ========================================== */

            slides[currentSlide]
                .classList.add("active");


            /* ==========================================
               ACTIVATE CURRENT DOT
            ========================================== */

            if (
                pagination[currentSlide]
            ) {

                pagination[currentSlide]
                    .classList.add("active");

            }

        }


        /* ================================================
           NEXT SLIDE
        ================================================ */

        function nextSlide() {

            showSlide(
                currentSlide + 1
            );

        }


        /* ================================================
           PREVIOUS SLIDE
        ================================================ */

        function previousSlide() {

            showSlide(
                currentSlide - 1
            );

        }


        /* ================================================
           START AUTO SLIDER
        ================================================ */

        function startSlider() {

            stopSlider();


            sliderTimer =
                setInterval(
                    () => {

                        nextSlide();

                    },
                    slideDuration
                );

        }


        /* ================================================
           STOP AUTO SLIDER
        ================================================ */

        function stopSlider() {

            if (sliderTimer) {

                clearInterval(
                    sliderTimer
                );

                sliderTimer = null;

            }

        }


        /* ================================================
           NEXT BUTTON
        ================================================ */

        if (nextButton) {

            nextButton.addEventListener(
                "click",
                () => {

                    nextSlide();

                    startSlider();

                }
            );

        }


        /* ================================================
           PREVIOUS BUTTON
        ================================================ */

        if (prevButton) {

            prevButton.addEventListener(
                "click",
                () => {

                    previousSlide();

                    startSlider();

                }
            );

        }


        /* ================================================
           PAGINATION BUTTONS
        ================================================ */

        pagination.forEach(
            (button, index) => {

                button.addEventListener(
                    "click",
                    () => {

                        showSlide(index);

                        startSlider();

                    }
                );

            }
        );


        /* ================================================
           PAUSE ON HOVER
        ================================================ */

        if (heroVisual) {

            heroVisual.addEventListener(
                "mouseenter",
                () => {

                    stopSlider();

                }
            );


            heroVisual.addEventListener(
                "mouseleave",
                () => {

                    startSlider();

                }
            );

        }


        /* ================================================
           TOUCH SWIPE
        ================================================ */

        let touchStartX = 0;

        let touchEndX = 0;


        if (heroVisual) {


            heroVisual.addEventListener(
                "touchstart",
                event => {

                    touchStartX =
                        event.changedTouches[0]
                            .screenX;

                },
                {
                    passive: true
                }
            );


            heroVisual.addEventListener(
                "touchend",
                event => {

                    touchEndX =
                        event.changedTouches[0]
                            .screenX;


                    const swipeDistance =
                        touchStartX -
                        touchEndX;


                    /*
                     * Ignore small movements
                     */

                    if (
                        Math.abs(
                            swipeDistance
                        ) < 50
                    ) {

                        return;

                    }


                    if (
                        swipeDistance > 0
                    ) {

                        nextSlide();

                    } else {

                        previousSlide();

                    }


                    startSlider();

                },
                {
                    passive: true
                }
            );

        }


        /* ================================================
           INITIAL SLIDE
        ================================================ */

        showSlide(0);


        /* ================================================
           START AUTOMATIC SLIDER
        ================================================ */

        startSlider();

    }


    /* =====================================================
       HERO MOUSE PARALLAX
    ===================================================== */

    if (
        heroVisual &&
        window.innerWidth > 900
    ) {


        const emergencyCard =
            document.querySelector(
                ".emergency-card"
            );


        heroVisual.addEventListener(
            "mousemove",
            event => {

                if (!emergencyCard) {

                    return;

                }


                const rect =
                    heroVisual
                        .getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const moveX =
                    (x -
                        rect.width / 2) /
                    45;


                const moveY =
                    (y -
                        rect.height / 2) /
                    45;


                /*
                 * Only subtle movement
                 */

                emergencyCard.style.transform =
                    `translate(${moveX}px, ${moveY}px)`;

            }
        );


        heroVisual.addEventListener(
            "mouseleave",
            () => {

                if (!emergencyCard) {

                    return;

                }


                emergencyCard.style.transform =
                    "";

            }
        );

    }


    /* =====================================================
       HERO HEADING TYPING ANIMATION
    ===================================================== */

    const textElement =
        document.getElementById(
            "animatedText"
        );


    if (textElement) {


        const text =
            "Built Around Every Second.";


        let characterIndex = 0;


        /* ================================================
           TYPE TEXT
        ================================================ */

        function typeText() {


            if (
                characterIndex <
                text.length
            ) {


                textElement.textContent +=
                    text.charAt(
                        characterIndex
                    );


                characterIndex++;


                setTimeout(
                    typeText,
                    65
                );


            } else {

                textElement.classList.add(
                    "typing-complete"
                );

            }

        }


        /* ================================================
           START TYPING
        ================================================ */

        setTimeout(
            () => {

                textElement.textContent =
                    "";

                characterIndex =
                    0;

                typeText();

            },
            500
        );

    }


    /* =====================================================
       HERO IMAGE PRELOADING
       Makes slider transitions smoother
    ===================================================== */

    const heroImages =
        document.querySelectorAll(
            ".hero-image-slide img"
        );


    heroImages.forEach(
        image => {

            const preload =
                new Image();

            preload.src =
                image.src;

        }
    );


    /* =====================================================
       ESC KEY - CLOSE MOBILE MENU
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                if (navMenu) {

                    navMenu.classList.remove(
                        "open"
                    );

                }

                if (mobileToggle) {

                    mobileToggle.classList.remove(
                        "active"
                    );

                }

            }

        }
    );


    /* =====================================================
       RESIZE HANDLING
    ===================================================== */

    window.addEventListener(
        "resize",
        () => {

            if (
                window.innerWidth <= 900 &&
                heroVisual
            ) {

                const card =
                    document.querySelector(
                        ".emergency-card"
                    );


                if (card) {

                    card.style.transform =
                        "";

                }

            }

        }
    );


});





/* =========================================================
   MARUTI MEDICARE
   ABOUT SECTION JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const aboutElements =
        document.querySelectorAll(
            ".about-left, .about-content"
        );


    const aboutObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    aboutElements.forEach(element => {

        aboutObserver.observe(element);

    });


    /* =====================================================
       COUNTER ANIMATION
    ===================================================== */

    const counters =
        document.querySelectorAll(
            ".counter"
        );


    const counterObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const counter =
                        entry.target;


                    const target =
                        Number(
                            counter.dataset.target
                        );


                    let current = 0;


                    const duration = 1800;

                    const increment =
                        target /
                        (duration / 16);


                    function updateCounter() {

                        current += increment;


                        if (current < target) {

                            counter.textContent =
                                Math.floor(current) + "+";

                            requestAnimationFrame(
                                updateCounter
                            );

                        } else {

                            counter.textContent =
                                target + "+";

                        }

                    }


                    updateCounter();


                    observer.unobserve(counter);

                });

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(counter => {

        counterObserver.observe(counter);

    });


    /* =====================================================
       IMAGE MOUSE PARALLAX
    ===================================================== */

    const imageCard =
        document.querySelector(
            ".about-image-card"
        );


    if (
        imageCard &&
        window.innerWidth > 900
    ) {

        imageCard.addEventListener(
            "mousemove",
            event => {

                const rect =
                    imageCard.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    ((y -
                        rect.height / 2) /
                        rect.height) *
                    -3;


                const rotateY =
                    ((x -
                        rect.width / 2) /
                        rect.width) *
                    3;


                imageCard.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)`;

            }
        );


        imageCard.addEventListener(
            "mouseleave",
            () => {

                imageCard.style.transform =
                    "";

            }
        );

    }


    /* =====================================================
       FEATURE CARD STAGGER
    ===================================================== */

    const featureCards =
        document.querySelectorAll(
            ".about-feature-card"
        );


    featureCards.forEach(
        (card, index) => {

            card.style.transitionDelay =
                `${index * 80}ms`;

        }
    );

});









/* =========================================================
   MARUTI MEDICARE
   SERVICES JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");


    const revealObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -60px 0px"
            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       SERVICE CARD MOUSE TILT
    ===================================================== */

    const cards =
        document.querySelectorAll(".service-card");


    if (window.innerWidth > 900) {

        cards.forEach(card => {

            card.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX - rect.left;

                    const y =
                        event.clientY - rect.top;


                    const rotateX =
                        ((y - rect.height / 2)
                        / rect.height) * -3;


                    const rotateY =
                        ((x - rect.width / 2)
                        / rect.width) * 3;


                    card.style.transform =
                        `translateY(-10px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)`;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform = "";

                }
            );

        });

    }


    /* =====================================================
       EMERGENCY CARD PULSE
    ===================================================== */

    const emergencyCard =
        document.querySelector(
            ".emergency-service-card"
        );


    if (emergencyCard) {

        setInterval(() => {

            emergencyCard.classList.toggle(
                "emergency-pulse"
            );

        }, 3000);

    }


    /* =====================================================
       SERVICE IMAGE LAZY LOAD
    ===================================================== */

    const serviceImages =
        document.querySelectorAll(
            ".service-image img"
        );


    serviceImages.forEach(image => {

        image.addEventListener(
            "load",
            () => {

                image.classList.add(
                    "image-loaded"
                );

            }
        );

    });


    /* =====================================================
       SMOOTH SERVICE ANCHOR
    ===================================================== */

    document.querySelectorAll(
        'a[href="#services"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const section =
                    document.getElementById(
                        "services"
                    );

                if (!section) return;

                event.preventDefault();

                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


});






/* =========================================================
   MARUTI MEDICARE
   PREMIUM GALLERY JAVASCRIPT
   ========================================================= */


/* =========================================================
   GALLERY ELEMENTS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const galleryCards =
        document.querySelectorAll(".gallery-card");

    const lightbox =
        document.querySelector(".gallery-lightbox");

    const lightboxImage =
        document.querySelector(".lightbox-content img");

    const closeButton =
        document.querySelector(".lightbox-close");

    const prevButton =
        document.querySelector(".lightbox-prev");

    const nextButton =
        document.querySelector(".lightbox-next");

    const counter =
        document.querySelector(".lightbox-counter");


    /* =====================================================
       CHECK ELEMENTS
       ===================================================== */

    if (!galleryCards.length || !lightbox) {
        return;
    }


    /* =====================================================
       COLLECT ORIGINAL IMAGES
       ===================================================== */

    const images = [];

    galleryCards.forEach((card) => {

        const image =
            card.querySelector("img");

        if (!image) return;

        images.push({
            src: image.src,
            alt: image.alt || "Maruti Medicare Gallery"
        });

    });


    /* =====================================================
       REMOVE DUPLICATE IMAGES
       ===================================================== */

    const uniqueImages = [];

    const imageSources = new Set();

    images.forEach((image) => {

        if (!imageSources.has(image.src)) {

            imageSources.add(image.src);

            uniqueImages.push(image);

        }

    });


    /* =====================================================
       LIGHTBOX STATE
       ===================================================== */

    let currentIndex = 0;

    let touchStartX = 0;
    let touchEndX = 0;


    /* =====================================================
       OPEN LIGHTBOX
       ===================================================== */

    function openLightbox(index) {

        if (!uniqueImages.length) return;

        currentIndex = index;

        updateLightbox();

        lightbox.classList.add("active");

        document.body.classList.add("gallery-lightbox-open");

        document.body.style.overflow = "hidden";

    }


    /* =====================================================
       CLOSE LIGHTBOX
       ===================================================== */

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.classList.remove(
            "gallery-lightbox-open"
        );

        document.body.style.overflow = "";

    }


    /* =====================================================
       UPDATE LIGHTBOX
       ===================================================== */

    function updateLightbox() {

        const image =
            uniqueImages[currentIndex];

        if (!image) return;


        /* IMAGE */

        lightboxImage.src =
            image.src;

        lightboxImage.alt =
            image.alt;


        /* COUNTER */

        if (counter) {

            const current =
                String(currentIndex + 1)
                    .padStart(2, "0");

            const total =
                String(uniqueImages.length)
                    .padStart(2, "0");

            counter.textContent =
                `${current} / ${total}`;

        }


        /* IMAGE ANIMATION */

        lightboxImage.style.animation = "none";

        requestAnimationFrame(() => {

            lightboxImage.style.animation =
                "galleryLightboxImage 0.45s ease";

        });

    }


    /* =====================================================
       NEXT IMAGE
       ===================================================== */

    function nextImage() {

        currentIndex++;

        if (
            currentIndex >=
            uniqueImages.length
        ) {

            currentIndex = 0;

        }

        updateLightbox();

    }


    /* =====================================================
       PREVIOUS IMAGE
       ===================================================== */

    function previousImage() {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex =
                uniqueImages.length - 1;

        }

        updateLightbox();

    }


    /* =====================================================
       IMAGE CLICK
       ===================================================== */

    galleryCards.forEach((card, index) => {

        card.addEventListener("click", () => {

            /*
             * Find the image inside this card
             */

            const image =
                card.querySelector("img");

            if (!image) return;


            /*
             * Find matching image
             */

            const foundIndex =
                uniqueImages.findIndex(
                    item =>
                        item.src === image.src
                );


            if (foundIndex !== -1) {

                openLightbox(foundIndex);

            }

        });

    });


    /* =====================================================
       CLOSE BUTTON
       ===================================================== */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeLightbox
        );

    }


    /* =====================================================
       NEXT BUTTON
       ===================================================== */

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                nextImage();

            }
        );

    }


    /* =====================================================
       PREVIOUS BUTTON
       ===================================================== */

    if (prevButton) {

        prevButton.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                previousImage();

            }
        );

    }


    /* =====================================================
       CLICK OUTSIDE IMAGE
       ===================================================== */

    lightbox.addEventListener(
        "click",
        (event) => {

            if (
                event.target === lightbox
            ) {

                closeLightbox();

            }

        }
    );


    /* =====================================================
       KEYBOARD CONTROLS
       ===================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                !lightbox.classList.contains(
                    "active"
                )
            ) {
                return;
            }


            /* ESC */

            if (event.key === "Escape") {

                closeLightbox();

            }


            /* NEXT */

            if (event.key === "ArrowRight") {

                nextImage();

            }


            /* PREVIOUS */

            if (event.key === "ArrowLeft") {

                previousImage();

            }

        }
    );


    /* =====================================================
       MOBILE TOUCH SWIPE
       ===================================================== */

    lightbox.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        {
            passive: true
        }
    );


    lightbox.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0].screenX;

            handleSwipe();

        },
        {
            passive: true
        }
    );


    function handleSwipe() {

        const swipeDistance =
            touchEndX - touchStartX;


        /*
         * Swipe Left
         */

        if (swipeDistance < -50) {

            nextImage();

        }


        /*
         * Swipe Right
         */

        if (swipeDistance > 50) {

            previousImage();

        }

    }


    /* =====================================================
       PREVENT IMAGE DRAG
       ===================================================== */

    if (lightboxImage) {

        lightboxImage.addEventListener(
            "dragstart",
            (event) => {

                event.preventDefault();

            }
        );

    }


    /* =====================================================
       PRELOAD IMAGES
       ===================================================== */

    uniqueImages.forEach((image) => {

        const preload =
            new Image();

        preload.src =
            image.src;

    });


    /* =====================================================
       GALLERY AUTO SCROLL
       ===================================================== */

    const galleryScroll =
        document.querySelector(".gallery-scroll");

    const galleryTrack =
        document.querySelector(".gallery-track");


    if (
        galleryScroll &&
        galleryTrack
    ) {

        /*
         * Pause animation while
         * mouse is inside gallery
         */

        galleryScroll.addEventListener(
            "mouseenter",
            () => {

                galleryTrack.style
                    .animationPlayState =
                    "paused";

            }
        );


        /*
         * Resume animation
         */

        galleryScroll.addEventListener(
            "mouseleave",
            () => {

                galleryTrack.style
                    .animationPlayState =
                    "running";

            }
        );

    }


    /* =====================================================
       VISIBILITY API
       ===================================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (!galleryTrack) return;


            if (
                document.hidden
            ) {

                galleryTrack.style
                    .animationPlayState =
                    "paused";

            } else {

                galleryTrack.style
                    .animationPlayState =
                    "running";

            }

        }
    );


    /* =====================================================
       LIGHTBOX OPEN
       PAUSE GALLERY
       ===================================================== */

    const observer =
        new MutationObserver(() => {

            if (!galleryTrack) return;


            if (
                lightbox.classList.contains(
                    "active"
                )
            ) {

                galleryTrack.style
                    .animationPlayState =
                    "paused";

            } else {

                galleryTrack.style
                    .animationPlayState =
                    "running";

            }

        });


    observer.observe(
        lightbox,
        {
            attributes: true,
            attributeFilter: ["class"]
        }
    );


    /* =====================================================
       ADD ACCESSIBILITY
       ===================================================== */

    galleryCards.forEach((card) => {

        card.setAttribute(
            "tabindex",
            "0"
        );


        card.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    card.click();

                }

            }
        );

    });


    /* =====================================================
       INITIAL STATE
       ===================================================== */

    console.log(
        `Maruti Medicare Gallery Loaded: ${uniqueImages.length} images`
    );

});





/* =========================================================
   MARUTI MEDICARE
   PREMIUM RATE CARD JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements =
        document.querySelectorAll(".reveal-rate");

    const rateTable =
        document.querySelector(".premium-rate-table");


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "rate-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       TABLE OBSERVER
    ===================================================== */

    if (rateTable) {

        const tableObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            rateTable.classList.add(
                                "rate-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


        tableObserver.observe(rateTable);

    }


    /* =====================================================
       PRICE HOVER MICRO INTERACTION
    ===================================================== */

    const rows =
        document.querySelectorAll(".rate-row");


    rows.forEach(row => {

        row.addEventListener(
            "mouseenter",
            () => {

                rows.forEach(otherRow => {

                    if (otherRow !== row) {

                        otherRow.style.opacity =
                            "0.65";

                    }

                });

            }
        );


        row.addEventListener(
            "mouseleave",
            () => {

                rows.forEach(otherRow => {

                    otherRow.style.opacity =
                        "";

                });

            }
        );

    });


    /* =====================================================
       REDUCE MOTION SUPPORT
    ===================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (reducedMotion.matches) {

        document
            .querySelectorAll(
                ".rate-orb, .reveal-rate, .rate-row"
            )
            .forEach(element => {

                element.style.animation =
                    "none";

                element.style.transition =
                    "none";

                element.style.opacity =
                    "1";

                element.style.transform =
                    "none";

            });

    }

});
/* =========================================================
   MARUTI MEDICARE
   PREMIUM CONTACT & BOOKING JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".contact-information, .booking-card"
    );


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });



    /* =====================================================
       FORM
    ===================================================== */

    const bookingForm =
        document.getElementById("bookingForm");

    const bookingSuccess =
        document.getElementById("bookingSuccess");

    const closeSuccess =
        document.getElementById("closeSuccess");


    if (bookingForm) {

        bookingForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document.getElementById("fullName").value.trim();

                const phone =
                    document.getElementById("phone").value.trim();

                const service =
                    document.getElementById("service").value;


                /* =========================================
                   VALIDATION
                ========================================= */

                if (!name) {

                    showFormError(
                        "Please enter your full name."
                    );

                    return;

                }


                if (!phone) {

                    showFormError(
                        "Please enter your phone number."
                    );

                    return;

                }


                if (!/^[0-9+\-\s()]{10,18}$/.test(phone)) {

                    showFormError(
                        "Please enter a valid phone number."
                    );

                    return;

                }


                if (!service) {

                    showFormError(
                        "Please select a required service."
                    );

                    return;

                }


                /* =========================================
                   BUTTON LOADING
                ========================================= */

                const submitButton =
                    bookingForm.querySelector(
                        ".booking-submit"
                    );


                const originalHTML =
                    submitButton.innerHTML;


                submitButton.disabled = true;


                submitButton.innerHTML = `
                    <span class="submit-icon">
                        <i class="fa-solid fa-spinner fa-spin"></i>
                    </span>

                    <span>
                        Processing Inquiry...
                    </span>
                `;


                /* =========================================
                   DEMO SUBMISSION
                   
                   Replace this timeout with your
                   backend/API/email request.
                ========================================= */

                setTimeout(() => {

                    submitButton.disabled = false;

                    submitButton.innerHTML =
                        originalHTML;


                    bookingForm.reset();

                    bookingSuccess.classList.add("show");


                }, 1200);

            }
        );

    }



    /* =====================================================
       CLOSE SUCCESS
    ===================================================== */

    if (closeSuccess) {

        closeSuccess.addEventListener(
            "click",
            () => {

                bookingSuccess.classList.remove("show");

            }
        );

    }



    /* =====================================================
       FORM ERROR
    ===================================================== */

    function showFormError(message) {

        let error =
            document.querySelector(".booking-form-error");


        if (!error) {

            error =
                document.createElement("div");

            error.className =
                "booking-form-error";


            bookingForm.prepend(error);

        }


        error.innerHTML = `
            <i class="fa-solid fa-circle-exclamation"></i>
            ${message}
        `;


        error.style.cssText = `
            padding: 12px 15px;
            margin-bottom: 18px;
            border-radius: 10px;
            background: rgba(239,68,68,.08);
            border: 1px solid rgba(239,68,68,.22);
            color: #ff8f8f;
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 8px;
        `;


        setTimeout(() => {

            error.remove();

        }, 3500);

    }



    /* =====================================================
       INPUT FOCUS ANIMATION
    ===================================================== */

    const inputs =
        document.querySelectorAll(
            ".input-wrapper input, " +
            ".input-wrapper select, " +
            ".input-wrapper textarea"
        );


    inputs.forEach(input => {

        input.addEventListener(
            "focus",
            () => {

                input
                    .closest(".form-group")
                    ?.classList.add("focused");

            }
        );


        input.addEventListener(
            "blur",
            () => {

                input
                    .closest(".form-group")
                    ?.classList.remove("focused");

            }
        );

    });



    /* =====================================================
       PHONE NUMBER CLEANING
    ===================================================== */

    const phoneInput =
        document.getElementById("phone");


    if (phoneInput) {

        phoneInput.addEventListener(
            "input",
            () => {

                phoneInput.value =
                    phoneInput.value.replace(
                        /[^0-9+\-\s()]/g,
                        ""
                    );

            }
        );

    }


});



/* =========================================================
   PREMIUM FOOTER JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* Dynamic Year */

    const year = document.getElementById("footerYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* Footer CTA magnetic effect */

    const ctaButton =
        document.querySelector(".footer-cta-btn");

    if (ctaButton && window.innerWidth > 900) {

        ctaButton.addEventListener("mousemove", (e) => {

            const rect =
                ctaButton.getBoundingClientRect();

            const x =
                e.clientX - rect.left - rect.width / 2;

            const y =
                e.clientY - rect.top - rect.height / 2;

            ctaButton.style.transform =
                `translate(${x * .08}px, ${y * .08}px)`;

        });


        ctaButton.addEventListener("mouseleave", () => {

            ctaButton.style.transform = "";

        });

    }


    /* Footer links smooth scroll */

    document
        .querySelectorAll('.premium-footer a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", function (e) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });


    /* Reveal animation */

    const footerItems =
        document.querySelectorAll(
            ".footer-brand, .footer-column, .footer-cta"
        );


    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "footer-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: .12
            }
        );


    footerItems.forEach(item => {

        item.classList.add("footer-hidden");

        observer.observe(item);

    });

});













/* =========================================================
   PREMIUM GALLERY + LIGHTBOX
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const cards = Array.from(
        document.querySelectorAll(".gallery-card")
    );

    const dots = Array.from(
        document.querySelectorAll(".gallery-dot")
    );

    const prevBtn =
        document.querySelector(".gallery-prev");

    const nextBtn =
        document.querySelector(".gallery-next");

    const lightbox =
        document.getElementById("galleryLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxTitle =
        document.getElementById("lightboxTitle");

    const lightboxCounter =
        document.getElementById("lightboxCounter");

    const lightboxClose =
        document.getElementById("lightboxClose");

    const lightboxPrev =
        document.getElementById("lightboxPrev");

    const lightboxNext =
        document.getElementById("lightboxNext");

    const loader =
        document.querySelector(".lightbox-loader");


    let currentIndex = 0;


    /* =====================================================
       GET IMAGE DATA
    ===================================================== */

    const galleryData = cards.map(card => {

        return {
            image: card.dataset.image,
            title: card.dataset.title
        };

    });


    /* =====================================================
       UPDATE ACTIVE CARD
    ===================================================== */

    function updateGallery(index) {

        currentIndex =
            (index + cards.length) % cards.length;


        cards.forEach((card, i) => {

            card.classList.toggle(
                "gallery-card-active",
                i === currentIndex
            );

        });


        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentIndex
            );

        });


        /* MOBILE SLIDE */

        if (window.innerWidth <= 750) {

            const activeCard =
                cards[currentIndex];

            if (activeCard) {

                activeCard.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center"
                });

            }

        }

    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(index) {

        currentIndex =
            (index + galleryData.length)
            % galleryData.length;


        const item =
            galleryData[currentIndex];


        loader.classList.add("loading");


        lightboxImage.style.opacity = "0";


        lightboxImage.src =
            item.image;

        lightboxImage.alt =
            item.title;


        lightboxTitle.textContent =
            item.title;


        lightboxCounter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(galleryData.length).padStart(2, "0")}`;


        lightbox.classList.add("active");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "lightbox-open"
        );


        lightboxImage.onload = () => {

            loader.classList.remove(
                "loading"
            );

            lightboxImage.style.opacity =
                "1";

        };

    }


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeLightbox() {

        lightbox.classList.remove(
            "active"
        );

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "lightbox-open"
        );

    }


    /* =====================================================
       NEXT IMAGE
    ===================================================== */

    function nextImage() {

        currentIndex =
            (currentIndex + 1)
            % galleryData.length;

        openLightbox(currentIndex);

        updateGallery(currentIndex);

    }


    /* =====================================================
       PREVIOUS IMAGE
    ===================================================== */

    function previousImage() {

        currentIndex =
            (currentIndex - 1 + galleryData.length)
            % galleryData.length;

        openLightbox(currentIndex);

        updateGallery(currentIndex);

    }


    /* =====================================================
       CLICK ANY CARD
    ===================================================== */

    cards.forEach((card, index) => {

        card.addEventListener(
            "click",
            (event) => {

                /*
                 Prevent duplicate click when
                 expand button itself is clicked.
                */

                event.stopPropagation();

                openLightbox(index);

                updateGallery(index);

            }
        );

    });


    /* =====================================================
       EXPAND BUTTON
    ===================================================== */

    cards.forEach((card, index) => {

        const expand =
            card.querySelector(
                ".gallery-expand"
            );


        if (expand) {

            expand.addEventListener(
                "click",
                (event) => {

                    event.stopPropagation();

                    openLightbox(index);

                    updateGallery(index);

                }
            );

        }

    });


    /* =====================================================
       GALLERY PREVIOUS
    ===================================================== */

    if (prevBtn) {

        prevBtn.addEventListener(
            "click",
            () => {

                updateGallery(
                    currentIndex - 1
                );

            }
        );

    }


    /* =====================================================
       GALLERY NEXT
    ===================================================== */

    if (nextBtn) {

        nextBtn.addEventListener(
            "click",
            () => {

                updateGallery(
                    currentIndex + 1
                );

            }
        );

    }


    /* =====================================================
       DOT NAVIGATION
    ===================================================== */

    dots.forEach((dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                updateGallery(index);

            }
        );

    });


    /* =====================================================
       LIGHTBOX PREVIOUS
    ===================================================== */

    lightboxPrev.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            previousImage();

        }
    );


    /* =====================================================
       LIGHTBOX NEXT
    ===================================================== */

    lightboxNext.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            nextImage();

        }
    );


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );


    /* =====================================================
       BACKDROP CLICK
    ===================================================== */

    document
        .querySelector(".lightbox-backdrop")
        .addEventListener(
            "click",
            closeLightbox
        );


    /* =====================================================
       KEYBOARD CONTROLS
    ===================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                !lightbox.classList.contains(
                    "active"
                )
            ) {
                return;
            }


            if (event.key === "Escape") {

                closeLightbox();

            }


            if (event.key === "ArrowRight") {

                nextImage();

            }


            if (event.key === "ArrowLeft") {

                previousImage();

            }

        }
    );


    /* =====================================================
       INITIAL STATE
    ===================================================== */

    updateGallery(1);

});
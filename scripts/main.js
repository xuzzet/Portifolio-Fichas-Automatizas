const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initializeNavigation() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector(".nav-toggle");
    const navigation = document.querySelector(".site-nav");

    if (!header || !toggle || !navigation) return;

    const closeMenu = () => {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
        navigation.classList.remove("is-open");
        document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        navigation.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) closeMenu();
    });

    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

function initializeReveals() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    elements.forEach((element) => {
        const delay = element.dataset.delay;
        if (delay) element.style.setProperty("--reveal-delay", `${delay}ms`);
    });

    if (reducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

    elements.forEach((element) => observer.observe(element));
}

function initializeTabs() {
    document.querySelectorAll("[data-tabs]").forEach((tabGroup) => {
        const tabs = [...tabGroup.querySelectorAll("[role='tab']")];
        const panels = [...tabGroup.querySelectorAll("[role='tabpanel']")];
        const readout = tabGroup.querySelector("[data-tab-readout]");

        tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => {
                tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
                panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
                if (readout) readout.textContent = `SCREEN ${String(index + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
                if (window.lucide) window.lucide.createIcons();
            });

            tab.addEventListener("keydown", (event) => {
                if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                event.preventDefault();
                const direction = event.key === 'ArrowRight' ? 1 : -1;
                tabs[(index + direction + tabs.length) % tabs.length].focus();
            });
        });
    });
}

function initializeTilt() {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    document.querySelectorAll("[data-tilt]").forEach((element) => {
        element.addEventListener("pointermove", (event) => {
            const bounds = element.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            element.style.setProperty("--tilt-x", `${y * -3}deg`);
            element.style.setProperty("--tilt-y", `${x * 4}deg`);
        });

        element.addEventListener("pointerleave", () => {
            element.style.setProperty("--tilt-x", "0deg");
            element.style.setProperty("--tilt-y", "0deg");
        });
    });
}

function initializeSystemGrid() {
    const canvas = document.querySelector("#system-grid");
    if (!canvas || reducedMotion) return;

    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let points = [];
    let animationFrame;

    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const bounds = canvas.getBoundingClientRect();
        width = bounds.width;
        height = bounds.height;
        canvas.width = Math.floor(width * ratio);
        canvas.height = Math.floor(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = window.innerWidth < 700 ? 18 : 34;
        points = Array.from({ length: count }, (_, index) => ({
            x: (index * 137.5) % width,
            y: (index * 83.7) % height,
            speed: 0.07 + (index % 4) * 0.025,
            offset: index * 0.7
        }));
    };

    const draw = (time) => {
        context.clearRect(0, 0, width, height);
        context.strokeStyle = "rgba(73, 108, 195, 0.12)";
        context.lineWidth = 1;

        const gridSize = 72;
        for (let x = 0; x < width; x += gridSize) {
            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, height);
            context.stroke();
        }
        for (let y = 0; y < height; y += gridSize) {
            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(width, y);
            context.stroke();
        }

        points.forEach((point, index) => {
            const y = (point.y + time * point.speed) % height;
            const pulse = 1.6 + Math.sin(time * 0.0015 + point.offset) * 0.8;
            context.fillStyle = index % 7 === 0 ? "rgba(214, 169, 86, 0.55)" : "rgba(92, 116, 246, 0.48)";
            context.beginPath();
            context.arc(point.x, y, pulse, 0, Math.PI * 2);
            context.fill();

            if (index % 3 === 0) {
                context.strokeStyle = "rgba(96, 109, 185, 0.12)";
                context.beginPath();
                context.moveTo(point.x, y);
                context.lineTo(Math.min(width, point.x + 96), y);
                context.stroke();
            }
        });

        animationFrame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", () => {
        cancelAnimationFrame(animationFrame);
        if (!document.hidden) animationFrame = requestAnimationFrame(draw);
    });
}

initializeNavigation();
initializeReveals();
initializeTabs();
initializeTilt();
initializeSystemGrid();

if (window.lucide) window.lucide.createIcons({ strokeWidth: 1.7 });
// Efek navbar saat scroll
const navbar = document.querySelector(".navbar");

if (navbar) {
    const syncNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", syncNavbar, { passive: true });
    syncNavbar();
}

// Toggle menu mobile dengan ikon smooth
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    const icon = menuToggle.querySelector("i");

    const setMenuOpen = (open) => {
        navMenu.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        if (icon) {
            icon.classList.toggle("fa-bars", !open);
            icon.classList.toggle("fa-xmark", open);
        }
    };

    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setMenuOpen(!navMenu.classList.contains("active"));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            setMenuOpen(false);
        }
    });
}

// Tombol kembali ke atas
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
    window.addEventListener("scroll", () => {
        backToTopBtn.classList.toggle("show", window.scrollY > 300);
    }, { passive: true });
}

// =========================================================================
// LAYOUT TERPUSAT (NAVBAR & FOOTER) - PRAJA 21
// Cukup edit file ini di Acode jika ingin mengubah menu navigasi atau footer.
// =========================================================================
(function () {
  const path = window.location.pathname;
  const isNewsSubdir = /\/news\//.test(path);
  const prefix = isNewsSubdir ? "../" : "";
  const currentFile = path.split("/").pop() || "index.html";

  const navLinks = [
    { href: "index.html", label: "Beranda" },
    { href: "profile.html", label: "Profil & Sejarah" },
    { href: "organisasi.html", label: "Struktur" },
    { href: "berita.html", label: "Berita" },
    { href: "proker.html", label: "Program Kerja" },
    { href: "keuangan.html", label: "Keuangan" },
    { href: "#footer", label: "Kontak" }
  ];

  const navContainer = document.getElementById("site-navbar");
  if (navContainer) {
    const itemsHtml = navLinks
      .map((item) => {
        const target = item.href.startsWith("#") ? item.href : prefix + item.href;
        const isActive =
          currentFile === item.href ||
          (isNewsSubdir && item.href === "berita.html");
        return `<li><a href="${target}"${isActive ? ' class="active"' : ""}>${item.label}</a></li>`;
      })
      .join("
        ");

    navContainer.innerHTML = `
      <header class="navbar">
        <div class="container">
          <a href="${prefix}index.html" class="logo">
            <img src="${prefix}assets/logo/logo-praja21.png" alt="Logo PRAJA 21">
            <span>PRAJA 21</span>
          </a>
          <nav class="nav-menu">
            <ul>
              ${itemsHtml}
            </ul>
          </nav>
          <div class="menu-toggle">
            <i class="fa-solid fa-bars"></i>
          </div>
        </div>
      </header>
    `;
  }

  const footerContainer = document.getElementById("site-footer");
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer id="footer">
        <div class="container footer-container">
          <div class="footer-about">
            <img src="${prefix}assets/logo/logo-praja21.png" alt="Logo PRAJA 21" loading="lazy">
            <h3>PRAJA 21</h3>
            <p>
              Perkumpulan Remaja RT 02 RW 01 Dusun Krajan, Desa Munding yang menjadi wadah
              generasi muda dalam membangun kebersamaan, kepedulian sosial,
              serta semangat berkarya bagi masyarakat.
            </p>
          </div>
          <div class="footer-menu">
            <h4>Navigasi</h4>
            <a href="${prefix}index.html">Beranda</a>
            <a href="${prefix}profile.html">Profil</a>
            <a href="${prefix}organisasi.html">Struktur Organisasi</a>
            <a href="${prefix}berita.html">Berita</a>
            <a href="${prefix}proker.html">Program Kerja</a>
            <a href="${prefix}keuangan.html">Laporan Keuangan</a>
            <a href="#footer">Kontak</a>
          </div>
          <div class="footer-contact">
            <h4>Media Sosial</h4>
            <p><i class="fa-brands fa-instagram"></i> @praja.21_</p>
            <p><i class="fa-brands fa-tiktok"></i> @Praja21</p>
            <p><i class="fa-solid fa-envelope"></i> mpraja21.munding@gmail.com</p>
          </div>
        </div>
        <div class="footer-bottom">
          © 2026 PRAJA 21 | Perkumpulan Remaja RT 02 RW 01
        </div>
      </footer>
    `;
  }

  // Efek scroll & toggle menu mobile
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
  }
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
})();


document.addEventListener("DOMContentLoaded", function () {

    // HEADER
    const header = document.getElementById("header");

    if (header) {
        header.innerHTML = `
            <header class="site-header">
                <nav class="navbar">
                    <a href="index.html" class="logo">
                        DIGITAL<span>GROWTH.</span>
                    </a>

                    <button class="menu-toggle" id="menuToggle"
                        aria-label="Toggle navigation"
                        aria-expanded="false">
                        ☰
                    </button>

                    <ul class="nav-links" id="navLinks">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="portfolio.html">Portfolio</a></li>
                        <li><a href="contact.html" class="nav-cta">Let's Talk ↗</a></li>
                    </ul>
                </nav>
            </header>
        `;
    }

    // FOOTER
    const footer = document.getElementById("footer");

    if (footer) {
        footer.innerHTML = `
            <footer class="site-footer">
                <div class="footer-grid">

                    <div class="footer-about">
                        <a href="index.html" class="logo">
                            DIGITAL<span>GROWTH.</span>
                        </a>
                        <p>
                            We help ambitious businesses grow through
                            creative thinking, smart marketing and
                            powerful digital experiences.
                        </p>
                    </div>

                    <div class="footer-col">
                        <h4>Quick Links</h4>
                        <a href="index.html">Home</a>
                        <a href="about.html">About Us</a>
                        <a href="services.html">Our Services</a>
                        <a href="portfolio.html">Portfolio</a>
                        <a href="contact.html">Contact</a>
                    </div>

                    <div class="footer-col">
                        <h4>Our Services</h4>
                        <a href="services.html">SEO Services</a>
                        <a href="services.html">Google Ads</a>
                        <a href="services.html">Meta Ads</a>
                        <a href="services.html">Social Media Marketing</a>
                        <a href="services.html">Web Development</a>
                    </div>

                    <div class="footer-col">
                        <h4>Contact</h4>
                        <a href="mailto:hello@youragency.com">
                            hello@youragency.com
                        </a>
                        <a href="tel:+919876543210">
                            +91 98765 43210
                        </a>
                        <a href="contact.html">India</a>
                    </div>

                </div>

                <div class="footer-bottom">
                    <p>© ${new Date().getFullYear()} Digital Growth. All Rights Reserved.</p>
                    <p>Designed for Digital Excellence.</p>
                </div>
            </footer>
        `;
    }

    // ACTIVE NAVIGATION
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("show");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("show");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // CONTACT FORM DEMO
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const formMessage = document.getElementById("formMessage");

            formMessage.textContent =
                "Thank you! Your form is ready for backend integration.";

            contactForm.reset();
        });
    }

});

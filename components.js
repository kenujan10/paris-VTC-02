/* ============================================================
   PARIS AIRPORT TRANSFERS — Shared Components
   ============================================================ */

function injectNavbar(activePage) {
    const links = [
        { id: 'home', label: 'Home', href: 'index.html' },
        { id: 'blog', label: 'Blog', href: 'blog.html' },
        { id: 'about', label: 'About', href: 'about.html' },
        { id: 'contact', label: 'Contact', href: 'contact.html' },
    ];

    const desktopLinks = links.map(l =>
        `<a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a>`
    ).join('');

    const mobileLinks = links.map(l =>
        `<a href="${l.href}">${l.label}</a>`
    ).join('');

    const isHome = activePage === 'home';
    const headerClass = isHome ? 'transparent' : 'always-solid';

    document.body.insertAdjacentHTML('afterbegin', `
        <header id="site-header" class="${headerClass}">
            <div class="nav-inner">
               <a href="index.html" class="logo">
    <div class="logo-icon">
        <img src="images/logo.png" alt="Paris Airport Transfers Logo" class="logo-img">
    </div>
    <div class="logo-text">
        <span class="brand">Paris Airport<span>Transfers</span></span>
        <span class="tagline">Premium Transport Services</span>
    </div>
</a>
                <nav class="desktop">
    ${desktopLinks}
    <a href="https://franceairporttaxi.com/" class="nav-cta" target="_blank">
        Book Now
    </a>
</nav>
                <button class="mobile-btn" id="mobile-menu-button" aria-label="Toggle menu">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </header>
        <div class="mobile-menu" id="mobile-menu">
            ${mobileLinks}
            <a href="contact.html" class="m-cta">Book Now</a>
        </div>
    `);

    if (isHome) {
        const header = document.getElementById('site-header');
        window.addEventListener('scroll', () => {
            header.classList.toggle('solid', window.scrollY > 60);
            header.classList.toggle('transparent', window.scrollY <= 60);
        });
    }

    document.getElementById('mobile-menu-button').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('open');
    });

    document.querySelectorAll('.mobile-menu a').forEach(a => {
        a.addEventListener('click', () =>
            document.getElementById('mobile-menu').classList.remove('open')
        );
    });
}

function injectFooter() {
    document.body.insertAdjacentHTML('beforeend', `
        <footer>
            <div class="footer-inner">
                <div class="footer-top">
                    <div class="footer-brand">
                       <a href="index.html" class="logo">
    <div class="logo-icon">
        <img src="images/logo.png" alt="Paris Airport Transfers Logo" class="logo-img">
    </div>
    <div class="logo-text">
        <span class="brand">Paris Airport<span>Transfers</span></span>
        <span class="tagline">Premium Transport Services</span>
    </div>
</a>
                        <p>Providing premium taxi services in France with professional drivers and luxury vehicles for all your transportation needs.</p>
                        <div class="footer-social">
                            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div class="footer-col">
                        <h4>Services</h4>
                        <ul class="footer-links">
                            <li><a href="contact.html">Chauffeur VTC Paris</a></li>
                            <li><a href="contact.html">Private Driver VTC France</a></li>
                            <li><a href="contact.html">VIP VTC Transfer France</a></li>
                            <li><a href="contact.html">Business Airport VTC France</a></li>
                            <li><a href="contact.html">Corporate Chauffeur Paris</a></li>
                            <li><a href="contact.html">Premium Airport VTC Paris</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Quick Links</h4>
                        <ul class="footer-links">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="blog.html">Blog</a></li>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Newsletter</h4>
                        <p style="font-size:.875rem;line-height:1.6;margin-bottom:1rem;">Subscribe for special offers and travel tips about Paris transfers.</p>
                        <div class="newsletter-form">
                            <input type="email" placeholder="Your email" aria-label="Email for newsletter">
                            <button aria-label="Subscribe"><i class="fas fa-paper-plane"></i></button>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>© 2024 Paris Airport Transfers. All rights reserved. | Premium Taxi Services France</p>
                    <div class="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    `);

    document.querySelector('.newsletter-form button').addEventListener('click', () => {
        alert('✅ Thank you for subscribing!');
    });
}

function initForms() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            alert('✅ Thank you! We will contact you shortly to confirm.');
            form.reset();
        });
    });
}

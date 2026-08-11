class SiteHeader extends HTMLElement {
    connectedCallback() {
        const root = this.dataset.root || ".";

        this.innerHTML = `
            <header class="site-header" data-site-header>
                <div class="site-header__inner shell">
                    <a class="site-brand" href="${root}/index.html" aria-label="Portfólio — página inicial">
                        <img src="${root}/assets/brand-mark.svg" alt="" width="30" height="33">
                        <span>
                            <strong>Portfólio</strong>
                            <small>Desenvolvimento web</small>
                        </span>
                    </a>

                    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Abrir menu">
                        <i data-lucide="menu" aria-hidden="true"></i>
                    </button>

                    <nav class="site-nav" id="primary-navigation" aria-label="Navegação principal">
                        <a href="${root}/index.html#projetos">Projetos</a>
                        <a href="${root}/index.html#processo">Processo</a>
                        <a href="${root}/index.html#sobre">Sobre mim</a>
                        <a href="${root}/index.html#tecnologias">Tecnologias</a>
                    </nav>

                    <a class="header-cta" href="${root}/index.html#projetos">
                        Ver projetos
                        <i data-lucide="arrow-up-right" aria-hidden="true"></i>
                    </a>
                </div>
            </header>
        `;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        const root = this.dataset.root || ".";
        const year = new Date().getFullYear();

        this.innerHTML = `
            <footer class="site-footer">
                <div class="shell site-footer__top">
                    <a class="site-brand" href="${root}/index.html" aria-label="Portfólio — página inicial">
                        <img src="${root}/assets/brand-mark.svg" alt="" width="30" height="33">
                        <span>
                            <strong>Portfólio</strong>
                            <small>Projetos de desenvolvimento web</small>
                        </span>
                    </a>
                    <nav aria-label="Navegação do rodapé">
                        <a href="${root}/index.html#projetos">Projetos</a>
                        <a href="${root}/index.html#sobre">Sobre</a>
                        <a href="${root}/index.html#tecnologias">Tecnologias</a>
                    </nav>
                </div>
                <div class="shell site-footer__bottom">
                    <span>© ${year} Portfólio</span>
                    <span>Interfaces, lógica e automação em aplicações web funcionais.</span>
                </div>
            </footer>
        `;
    }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
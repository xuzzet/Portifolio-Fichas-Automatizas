class PersonaPreview extends HTMLElement {
    connectedCallback() {
        const variant = this.getAttribute("variant") || "dashboard";
        this.setAttribute("role", "img");
        this.setAttribute("aria-label", this.getLabel(variant));
        this.innerHTML = this.render(variant);
    }

    getLabel(variant) {
        const labels = {
            dashboard: "Prévia da ficha Persona RPG com atributos, habilidades e status do personagem",
            skills: "Prévia do gerenciador de habilidades da ficha Persona RPG",
            inventory: "Prévia do inventário e equipamentos da ficha Persona RPG"
        };

        return labels[variant] || labels.dashboard;
    }

    render(variant) {
        return `
            <div class="persona-ui persona-ui--${variant}">
                <div class="persona-ui__topbar">
                    <div class="persona-ui__brand">
                        <span class="persona-ui__glyph">P5</span>
                        <span>PERSONA / OS</span>
                    </div>
                    <div class="persona-ui__session">
                        <span class="status-dot"></span>
                        SESSION_071
                    </div>
                    <div class="persona-ui__window-controls" aria-hidden="true"><span></span><span></span><span></span></div>
                </div>
                <div class="persona-ui__body">
                    ${this.renderSidebar(variant)}
                    ${this.renderMain(variant)}
                    ${this.renderSummary(variant)}
                </div>
                <div class="persona-ui__statusbar">
                    <span>SYNC / ONLINE</span>
                    <span>AUTO-SAVE 14:32</span>
                    <span>v1.8.04</span>
                </div>
            </div>
        `;
    }

    renderSidebar(variant) {
        const items = [
            ["dashboard", "layout-dashboard", "Visão"],
            ["skills", "sparkles", "Skills"],
            ["inventory", "briefcase-business", "Itens"],
            ["notes", "notebook-tabs", "Notas"]
        ];

        return `
            <div class="persona-ui__sidebar">
                <div class="persona-avatar">
                    <span>YA</span>
                    <small>VII</small>
                </div>
                <div class="persona-ui__preview-nav">
                    ${items.map(([name, icon, label]) => `
                        <span class="${variant === name ? "is-active" : ""}">
                            <i data-lucide="${icon}" aria-hidden="true"></i>
                            <small>${label}</small>
                        </span>
                    `).join("")}
                </div>
                <div class="persona-ui__arcana"><strong>VII</strong><small>Chariot</small></div>
            </div>
        `;
    }

    renderMain(variant) {
        if (variant === "skills") {
            return `
                <div class="persona-ui__main">
                    <div class="persona-ui__title-row">
                        <div><small>CATÁLOGO / HABILIDADES</small><h3>Skill Matrix</h3></div>
                        <span>8 / 12 slots</span>
                    </div>
                    <div class="skill-filters"><span class="is-active">Todas</span><span>Físico</span><span>Magia</span><span>Suporte</span></div>
                    <div class="skill-table">
                        ${this.skillRow("Agi", "Fogo leve em 1 alvo", "4 SP", "fire", "#d95c54")}
                        ${this.skillRow("Tarunda", "Reduz ataque por 3 turnos", "8 SP", "shield-minus", "#8b5cf6")}
                        ${this.skillRow("Cleave", "Dano físico leve", "6% HP", "sword", "#d6a956")}
                        ${this.skillRow("Dia", "Recupera HP de 1 aliado", "3 SP", "plus", "#4dbda7")}
                    </div>
                    <div class="persona-ui__formula"><span>CUSTO TOTAL</span><strong>15 SP + 6% HP</strong><small>Atualizado automaticamente</small></div>
                </div>
            `;
        }

        if (variant === "inventory") {
            return `
                <div class="persona-ui__main">
                    <div class="persona-ui__title-row">
                        <div><small>INVENTÁRIO / LOADOUT</small><h3>Equipamentos</h3></div>
                        <span>18.4 / 30 kg</span>
                    </div>
                    <div class="equipment-layout">
                        <div class="equipment-slots">
                            ${this.equipmentSlot("swords", "Arma", "Kishido Blade", "+18 ATK")}
                            ${this.equipmentSlot("shield", "Proteção", "Guard Vest", "+12 DEF")}
                            ${this.equipmentSlot("gem", "Acessório", "Amrita Charm", "+4 LUK")}
                        </div>
                        <div class="inventory-grid" aria-hidden="true">
                            <span><i data-lucide="flask-conical"></i><small>03</small></span>
                            <span><i data-lucide="key-round"></i><small>01</small></span>
                            <span><i data-lucide="scroll-text"></i><small>04</small></span>
                            <span><i data-lucide="coins"></i><small>86</small></span>
                            <span></span><span></span><span></span><span></span>
                        </div>
                    </div>
                    <div class="persona-ui__formula"><span>BÔNUS APLICADOS</span><strong>ATK +18 · DEF +12 · LUK +4</strong><small>Recalculado pelo loadout</small></div>
                </div>
            `;
        }

        return `
            <div class="persona-ui__main">
                <div class="persona-ui__title-row">
                    <div><small>FICHA / PERSONAGEM</small><h3>Yuki Amagi</h3></div>
                    <span>LEVEL 07</span>
                </div>
                <div class="persona-ui__progress">
                    <div><span>EXP / PRÓXIMO NÍVEL</span><strong>1.840 / 2.400</strong></div>
                    <span><i style="width: 76%"></i></span>
                </div>
                <div class="persona-ui__stats">
                    ${this.stat("FOR", 12, 62)}
                    ${this.stat("MAG", 18, 86)}
                    ${this.stat("END", 14, 70)}
                    ${this.stat("AGI", 16, 78)}
                    ${this.stat("SRT", 9, 48)}
                </div>
                <div class="persona-ui__skills-compact">
                    <div><span class="skill-type skill-type--fire"><i data-lucide="flame"></i></span><strong>Agi</strong><small>4 SP</small></div>
                    <div><span class="skill-type skill-type--support"><i data-lucide="shield-minus"></i></span><strong>Tarunda</strong><small>8 SP</small></div>
                    <div><span class="skill-type skill-type--physical"><i data-lucide="sword"></i></span><strong>Cleave</strong><small>6% HP</small></div>
                </div>
            </div>
        `;
    }

    renderSummary(variant) {
        const title = variant === "inventory" ? "LOADOUT" : variant === "skills" ? "PERSONA ATIVA" : "STATUS / COMBATE";

        return `
            <div class="persona-ui__summary">
                <small>${title}</small>
                <div class="persona-ui__persona-mark">
                    <span>OR</span>
                    <i data-lucide="sparkles" aria-hidden="true"></i>
                </div>
                <div class="persona-ui__persona-name"><strong>Orpheus</strong><span>LV. 09</span></div>
                <div class="resource resource--hp"><div><span>HP</span><strong>126 / 148</strong></div><i><b style="width: 85%"></b></i></div>
                <div class="resource resource--sp"><div><span>SP</span><strong>74 / 92</strong></div><i><b style="width: 80%"></b></i></div>
                <dl class="persona-ui__calculated">
                    <div><dt>ATK</dt><dd>${variant === "inventory" ? 72 : 54}</dd></div>
                    <div><dt>DEF</dt><dd>${variant === "inventory" ? 61 : 49}</dd></div>
                    <div><dt>EVA</dt><dd>18%</dd></div>
                </dl>
                <div class="persona-ui__auto"><i data-lucide="refresh-cw"></i><span>AUTO<br><strong>CALC ON</strong></span></div>
            </div>
        `;
    }

    stat(label, value, width) {
        return `<div><span>${label}</span><strong>${String(value).padStart(2, "0")}</strong><i><b style="width: ${width}%"></b></i></div>`;
    }

    skillRow(name, description, cost, icon, color) {
        return `<div><span class="skill-row__icon" style="--skill-color: ${color}"><i data-lucide="${icon}"></i></span><strong>${name}</strong><small>${description}</small><b>${cost}</b><i data-lucide="chevron-right"></i></div>`;
    }

    equipmentSlot(icon, label, name, bonus) {
        return `<div><span><i data-lucide="${icon}"></i></span><small>${label}</small><strong>${name}</strong><b>${bonus}</b></div>`;
    }
}

customElements.define("persona-preview", PersonaPreview);
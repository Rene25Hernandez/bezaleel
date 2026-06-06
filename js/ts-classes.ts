/* ═══════════════════════════════════════════
   POO CON TYPESCRIPT — Clases para BEZALEEL
   ═══════════════════════════════════════════ */

// ─── INTERFACES ───
interface ITrabajoReparacion {
    titulo: string;
    descripcion: string;
    imagenAntes: string;
    imagenDespues: string;
}

interface IServicioData {
    icono: string;
    titulo: string;
    descripcion: string;
}

interface IInfoContacto {
    icono: string;
    titulo: string;
    texto: string;
}

interface IEstadisticaData {
    numero: string;
    etiqueta: string;
}

// ─── CLASE ABSTRACTA: Base para componentes renderizables ───
abstract class ComponenteRenderizable<T> {
    protected datos: T;

    constructor(datos: T) {
        this.datos = datos;
    }

    abstract render(): HTMLElement;
}

// ─── CLASE: Servicio (TypeScript) ───
class ServicioTS extends ComponenteRenderizable<IServicioData> {
    constructor(datos: IServicioData) {
        super(datos);
    }

    render(): HTMLElement {
        const card = document.createElement('div');
        card.classList.add('servicio-card');

        card.innerHTML = `
            <div class="icon">
                <i class="${this.datos.icono}"></i>
            </div>
            <h3>${this.datos.titulo}</h3>
            <p>${this.datos.descripcion}</p>
        `;

        return card;
    }
}

// ─── CLASE: Flip Card con TS ───
class FlipCardTS extends ComponenteRenderizable<ITrabajoReparacion> {
    constructor(datos: ITrabajoReparacion) {
        super(datos);
    }

    render(): HTMLElement {
        const container = document.createElement('div');
        container.classList.add('flip-card');

        container.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    <img src="${this.datos.imagenAntes}" alt="Antes: ${this.datos.titulo}">
                    <div class="overlay">
                        <span class="badge">Antes</span>
                        <h3>${this.datos.titulo}</h3>
                        <p>${this.datos.descripcion}</p>
                    </div>
                    <div class="flip-hint">
                        <i class="fas fa-sync-alt"></i>
                    </div>
                </div>
                <div class="flip-card-back">
                    <img src="${this.datos.imagenDespues}" alt="Después: ${this.datos.titulo}">
                    <div class="overlay">
                        <span class="badge-success">Después ✨</span>
                        <h3>${this.datos.titulo}</h3>
                        <p>¡Reparación completada!</p>
                    </div>
                    <div class="flip-hint">
                        <i class="fas fa-undo"></i>
                    </div>
                </div>
            </div>
        `;

        container.addEventListener('click', (): void => {
            container.classList.toggle('flipped');
        });

        return container;
    }
}

// ─── CLASE: Info Contacto (TypeScript) ───
class InfoContactoTS extends ComponenteRenderizable<IInfoContacto> {
    constructor(datos: IInfoContacto) {
        super(datos);
    }

    render(): HTMLElement {
        const card = document.createElement('div');
        card.classList.add('contacto-info-card');

        card.innerHTML = `
            <div class="icon-circle">
                <i class="${this.datos.icono}"></i>
            </div>
            <div>
                <h4>${this.datos.titulo}</h4>
                <p>${this.datos.texto}</p>
            </div>
        `;

        return card;
    }
}

// ─── CLASE: Estadística (TypeScript) ───
class EstadisticaTS extends ComponenteRenderizable<IEstadisticaData> {
    constructor(datos: IEstadisticaData) {
        super(datos);
    }

    render(): HTMLElement {
        const div = document.createElement('div');
        div.classList.add('stat-item');

        div.innerHTML = `
            <span class="stat-number">${this.datos.numero}</span>
            <span class="stat-label">${this.datos.etiqueta}</span>
        `;

        return div;
    }
}

// ─── CLASE GENÉRICA: Gestor de renderizado con TypeScript ───
class GestorRenderizado<T> {
    protected elementos: ComponenteRenderizable<T>[];
    protected idContenedor: string;

    constructor(idContenedor: string) {
        this.elementos = [];
        this.idContenedor = idContenedor;
    }

    agregar(elemento: ComponenteRenderizable<T>): void {
        this.elementos.push(elemento);
    }

    render(): void {
        const contenedor = document.getElementById(this.idContenedor);
        if (!contenedor) return;

        contenedor.innerHTML = '';

        this.elementos.forEach((elemento: ComponenteRenderizable<T>): void => {
            const dom = elemento.render();
            contenedor.appendChild(dom);
        });
    }
}

// ─── CLASE: Utilidades del sitio ───
class UtilidadesSitio {
    static headerScroll(): void {
        const header = document.getElementById('header');
        if (!header) return;

        window.addEventListener('scroll', (): void => {
            if (window.scrollY > 80) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    static menuMovil(): void {
        const toggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        if (!toggle || !navLinks) return;

        toggle.addEventListener('click', (): void => {
            toggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Cerrar menú al hacer click en un enlace
        navLinks.querySelectorAll('a').forEach((link): void => {
            link.addEventListener('click', (): void => {
                toggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    static validarYEnviarFormulario(): void {
        const formulario = document.getElementById('contactoForm') as HTMLFormElement | null;
        if (!formulario) return;

        formulario.addEventListener('submit', (e: Event): void => {
            e.preventDefault();

            const nombre = (formulario.querySelector('#nombre') as HTMLInputElement).value.trim();
            const email = (formulario.querySelector('#email') as HTMLInputElement).value.trim();
            const mensaje = (formulario.querySelector('#mensaje') as HTMLTextAreaElement).value.trim();

            if (nombre.length < 2) {
                alert('El nombre debe tener al menos 2 caracteres.');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Ingresa un correo electrónico válido.');
                return;
            }

            if (mensaje.length < 10) {
                alert('El mensaje debe tener al menos 10 caracteres.');
                return;
            }

            alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado. Te contactaremos pronto.`);
            formulario.reset();
        });
    }

    static iniciar(): void {
        this.headerScroll();
        this.menuMovil();
        this.validarYEnviarFormulario();
    }
}
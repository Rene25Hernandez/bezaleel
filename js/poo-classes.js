/* ═══════════════════════════════════════════
   POO CON JAVASCRIPT — Clases del sitio BEZALEEL
   ═══════════════════════════════════════════ */

// ─── CLASE BASE: Componente del sitio ───
class ComponenteSitio {
    constructor(id, tipo) {
        this.id = id;
        this.tipo = tipo;
        this.elemento = document.getElementById(id);
    }

    render() {
        console.log(`Renderizando componente: ${this.tipo}`);
    }

    agregarAlDOM(padre) {
        if (this.elemento) {
            padre.appendChild(this.elemento);
        }
    }
}

// ─── CLASE: Servicio ───
class Servicio extends ComponenteSitio {
    constructor(icono, titulo, descripcion) {
        super('', 'servicio');
        this.icono = icono;
        this.titulo = titulo;
        this.descripcion = descripcion;
    }

    render() {
        const card = document.createElement('div');
        card.classList.add('servicio-card');

        card.innerHTML = `
            <div class="icon">
                <i class="${this.icono}"></i>
            </div>
            <h3>${this.titulo}</h3>
            <p>${this.descripcion}</p>
        `;

        return card;
    }
}

// ─── CLASE: Gestión de Servicios ───
class GestorServicios extends ComponenteSitio {
    constructor(idContenedor) {
        super(idContenedor, 'gestor-servicios');
        this.servicios = [];
    }

    agregarServicio(servicio) {
        this.servicios.push(servicio);
    }

    render() {
        const contenedor = document.getElementById(this.id);
        if (!contenedor) return;

        contenedor.innerHTML = '';

        this.servicios.forEach((servicio) => {
            const card = servicio.render();
            contenedor.appendChild(card);
        });
    }
}

// ─── CLASE: Información de Contacto ───
class InfoContacto {
    constructor(icono, titulo, texto) {
        this.icono = icono;
        this.titulo = titulo;
        this.texto = texto;
    }

    render() {
        const card = document.createElement('div');
        card.classList.add('contacto-info-card');

        card.innerHTML = `
            <div class="icon-circle">
                <i class="${this.icono}"></i>
            </div>
            <div>
                <h4>${this.titulo}</h4>
                <p>${this.texto}</p>
            </div>
        `;

        return card;
    }
}

// ─── CLASE: Gestor de Contacto ───
class GestorContacto {
    constructor(idContenedor) {
        this.contenedor = document.getElementById(idContenedor);
        this.infoItems = [];
    }

    agregarInfo(info) {
        this.infoItems.push(info);
    }

    render() {
        if (!this.contenedor) return;

        this.contenedor.innerHTML = '';

        this.infoItems.forEach((item) => {
            const card = item.render();
            this.contenedor.appendChild(card);
        });
    }
}

// ─── CLASE: Estadísticas ───
class Estadistica {
    constructor(numero, etiqueta) {
        this.numero = numero;
        this.etiqueta = etiqueta;
    }

    render() {
        const div = document.createElement('div');
        div.classList.add('stat-item');

        div.innerHTML = `
            <span class="stat-number">${this.numero}</span>
            <span class="stat-label">${this.etiqueta}</span>
        `;

        return div;
    }
}

// ─── CLASE: Validador de Formulario ───
class ValidadorFormulario {
    constructor(formulario) {
        this.formulario = formulario;
        this.errores = [];
    }

    validar() {
        this.errores = [];
        const nombre = this.formulario.nombre.value.trim();
        const email = this.formulario.email.value.trim();
        const mensaje = this.formulario.mensaje.value.trim();

        if (nombre.length < 2) {
            this.errores.push('El nombre debe tener al menos 2 caracteres.');
        }

        if (!this.esEmailValido(email)) {
            this.errores.push('Ingresa un correo electrónico válido.');
        }

        if (mensaje.length < 10) {
            this.errores.push('El mensaje debe tener al menos 10 caracteres.');
        }

        return this.errores.length === 0;
    }

    esEmailValido(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    mostrarErrores() {
        alert(this.errores.join('\n'));
    }
}
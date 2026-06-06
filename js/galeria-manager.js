/* ═══════════════════════════════════════════
   GESTOR DE GALERÍA — POO con JavaScript
   ═══════════════════════════════════════════ */

// ─── CLASE: Trabajo de reparación ───
class TrabajoReparacion {
    constructor(titulo, descripcion, imagenAntes, imagenDespues) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.imagenAntes = imagenAntes;
        this.imagenDespues = imagenDespues;
    }
}

// ─── CLASE: Flip Card (galería) ───
class FlipCard {
    constructor(trabajo) {
        this.trabajo = trabajo;
    }

    render() {
        const container = document.createElement('div');
        container.classList.add('flip-card');

        container.innerHTML = `
            <div class="flip-card-inner">
                <!-- FRENTE — ANTES -->
                <div class="flip-card-front">
                    <img src="${this.trabajo.imagenAntes}" alt="Antes: ${this.trabajo.titulo}">
                    <div class="overlay">
                        <span class="badge">Antes</span>
                        <h3>${this.trabajo.titulo}</h3>
                        <p>${this.trabajo.descripcion}</p>
                    </div>
                    <div class="flip-hint">
                        <i class="fas fa-sync-alt"></i>
                    </div>
                </div>

                <!-- REVERSO — DESPUÉS -->
                <div class="flip-card-back">
                    <img src="${this.trabajo.imagenDespues}" alt="Después: ${this.trabajo.titulo}">
                    <div class="overlay">
                        <span class="badge-success">Después ✨</span>
                        <h3>${this.trabajo.titulo}</h3>
                        <p>¡Reparación completada!</p>
                    </div>
                    <div class="flip-hint">
                        <i class="fas fa-undo"></i>
                    </div>
                </div>
            </div>
        `;

        // Evento de click para girar
        container.addEventListener('click', () => {
            container.classList.toggle('flipped');
        });

        return container;
    }
}

// ─── CLASE: Gestor de Galería ───
class GestorGaleria {
    constructor(idContenedor) {
        this.contenedor = document.getElementById(idContenedor);
        this.trabajos = [];
    }

    agregarTrabajo(trabajo) {
        this.trabajos.push(trabajo);
    }

    render() {
        if (!this.contenedor) return;

        this.contenedor.innerHTML = '';

        this.trabajos.forEach((trabajo) => {
            const flipCard = new FlipCard(trabajo);
            const card = flipCard.render();
            this.contenedor.appendChild(card);
        });
    }
}
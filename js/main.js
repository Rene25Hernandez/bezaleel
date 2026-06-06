/* ═══════════════════════════════════════════
   MAIN.JS — Inicialización del sitio BEZALEEL
   Usa POO con JS y POO con TypeScript compilado
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ══════════════════════════════════════════
    //  1. SERVICIOS — Usando POO con JavaScript
    // ══════════════════════════════════════════

    const gestorServicios = new GestorServicios('serviciosGrid');

    gestorServicios.agregarServicio(
        new Servicio('fas fa-tools', 'Reparación de Suelas',
            'Reemplazo y reparación de suelas de todo tipo de calzado con materiales de primera.')
    );
    gestorServicios.agregarServicio(
        new Servicio('fas fa-paint-brush', 'Pintura y Restauración',
            'Devolvemos el color original a tus zapatos con técnicas profesionales de tintura.')
    );
    gestorServicios.agregarServicio(
        new Servicio('fas fa-shoe-prints', 'Cambio de Plantillas',
            'Plantillas ergonómicas para mayor comodidad y soporte en cada paso.')
    );
    gestorServicios.agregarServicio(
        new Servicio('fas fa-compress-arrows-alt', 'Ajuste de Talla',
            'Modificamos el calzado para un ajuste perfecto a tu pie.')
    );
    gestorServicios.agregarServicio(
        new Servicio('fas fa-bolt', 'Reparación Express',
            'Servicio rápido para urgencias. Tu calzado listo en el mismo día.')
    );
    gestorServicios.agregarServicio(
        new Servicio('fas fa-gem', 'Tratamiento Premium',
            'Limpieza profunda, hidratación y protección para calzado de lujo.')
    );

    gestorServicios.render();

    // ══════════════════════════════════════════
    //  2. GALERÍA — Usando POO con JavaScript
    // ══════════════════════════════════════════

    const gestorGaleria = new GestorGaleria('galeriaGrid');

    // Imágenes de ejemplo (reemplaza con tus fotos reales)
    const trabajosJS = [
        new TrabajoReparacion(
            'Bota de Cuero Clásica',
            'Suela desgastada y cuero resecado',
            'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
        ),
        new TrabajoReparacion(
            'Zapato Formal Oxford',
            'Talón dañado y rasgaduras en la punta',
            'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600',
            'https://images.unsplash.com/photo-1616406432452-07bc59317528?w=600'
        ),
        new TrabajoReparacion(
            'Zapatilla Deportiva',
            'Suela despegada y tela deteriorada',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
        )
    ];

    trabajosJS.forEach((trabajo) => {
        gestorGaleria.agregarTrabajo(trabajo);
    });

    gestorGaleria.render();

    // ══════════════════════════════════════════
    //  3. CONTACTO — Usando POO con JavaScript
    // ══════════════════════════════════════════

    const gestorContacto = new GestorContacto('contactoInfo');

    gestorContacto.agregarInfo(
        new InfoContacto('fas fa-map-marker-alt', 'Dirección',
            'Calle Principal #123, Col. Centro, Ciudad')
    );
    gestorContacto.agregarInfo(
        new InfoContacto('fas fa-phone-alt', 'Teléfono',
            '+52 (123) 456-7890')
    );
    gestorContacto.agregarInfo(
        new InfoContacto('fas fa-clock', 'Horario',
            'Lun - Vie: 9:00 - 19:00\nSáb: 9:00 - 14:00')
    );
    gestorContacto.agregarInfo(
        new InfoContacto('fas fa-envelope', 'Email',
            'contacto@bezaleel.com')
    );

    gestorContacto.render();

    // ══════════════════════════════════════════
    //  4. ESTADÍSTICAS — Usando TypeScript compilado
    // ══════════════════════════════════════════

    const gestorStats = new GestorRenderizado('statsRow');

    gestorStats.agregar(new EstadisticaTS({
        numero: '15+',
        etiqueta: 'Años de Experiencia'
    }));
    gestorStats.agregar(new EstadisticaTS({
        numero: '5K+',
        etiqueta: 'Zapatos Reparados'
    }));
    gestorStats.agregar(new EstadisticaTS({
        numero: '98%',
        etiqueta: 'Clientes Satisfechos'
    }));

    gestorStats.render();

    // ══════════════════════════════════════════
    //  5. GALERÍA ADICIONAL — Usando TypeScript compilado
    //     (demostramos TS con la misma galería)
    // ══════════════════════════════════════════

    // Nota: Para no duplicar, aquí podrías añadir más cards con TS
    // Si quieres más trabajos, descomenta:
    /*
    const gestorGaleriaTS = new GestorRenderizado('galeriaGrid');
    gestorGaleriaTS.agregar(new FlipCardTS({
        titulo: 'Botín Artesanal',
        descripcion: 'Restauración completa de cuero y costuras',
        imagenAntes: 'ruta-imagen-antes-4.jpg',
        imagenDespues: 'ruta-imagen-despues-4.jpg'
    }));
    gestorGaleriaTS.render();
    */

    // ══════════════════════════════════════════
    //  6. UTILIDADES — Usando TypeScript compilado
    // ══════════════════════════════════════════

    UtilidadesSitio.iniciar();

    // ══════════════════════════════════════════
    //  7. ANIMACIÓN DE SCROLL REVEAL
    // ══════════════════════════════════════════

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.servicio-card, .flip-card, .contacto-info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Clase para animación
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    console.log('👞 BEZALEEL — Sitio web cargado exitosamente');
});
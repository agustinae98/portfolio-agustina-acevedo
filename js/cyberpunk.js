/* =====================================================================
   Efectos del tema cyberpunk
   1. Cursor de neón (solo con mouse, no en celulares)
   2. Texto que se escribe solo debajo del nombre
   3. Glitch en los títulos al pasar el mouse y al aparecer en pantalla
   ===================================================================== */
(function () {
    var menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Cursor de neón ---------- */
    if (window.matchMedia('(pointer: fine)').matches && !menosMovimiento) {
        var punto = document.createElement('div');
        var aro = document.createElement('div');
        punto.className = 'cursor-punto';
        aro.className = 'cursor-aro';
        document.body.appendChild(aro);
        document.body.appendChild(punto);
        document.documentElement.classList.add('con-cursor-neon');

        var mx = -100, my = -100, ax = -100, ay = -100;
        document.addEventListener('mousemove', function (e) {
            mx = e.clientX; my = e.clientY;
            punto.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
        });
        (function seguir() {
            ax += (mx - ax) * 0.18;
            ay += (my - ay) * 0.18;
            aro.style.transform = 'translate(' + ax + 'px,' + ay + 'px)';
            requestAnimationFrame(seguir);
        })();
        // Sobre links, botones y campos el aro se agranda y se pone rosa
        var interactivo = 'a, button, input, textarea, .boxes, label';
        document.addEventListener('mouseover', function (e) {
            if (e.target.closest(interactivo)) aro.classList.add('activo');
        });
        document.addEventListener('mouseout', function (e) {
            if (e.target.closest(interactivo)) aro.classList.remove('activo');
        });
        document.addEventListener('mousedown', function () { aro.classList.add('click'); });
        document.addEventListener('mouseup', function () { aro.classList.remove('click'); });
        document.addEventListener('mouseleave', function () { punto.style.opacity = aro.style.opacity = '0'; });
        document.addEventListener('mouseenter', function () { punto.style.opacity = aro.style.opacity = ''; });
    }

    /* ---------- 2. Texto que se escribe solo ---------- */
    var desc = document.getElementById('mi-descripcion');
    if (desc) {
        var frases = ['Desarrolladora.', 'Estudiante.', 'Fan de las matemáticas.', 'Creo apps con ayuda de la IA.'];
        desc.setAttribute('aria-label', 'Desarrolladora, estudiante y fan de las matemáticas.');
        if (menosMovimiento) {
            desc.textContent = 'Desarrolladora, estudiante y fan de las matemáticas.';
        } else {
            desc.textContent = '';
            desc.classList.add('escribiendo');
            var f = 0, letra = 0, borrando = false;
            (function escribir() {
                var frase = frases[f];
                letra += borrando ? -1 : 1;
                desc.textContent = frase.slice(0, letra);
                var espera = borrando ? 35 : 75;
                if (!borrando && letra === frase.length) { borrando = true; espera = 1600; }
                else if (borrando && letra === 0) { borrando = false; f = (f + 1) % frases.length; espera = 350; }
                setTimeout(escribir, espera);
            })();
        }
    }

    /* ---------- 3. Glitch en los títulos ---------- */
    var titulos = document.querySelectorAll('.title-skills, .misproyects, .title-contact');
    titulos.forEach(function (t) {
        t.setAttribute('data-text', t.textContent.trim());
        t.classList.add('glitch');
    });
    if ('IntersectionObserver' in window && !menosMovimiento) {
        var obs = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('glitch-ya');
                    setTimeout(function () { en.target.classList.remove('glitch-ya'); }, 700);
                }
            });
        }, { threshold: 0.6 });
        titulos.forEach(function (t) { obs.observe(t); });
    }
})();

/* ---------- Modo oscuro / modo claro (los dos con estética cyberpunk) ---------- */
(function () {
    var boton = document.getElementById('cambiarTema');
    if (!boton) return;
    function etiqueta() {
        var texto = document.documentElement.classList.contains('modo-claro') ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
        boton.setAttribute('aria-label', texto);
        boton.title = texto;
    }
    etiqueta();
    boton.addEventListener('click', function () {
        var claro = document.documentElement.classList.toggle('modo-claro');
        etiqueta();
        try { localStorage.setItem('tema', claro ? 'claro' : 'oscuro'); } catch (e) {}
    });
})();

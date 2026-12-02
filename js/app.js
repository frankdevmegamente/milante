/* ==========================================================================
   MILANTE — Datos y estado
   ========================================================================== */

const productosBase = [
    /* Tecnología */
    { id: 1, nombre: "Laptop Lenovo ThinkPad", precio: 18500, categoria: "Tecnología", img: "img/img1.webp" },
    { id: 2, nombre: "Monitor 24” LED", precio: 3200, categoria: "Tecnología", img: "img/img2.jpg" },
    { id: 3, nombre: "Router WiFi 6", precio: 2100, categoria: "Tecnología", img: "img/img3.jpg" },
    { id: 4, nombre: "SSD 1TB NVMe", precio: 2400, categoria: "Tecnología", img: "img/img4.jpg" },
    { id: 5, nombre: "Teclado Mecánico RGB", precio: 1800, categoria: "Tecnología", img: "img/img5.jpg" },
    { id: 6, nombre: "Mouse Gamer Inalámbrico", precio: 950, categoria: "Tecnología", img: "img/img6.jpg" },
    { id: 7, nombre: "Tablet Android 10”", precio: 5200, categoria: "Tecnología", img: "img/img7.jpg" },
    { id: 8, nombre: "Cámara Seguridad WiFi", precio: 2100, categoria: "Tecnología", img: "img/img8.webp" },
    { id: 9, nombre: "Smartwatch Deportivo", precio: 3200, categoria: "Tecnología", img: "img/img9.jpg" },
    { id: 10, nombre: "Regulador de Voltaje", precio: 1200, categoria: "Tecnología", img: "img/img10.webp" },

    /* Oficina */
    { id: 11, nombre: "Silla Ejecutiva Ergonómica", precio: 4200, categoria: "Oficina", img: "img/img11.webp" },
    { id: 12, nombre: "Escritorio Minimalista", precio: 3500, categoria: "Oficina", img: "img/img12.webp" },
    { id: 13, nombre: "Impresora Epson EcoTank", precio: 6500, categoria: "Oficina", img: "img/img13.jpg" },
    { id: 14, nombre: "Archivero Metálico", precio: 2800, categoria: "Oficina", img: "img/img14.webp" },
    { id: 15, nombre: "Laptop Dell Empresarial", precio: 21000, categoria: "Oficina", img: "img/img15.webp" },
    { id: 16, nombre: "Proyector Full HD", precio: 8900, categoria: "Oficina", img: "img/img16.jpg" },
    { id: 17, nombre: "Multifuncional HP", precio: 7200, categoria: "Oficina", img: "img/img17.avif" },
    { id: 18, nombre: "Kit Videoconferencia", precio: 5400, categoria: "Oficina", img: "img/img18.avif" },
    { id: 19, nombre: "Lámpara LED Escritorio", precio: 850, categoria: "Oficina", img: "img/img19.jpg" },
    { id: 20, nombre: "Calculadora Científica", precio: 600, categoria: "Oficina", img: "img/img20.jpeg" },

    /* Hogar */
    { id: 21, nombre: "Cafetera Automática", precio: 2900, categoria: "Hogar", img: "img/img21.avif" },
    { id: 22, nombre: "Smart TV 55” 4K", precio: 9800, categoria: "Hogar", img: "img/img22.jpg" },
    { id: 23, nombre: "Kit Herramientas 120 piezas", precio: 1800, categoria: "Hogar", img: "img/img23.jpg" },
    { id: 24, nombre: "Aspiradora Inteligente", precio: 7500, categoria: "Hogar", img: "img/img24.webp" },
    { id: 25, nombre: "Microondas Digital", precio: 2600, categoria: "Hogar", img: "img/img25.jpg" },
    { id: 26, nombre: "Refrigerador Inverter", precio: 16500, categoria: "Hogar", img: "img/img26.jpg" },
    { id: 27, nombre: "Lavadora Automática", precio: 12400, categoria: "Hogar", img: "img/img27.webp" },
    { id: 28, nombre: "Freidora de Aire", precio: 2300, categoria: "Hogar", img: "img/img28.jpg" },
    { id: 29, nombre: "Parrilla Eléctrica", precio: 1900, categoria: "Hogar", img: "img/img29.jpg" },
    { id: 30, nombre: "Purificador de Aire", precio: 4100, categoria: "Hogar", img: "img/img30.jpeg" }
];

const META = {
    1: { descripcion: "Rendimiento fiable para trabajar y crear sin interrupciones.", precioAnterior: 20900 },
    2: { descripcion: "Imagen nítida y espacio extra para tu día a día." },
    3: { descripcion: "Conexión rápida y estable en toda tu casa." },
    4: { descripcion: "Más velocidad, más espacio y arranques instantáneos.", precioAnterior: 2900 },
    5: { descripcion: "Pulsaciones precisas y luz para tu setup.", precioAnterior: 2190 },
    6: { descripcion: "Precisión y libertad para jugar sin cables.", precioAnterior: 1190 },
    7: { descripcion: "Entretenimiento y productividad en formato portátil.", insignia: "Nuevo" },
    8: { descripcion: "Vigila tu hogar desde donde estés." },
    9: { descripcion: "Tu actividad, tu ritmo y tus notificaciones en la muñeca.", precioAnterior: 3900 },
    10: { descripcion: "Protección estable para tus equipos." },
    11: { descripcion: "Comodidad que acompaña tus jornadas largas." },
    12: { descripcion: "Un espacio limpio para pensar mejor." },
    13: { descripcion: "Imprime más y gasta menos, sin complicaciones.", precioAnterior: 7490 },
    14: { descripcion: "Orden resistente para tu oficina." },
    15: { descripcion: "Potencia y seguridad para el trabajo profesional." },
    16: { descripcion: "Presentaciones y cine en grande.", fit: "cover" },
    17: { descripcion: "Imprime, escanea y copia en un solo equipo." },
    18: { descripcion: "Reuniones claras, estés donde estés.", insignia: "Nuevo" },
    19: { descripcion: "Luz cálida y precisa para tu escritorio." },
    20: { descripcion: "Cálculos exactos para estudio y trabajo." },
    21: { descripcion: "Tu café favorito, listo sin esfuerzo.", precioAnterior: 3490 },
    22: { descripcion: "Imagen inmersiva para tus noches en casa.", precioAnterior: 11490 },
    23: { descripcion: "Todo lo necesario para pequeños grandes arreglos." },
    24: { descripcion: "Limpieza eficiente sin ocupar tu tiempo.", precioAnterior: 8990 },
    25: { descripcion: "Comodidad diaria con control preciso." },
    26: { descripcion: "Frío eficiente y espacio para todo.", insignia: "Nuevo" },
    27: { descripcion: "Menos tareas, más tiempo para ti." },
    28: { descripcion: "Comida crujiente con menos aceite.", fit: "cover", precioAnterior: 2790 },
    29: { descripcion: "Reúne a los tuyos alrededor de la mesa." },
    30: { descripcion: "Aire más limpio en cada rincón." }
};

const CATEGORY_LABELS = {
    "Tecnología": "TECNOLOGÍA & RENDIMIENTO",
    "Oficina": "OFICINA & PRODUCTIVIDAD",
    "Hogar": "HOGAR & BIENESTAR"
};

const SURFACES = ["#e5efef", "#e7ecef", "#e4eded", "#e8efef", "#e6eaea", "#e3ecee"];
const ENVIO_GRATIS = 1000;
const COSTO_ENVIO = 99;

const productos = productosBase.map(function (producto) {
    const meta = META[producto.id] || {};
    return Object.assign({}, producto, {
        descripcion: meta.descripcion || "Tecnología pensada para acompañarte cada día.",
        precioAnterior: meta.precioAnterior || null,
        insignia: meta.insignia || null,
        fit: meta.fit || "contain",
        color: SURFACES[(producto.id - 1) % SURFACES.length],
        categoriaLabel: CATEGORY_LABELS[producto.categoria] || producto.categoria.toUpperCase()
    });
});

const estado = {
    categoria: "todos",
    ofertas: false,
    favoritos: false,
    busqueda: "",
    orden: "populares"
};

function leerJSON(clave, porDefecto) {
    try {
        const valor = JSON.parse(localStorage.getItem(clave));
        return valor === null ? porDefecto : valor;
    } catch (error) {
        return porDefecto;
    }
}

function cargarCarrito() {
    const guardado = leerJSON("carrito", []);
    if (!Array.isArray(guardado)) return [];
    return guardado.map(function (item) {
        const actual = productos.find(function (p) { return p.id === Number(item.id); });
        if (!actual) return null;
        return Object.assign({}, actual, {
            cantidad: Math.max(1, Number(item.cantidad) || 1)
        });
    }).filter(Boolean);
}

function cargarFavoritos() {
    const guardado = leerJSON("milante-favoritos", []);
    if (!Array.isArray(guardado)) return [];
    return guardado.map(Number).filter(function (id) {
        return productos.some(function (p) { return p.id === id; });
    });
}

let carrito = cargarCarrito();
let favoritos = cargarFavoritos();

const formatoMXN = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
});

function formatoPrecio(valor) {
    return formatoMXN.format(Number(valor) || 0);
}

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function (caracter) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[caracter];
    });
}

function reducirMovimiento() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function irAlCatalogo() {
    const catalogo = document.getElementById("catalogo");
    if (!catalogo) return;
    catalogo.scrollIntoView({
        behavior: reducirMovimiento() ? "auto" : "smooth",
        block: "start"
    });
}

function guardarCarrito() {
    try {
        localStorage.setItem("carrito", JSON.stringify(carrito.map(function (item) {
            return { id: item.id, cantidad: item.cantidad };
        })));
    } catch (error) { }
}

function guardarFavoritos() {
    try {
        localStorage.setItem("milante-favoritos", JSON.stringify(favoritos));
    } catch (error) { }
}

function obtenerProductosFiltrados() {
    let lista = productos.slice();

    if (estado.favoritos) {
        lista = lista.filter(function (p) { return favoritos.includes(p.id); });
    }

    if (estado.ofertas) {
        lista = lista.filter(function (p) {
            return p.precioAnterior && p.precioAnterior > p.precio;
        });
    }

    if (estado.categoria !== "todos") {
        lista = lista.filter(function (p) { return p.categoria === estado.categoria; });
    }

    const consulta = estado.busqueda.trim().toLowerCase();
    if (consulta) {
        lista = lista.filter(function (p) {
            return [p.nombre, p.categoria, p.descripcion].join(" ").toLowerCase().includes(consulta);
        });
    }

    if (estado.orden === "precio-asc") {
        lista.sort(function (a, b) { return a.precio - b.precio; });
    } else if (estado.orden === "precio-desc") {
        lista.sort(function (a, b) { return b.precio - a.precio; });
    } else {
        lista.sort(function (a, b) { return a.id - b.id; });
    }

    return lista;
}

function descuentoProducto(producto) {
    if (!producto.precioAnterior || producto.precioAnterior <= producto.precio) return 0;
    return Math.round((1 - producto.precio / producto.precioAnterior) * 100);
}

function plantillaProducto(producto) {
    const descuento = descuentoProducto(producto);
    const insignia = descuento ? "−" + descuento + "%" : producto.insignia;
    const activo = favoritos.includes(producto.id);
    const clasesMedia = "product-media" + (producto.fit === "cover" ? " is-cover" : "");

    return `
        <article class="product-card" data-id="${producto.id}">
            <div class="${clasesMedia}" style="--product-color:${producto.color}">
                ${insignia ? `<span class="product-badge${descuento ? " is-offer" : ""}">${insignia}</span>` : ""}
                <button class="favorite-btn${activo ? " is-active" : ""}" type="button" data-favorite="${producto.id}"
                    aria-label="${activo ? "Quitar de favoritos" : "Añadir a favoritos"}: ${escaparHTML(producto.nombre)}"
                    aria-pressed="${activo}">
                    <i class="bi ${activo ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
                </button>
                <button class="product-media-btn" type="button" data-product-open="${producto.id}"
                    aria-label="Vista rápida de ${escaparHTML(producto.nombre)}">
                    <img src="${producto.img}" alt="${escaparHTML(producto.nombre)}" loading="lazy" decoding="async">
                </button>
                <button class="add-to-bag" type="button" data-add="${producto.id}">
                    Añadir a mi bolsa <i class="bi bi-plus-lg" aria-hidden="true"></i>
                </button>
            </div>
            <div class="product-meta">
                <span>${producto.categoriaLabel}</span>
            </div>
            <h3 class="product-title">
                <a href="producto.html?id=${producto.id}">${producto.nombre}</a>
            </h3>
            <p class="product-desc">${producto.descripcion}</p>
            <div class="product-price-row">
                <span class="product-price">${formatoPrecio(producto.precio)}</span>
                ${producto.precioAnterior ? `<span class="product-old-price">${formatoPrecio(producto.precioAnterior)}</span>` : ""}
                <button class="product-plus" type="button" data-add="${producto.id}"
                    aria-label="Añadir ${escaparHTML(producto.nombre)} a la bolsa">
                    <i class="bi bi-plus-lg" aria-hidden="true"></i>
                </button>
            </div>
        </article>`;
}

function tituloCatalogo() {
    if (estado.favoritos) return "Tus favoritos";
    if (estado.ofertas) return "Buena tecnología, mejor precio.";
    if (estado.busqueda.trim()) {
        return `Resultados para “${escaparHTML(estado.busqueda.trim())}”`;
    }
    return "Hay favoritos. Y luego están estos.";
}

function plantillaVacio() {
    const esFavoritos = estado.favoritos;
    return `
        <i class="bi ${esFavoritos ? "bi-heart" : "bi-search"}" aria-hidden="true"></i>
        <h3>${esFavoritos ? "Tus próximos favoritos te esperan" : "No encontramos productos"}</h3>
        <p>${esFavoritos
            ? "Toca el corazón de los productos que te gusten."
            : "Prueba con otra búsqueda o explora todas las categorías."}</p>
        <button class="btn-primary" type="button" data-reset>
            Explorar el catálogo <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>`;
}

function actualizarFiltrosUI() {
    const filtroActivo = estado.busqueda.trim()
        ? null
        : estado.favoritos
            ? "favoritos"
            : estado.ofertas
                ? "ofertas"
                : estado.categoria;

    document.querySelectorAll(".nav-link, .filter-tab, .category-card").forEach(function (elemento) {
        const activo = elemento.dataset.filter === filtroActivo;
        elemento.classList.toggle("is-active", activo);
        if (elemento.classList.contains("filter-tab")) {
            elemento.setAttribute("aria-pressed", String(activo));
        }
    });

    const favoritosBtn = document.getElementById("favoritosBtn");
    if (favoritosBtn) {
        favoritosBtn.classList.toggle("is-active", estado.favoritos);
        favoritosBtn.setAttribute("aria-pressed", String(estado.favoritos));
    }
}

function renderCatalogo() {
    const grid = document.getElementById("listaProductos");
    if (!grid) return;

    const lista = obtenerProductosFiltrados();
    const titulo = document.getElementById("catalogTitulo");
    const vacio = document.getElementById("catalogoVacio");
    const pie = document.getElementById("catalogFoot");

    if (titulo) titulo.innerHTML = tituloCatalogo();

    grid.innerHTML = lista.map(plantillaProducto).join("");
    grid.hidden = lista.length === 0;

    if (vacio) {
        vacio.hidden = lista.length !== 0;
        vacio.innerHTML = lista.length === 0 ? plantillaVacio() : "";
    }

    if (pie) {
        pie.hidden = !(estado.categoria === "todos" && !estado.ofertas && !estado.favoritos && !estado.busqueda.trim());
    }

    actualizarFiltrosUI();
}

/* ==========================================================================
   Bolsa
   ========================================================================== */

function totalUnidades() {
    return carrito.reduce(function (total, item) { return total + item.cantidad; }, 0);
}

function subtotalCarrito() {
    return carrito.reduce(function (total, item) { return total + item.precio * item.cantidad; }, 0);
}

function actualizarContadores() {
    const unidades = totalUnidades();

    const contador = document.getElementById("contadorCarrito");
    if (contador) contador.textContent = unidades;

    const bolsaBoton = document.querySelector('[data-bs-target="#bolsa"]');
    if (bolsaBoton) {
        bolsaBoton.setAttribute("aria-label", "Mi bolsa, " + unidades + (unidades === 1 ? " artículo" : " artículos"));
    }

    const bolsaCount = document.getElementById("bolsaCount");
    if (bolsaCount) bolsaCount.textContent = unidades;

    const favoritosCount = document.getElementById("favoritosCount");
    if (favoritosCount) {
        favoritosCount.textContent = favoritos.length;
        favoritosCount.hidden = favoritos.length === 0;
    }
}

function plantillaBolsaVacia() {
    return `
        <div class="bag-empty">
            <i class="bi bi-bag" aria-hidden="true"></i>
            <h3>Tu bolsa está esperando</h3>
            <p>Buenas cosas están a punto de pasar. Empieza por tu próximo favorito.</p>
            <button class="btn-primary" type="button" data-bs-dismiss="offcanvas" data-go-catalogo>
                Explorar productos <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
        </div>`;
}

function plantillaBolsa() {
    const subtotal = subtotalCarrito();
    const envio = subtotal >= ENVIO_GRATIS ? 0 : COSTO_ENVIO;
    const total = subtotal + envio;
    const progreso = Math.min(100, Math.round((subtotal / ENVIO_GRATIS) * 100));
    const faltante = Math.max(0, ENVIO_GRATIS - subtotal);

    const textoProgreso = envio === 0
        ? "¡Listo! Tu pedido viaja gratis."
        : `Te faltan ${formatoPrecio(faltante)} para el envío gratis.`;

    const items = carrito.map(function (item) {
        return `
            <div class="bag-item">
                <img src="${item.img}" alt="${escaparHTML(item.nombre)}"
                    style="background:${item.color}" loading="lazy">
                <div>
                    <p class="bag-item-cat">${escaparHTML(item.categoria)}</p>
                    <p class="bag-item-name">${escaparHTML(item.nombre)}</p>
                    <p class="bag-item-price">${formatoPrecio(item.precio)}</p>
                    <div class="bag-qty" role="group" aria-label="Cantidad de ${escaparHTML(item.nombre)}">
                        <button type="button" data-qty-id="${item.id}" data-step="-1"
                            aria-label="Quitar una unidad"><i class="bi bi-dash" aria-hidden="true"></i></button>
                        <span aria-live="polite">${item.cantidad}</span>
                        <button type="button" data-qty-id="${item.id}" data-step="1"
                            aria-label="Añadir una unidad"><i class="bi bi-plus" aria-hidden="true"></i></button>
                    </div>
                </div>
                <button class="bag-item-remove" type="button" data-remove-id="${item.id}"
                    aria-label="Eliminar ${escaparHTML(item.nombre)} de la bolsa">
                    <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
            </div>`;
    }).join("");

    return `
        <div class="bag-progress">
            <p class="bag-progress-text">
                <i class="bi ${envio === 0 ? "bi-check-circle" : "bi-truck"}" aria-hidden="true"></i>
                <span>${textoProgreso}</span>
            </p>
            <div class="bag-progress-bar" role="presentation">
                <span style="width:${progreso}%"></span>
            </div>
        </div>
        <div class="bag-items">${items}</div>
        <div class="bag-summary">
            <div class="bag-summary-row"><span>Subtotal</span><span>${formatoPrecio(subtotal)}</span></div>
            <div class="bag-summary-row"><span>Envío</span><span>${envio === 0 ? "Gratis" : formatoPrecio(envio)}</span></div>
            <p class="bag-summary-note">Impuestos incluidos. Envío gratis desde ${formatoPrecio(ENVIO_GRATIS)}.</p>
            <div class="bag-summary-row total"><span>Total</span><span>${formatoPrecio(total)}</span></div>
            <button class="btn-primary" type="button" data-checkout>
                Finalizar compra <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
            <button class="bag-continue" type="button" data-bs-dismiss="offcanvas">Seguir explorando</button>
        </div>`;
}

function renderCarrito() {
    actualizarContadores();

    const contenedor = document.getElementById("bolsaContenido");
    if (contenedor) {
        contenedor.innerHTML = carrito.length === 0 ? plantillaBolsaVacia() : plantillaBolsa();
    }

    guardarCarrito();
}

function agregarCarrito(id) {
    const producto = productos.find(function (p) { return p.id === Number(id); });
    if (!producto) return;

    const existente = carrito.find(function (item) { return item.id === producto.id; });

    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push(Object.assign({}, producto, { cantidad: 1 }));
    }

    renderCarrito();
    mostrarToast(producto.nombre + " se añadió a tu bolsa.");
}

function eliminarProducto(id) {
    carrito = carrito.filter(function (item) { return item.id !== Number(id); });
    renderCarrito();
}

function cambiarCantidad(id, cambio) {
    const item = carrito.find(function (producto) { return producto.id === Number(id); });
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        carrito = carrito.filter(function (producto) { return producto.id !== Number(id); });
    }

    renderCarrito();
}

function abrirCheckout() {
    if (carrito.length === 0) return;

    carrito = [];
    renderCarrito();

    const bolsa = document.getElementById("bolsa");
    if (bolsa) {
        const instancia = bootstrap.Offcanvas.getInstance(bolsa);
        if (instancia) instancia.hide();
    }

    const modal = document.getElementById("modalCheckout");
    if (modal) {
        window.setTimeout(function () {
            bootstrap.Modal.getOrCreateInstance(modal).show();
        }, 320);
    }
}

/* ==========================================================================
   Toast
   ========================================================================== */

let toastTimer = null;

function mostrarToast(mensaje, icono) {
    const toast = document.getElementById("toast");
    const texto = document.getElementById("toastText");
    if (!toast || !texto) return;

    texto.textContent = mensaje;

    const icon = toast.querySelector(".toast-icon i");
    if (icon) icon.className = "bi bi-" + (icono || "check-lg");

    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
        toast.classList.remove("is-visible");
    }, 2800);
}

function cerrarToast() {
    const toast = document.getElementById("toast");
    if (toast) toast.classList.remove("is-visible");
    window.clearTimeout(toastTimer);
}

/* ==========================================================================
   Tema
   ========================================================================== */

function aplicarTema(tema) {
    const oscuro = tema === "dark";
    document.documentElement.classList.toggle("dark", oscuro);

    try {
        localStorage.setItem("milante-theme", tema);
    } catch (error) { }

    const boton = document.getElementById("themeToggle");
    if (boton) {
        const icono = boton.querySelector("i");
        if (icono) icono.className = "bi " + (oscuro ? "bi-sun" : "bi-moon");
        boton.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", oscuro ? "#121d1e" : "#fcfdfd");
}

function alternarTema() {
    const oscuro = document.documentElement.classList.contains("dark");
    aplicarTema(oscuro ? "light" : "dark");
}

function iniciarTema() {
    let tema = "light";
    try {
        tema = localStorage.getItem("milante-theme") === "dark" ? "dark" : "light";
    } catch (error) { }
    aplicarTema(tema);
}

/* ==========================================================================
   Favoritos
   ========================================================================== */

function esFavorito(id) {
    return favoritos.includes(Number(id));
}

function sincronizarBotonFavorito(boton, activo, nombre) {
    boton.classList.toggle("is-active", activo);
    boton.setAttribute("aria-pressed", String(activo));

    const icono = boton.querySelector("i");
    if (icono) icono.className = "bi " + (activo ? "bi-heart-fill" : "bi-heart");

    if (boton.classList.contains("favorite-btn")) {
        boton.setAttribute("aria-label", (activo ? "Quitar de favoritos" : "Añadir a favoritos") + ": " + nombre);
    }

    const etiqueta = boton.querySelector(".fav-label");
    if (etiqueta) etiqueta.textContent = activo ? "Guardado en favoritos" : "Guardar en favoritos";
}

function alternarFavorito(id) {
    const producto = productos.find(function (p) { return p.id === Number(id); });
    if (!producto) return;

    const activo = esFavorito(producto.id);

    if (activo) {
        favoritos = favoritos.filter(function (favorito) { return favorito !== producto.id; });
        mostrarToast(producto.nombre + " salió de tus favoritos.", "heart");
    } else {
        favoritos.push(producto.id);
        mostrarToast(producto.nombre + " está en tus favoritos.", "heart-fill");
    }

    guardarFavoritos();
    actualizarContadores();

    document.querySelectorAll('[data-favorite="' + producto.id + '"]').forEach(function (boton) {
        sincronizarBotonFavorito(boton, !activo, producto.nombre);
    });

    if (estado.favoritos) renderCatalogo();
}

function abrirFavoritos() {
    if (!document.getElementById("listaProductos")) {
        window.location.href = "index.html?cat=favoritos#catalogo";
        return;
    }

    estado.favoritos = !estado.favoritos;
    estado.ofertas = false;
    estado.categoria = "todos";
    estado.busqueda = "";

    const buscador = document.getElementById("buscador");
    if (buscador) buscador.value = "";

    renderCatalogo();
    irAlCatalogo();
}

/* ==========================================================================
   Filtros, búsqueda y orden
   ========================================================================== */

function aplicarFiltro(filtro) {
    estado.busqueda = "";

    const buscador = document.getElementById("buscador");
    if (buscador) buscador.value = "";

    if (filtro === "favoritos") {
        estado.favoritos = true;
        estado.ofertas = false;
        estado.categoria = "todos";
    } else if (filtro === "ofertas") {
        estado.favoritos = false;
        estado.ofertas = true;
        estado.categoria = "todos";
    } else {
        estado.favoritos = false;
        estado.ofertas = false;
        estado.categoria = filtro || "todos";
    }

    renderCatalogo();
    irAlCatalogo();
}

function reiniciarCatalogo() {
    estado.categoria = "todos";
    estado.ofertas = false;
    estado.favoritos = false;
    estado.busqueda = "";

    const buscador = document.getElementById("buscador");
    if (buscador) buscador.value = "";

    renderCatalogo();
    irAlCatalogo();
}

/* ==========================================================================
   Modal de producto
   ========================================================================== */

function plantillaModalProducto(producto) {
    const activo = esFavorito(producto.id);
    const descuento = descuentoProducto(producto);
    const mediaClase = "modal-product-media" + (producto.fit === "cover" ? " is-cover" : "");

    return `
        <div class="${mediaClase}" style="--product-color:${producto.color}">
            <img src="${producto.img}" alt="${escaparHTML(producto.nombre)}">
        </div>
        <div class="modal-product-info">
            <p class="modal-eyebrow">${producto.categoriaLabel}</p>
            <h2 id="productoModalTitulo">${escaparHTML(producto.nombre)}</h2>
            <p class="modal-desc">${escaparHTML(producto.descripcion)} Una pieza elegida para hacer tu día un poco más simple. Envío en 24/48 h.</p>
            <div class="modal-price-row">
                <span class="modal-price">${formatoPrecio(producto.precio)}</span>
                ${producto.precioAnterior ? `<span class="modal-old-price">${formatoPrecio(producto.precioAnterior)}</span>` : ""}
                ${descuento ? `<span class="product-badge is-offer" style="position:static;margin-left:10px">−${descuento}%</span>` : ""}
            </div>
            <div class="modal-stock"><span class="stock-dot" aria-hidden="true"></span>Disponible · listo para enviar</div>
            <div class="modal-actions">
                <button class="btn-primary" type="button" data-add="${producto.id}">
                    Añadir a mi bolsa <i class="bi bi-plus-lg" aria-hidden="true"></i>
                </button>
                <button class="btn-secondary${activo ? " is-active" : ""}" type="button"
                    data-favorite="${producto.id}" aria-pressed="${activo}">
                    <i class="bi ${activo ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
                    <span class="fav-label">${activo ? "Guardado en favoritos" : "Guardar en favoritos"}</span>
                </button>
            </div>
            <a class="modal-more" href="producto.html?id=${producto.id}">
                Ver ficha completa <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
        </div>`;
}

function abrirModalProducto(id) {
    const producto = productos.find(function (p) { return p.id === Number(id); });
    if (!producto) return;

    const contenido = document.getElementById("productoModalContenido");
    const modal = document.getElementById("productoModal");
    if (!contenido || !modal) return;

    contenido.innerHTML = plantillaModalProducto(producto);
    bootstrap.Modal.getOrCreateInstance(modal).show();
}

/* ==========================================================================
   Hero
   ========================================================================== */

let slideActual = 0;

function mostrarSlide(indice) {
    const slides = document.querySelectorAll(".hero-slide");
    const barras = document.querySelectorAll("[data-slide-to]");
    if (!slides.length) return;

    slideActual = (indice + slides.length) % slides.length;

    slides.forEach(function (slide, posicion) {
        const activo = posicion === slideActual;
        slide.classList.toggle("is-active", activo);
        slide.setAttribute("aria-hidden", String(!activo));
    });

    barras.forEach(function (barra) {
        const activo = Number(barra.dataset.slideTo) === slideActual;
        barra.classList.toggle("is-active", activo);
        barra.setAttribute("aria-current", String(activo));
    });

    const contador = document.getElementById("slideCounter");
    if (contador) {
        contador.textContent = String(slideActual + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    }
}

/* ==========================================================================
   Reveal
   ========================================================================== */

function iniciarReveal() {
    const elementos = document.querySelectorAll(".reveal");
    if (!elementos.length) return;

    if (reducirMovimiento() || !("IntersectionObserver" in window)) {
        elementos.forEach(function (elemento) { elemento.classList.add("is-visible"); });
        return;
    }

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add("is-visible");
            observador.unobserve(entrada.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elementos.forEach(function (elemento) { observador.observe(elemento); });
}

/* ==========================================================================
   Newsletter
   ========================================================================== */

function iniciarNewsletter() {
    const formulario = document.getElementById("newsletterForm");
    if (!formulario) return;

    const email = document.getElementById("newsletterEmail");
    const micro = document.getElementById("newsletterMicro");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const valor = email ? email.value.trim() : "";
        const valido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);

        if (!valido) {
            if (micro) micro.textContent = "Escribe un email válido para unirte.";
            if (email) email.focus();
            return;
        }

        formulario.classList.add("is-sent");
        if (micro) micro.textContent = "Listo. Te damos la bienvenida a Milante.";
        if (email) email.value = "";
        mostrarToast("Te has suscrito a la newsletter.");
    });
}

/* ==========================================================================
   Ficha de producto
   ========================================================================== */

function plantillaDetalleProducto(producto) {
    const activo = esFavorito(producto.id);
    const mediaClase = "product-detail-media" + (producto.fit === "cover" ? " is-cover" : "");
    const waTexto = encodeURIComponent("Hola, me interesa " + producto.nombre + " (" + formatoPrecio(producto.precio) + ") de Milante.");

    return `
        <div class="${mediaClase}" style="--product-color:${producto.color}">
            <img src="${producto.img}" alt="${escaparHTML(producto.nombre)}">
        </div>
        <div class="product-detail-info">
            <p class="eyebrow">${producto.categoriaLabel}</p>
            <h1>${escaparHTML(producto.nombre)}</h1>
            <p class="detail-desc">${escaparHTML(producto.descripcion)} Una pieza elegida para hacer tu día un poco más simple. Materiales duraderos, diseño cuidado y la tranquilidad de comprar en Milante.</p>
            <div class="detail-price-row">
                <span class="detail-price">${formatoPrecio(producto.precio)}</span>
                ${producto.precioAnterior ? `<span class="detail-old-price">${formatoPrecio(producto.precioAnterior)}</span>` : ""}
            </div>
            <div class="detail-stock"><span class="stock-dot" aria-hidden="true"></span>Disponible · envío en 24/48 h</div>
            <div class="detail-actions">
                <button class="btn-primary" type="button" data-add="${producto.id}">
                    Añadir a mi bolsa <i class="bi bi-bag-plus" aria-hidden="true"></i>
                </button>
                <button class="btn-secondary${activo ? " is-active" : ""}" type="button"
                    data-favorite="${producto.id}" aria-pressed="${activo}">
                    <i class="bi ${activo ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
                    <span class="fav-label">${activo ? "Guardado en favoritos" : "Guardar en favoritos"}</span>
                </button>
            </div>
            <a class="detail-wa" href="https://wa.me/521XXXXXXXXXX?text=${waTexto}" target="_blank" rel="noopener">
                <i class="bi bi-whatsapp" aria-hidden="true"></i> Consultar por WhatsApp
            </a>
        </div>`;
}

function renderRelacionados(producto) {
    const grid = document.getElementById("relacionados");
    if (!grid) return;

    const relacionados = productos.filter(function (p) {
        return p.categoria === producto.categoria && p.id !== producto.id;
    }).slice(0, 4);

    grid.innerHTML = relacionados.map(plantillaProducto).join("");
}

function cargarDetalleProducto() {
    const contenedor = document.getElementById("detalleProducto");
    if (!contenedor) return;

    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));
    const producto = productos.find(function (p) { return p.id === id; });

    if (!producto) {
        contenedor.classList.remove("product-detail-wrap");
        contenedor.innerHTML = `
            <div class="product-not-found">
                <h1>Ese producto ya no está aquí</h1>
                <p>Puede que el enlace haya cambiado. Vuelve al catálogo y encuentra tu próximo favorito.</p>
                <a class="btn-primary" href="index.html#catalogo">
                    Volver al catálogo <i class="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
            </div>`;

        const relacionados = document.querySelector(".related");
        if (relacionados) relacionados.hidden = true;
        return;
    }

    document.title = producto.nombre + " — Milante";

    contenedor.innerHTML = plantillaDetalleProducto(producto);

    const migaCategoria = document.getElementById("migaCategoria");
    if (migaCategoria) {
        migaCategoria.textContent = producto.categoria;
        migaCategoria.setAttribute("href", "index.html#catalogo");
    }

    const migaNombre = document.getElementById("migaNombre");
    if (migaNombre) migaNombre.textContent = producto.nombre;

    renderRelacionados(producto);
}

/* ==========================================================================
   Eventos
   ========================================================================== */

function iniciarEventos() {
    document.addEventListener("click", function (evento) {
        const cerrar = evento.target.closest("#toastClose");
        if (cerrar) {
            cerrarToast();
            return;
        }

        const tema = evento.target.closest("#themeToggle");
        if (tema) {
            alternarTema();
            return;
        }

        const favoritosBtn = evento.target.closest("#favoritosBtn");
        if (favoritosBtn) {
            abrirFavoritos();
            return;
        }

        const filtro = evento.target.closest("[data-filter]");
        if (filtro) {
            evento.preventDefault();

            if (!document.getElementById("listaProductos")) {
                window.location.href = "index.html?cat=" + encodeURIComponent(filtro.dataset.filter) + "#catalogo";
                return;
            }

            aplicarFiltro(filtro.dataset.filter);
            const menu = document.getElementById("menuMovil");
            if (menu && menu.classList.contains("show")) {
                const instancia = bootstrap.Offcanvas.getInstance(menu);
                if (instancia) instancia.hide();
            }
            return;
        }

        const filtroHero = evento.target.closest("[data-hero-filter]");
        if (filtroHero) {
            aplicarFiltro(filtroHero.dataset.heroFilter);
            return;
        }

        const barra = evento.target.closest("[data-slide-to]");
        if (barra) {
            mostrarSlide(Number(barra.dataset.slideTo));
            return;
        }

        const favorito = evento.target.closest("[data-favorite]");
        if (favorito) {
            alternarFavorito(favorito.dataset.favorite);
            return;
        }

        const agregar = evento.target.closest("[data-add]");
        if (agregar) {
            agregarCarrito(agregar.dataset.add);
            return;
        }

        const abrir = evento.target.closest("[data-product-open]");
        if (abrir) {
            const contenido = document.getElementById("productoModalContenido");
            if (contenido) {
                abrirModalProducto(abrir.dataset.productOpen);
            } else {
                window.location.href = "producto.html?id=" + abrir.dataset.productOpen;
            }
            return;
        }

        const cantidad = evento.target.closest("[data-qty-id]");
        if (cantidad) {
            cambiarCantidad(Number(cantidad.dataset.qtyId), Number(cantidad.dataset.step));
            return;
        }

        const eliminar = evento.target.closest("[data-remove-id]");
        if (eliminar) {
            eliminarProducto(eliminar.dataset.removeId);
            return;
        }

        if (evento.target.closest("[data-checkout]")) {
            abrirCheckout();
            return;
        }

        const irCatalogo = evento.target.closest("[data-go-catalogo]");
        if (irCatalogo) {
            window.setTimeout(irAlCatalogo, 320);
            return;
        }

        if (evento.target.closest("[data-reset]") || evento.target.closest("#resetCatalogo")) {
            reiniciarCatalogo();
        }
    });

    const buscador = document.getElementById("buscador");
    const formularioBusqueda = document.getElementById("searchForm");

    if (buscador) {
        buscador.addEventListener("input", function () {
            estado.busqueda = buscador.value;
            estado.favoritos = false;
            renderCatalogo();
        });
    }

    if (formularioBusqueda) {
        formularioBusqueda.addEventListener("submit", function (evento) {
            if (!document.getElementById("listaProductos")) return;

            evento.preventDefault();
            estado.busqueda = buscador ? buscador.value : "";
            estado.favoritos = false;
            renderCatalogo();
            irAlCatalogo();
        });
    }

    const orden = document.getElementById("ordenProductos");
    if (orden) {
        orden.addEventListener("change", function () {
            estado.orden = orden.value;
            renderCatalogo();
        });
    }

    const modalProducto = document.getElementById("productoModal");
    if (modalProducto) {
        modalProducto.addEventListener("hidden.bs.modal", function () {
            const contenido = document.getElementById("productoModalContenido");
            if (contenido) contenido.innerHTML = "";
        });
    }
}

/* ==========================================================================
   Arranque
   ========================================================================== */

function aplicarParametrosCatalogo() {
    const parametros = new URLSearchParams(window.location.search);
    const consulta = parametros.get("q");
    const filtro = parametros.get("cat");
    const buscador = document.getElementById("buscador");

    if (consulta) {
        estado.busqueda = consulta;
        if (buscador) buscador.value = consulta;
        return;
    }

    if (!filtro) return;

    if (filtro === "favoritos") {
        estado.favoritos = true;
    } else if (filtro === "ofertas") {
        estado.ofertas = true;
    } else if (["Tecnología", "Oficina", "Hogar"].includes(filtro)) {
        estado.categoria = filtro;
    }
}

function iniciar() {
    const anio = document.getElementById("footerYear");
    if (anio) anio.textContent = new Date().getFullYear();

    iniciarTema();
    iniciarEventos();
    iniciarNewsletter();
    iniciarReveal();

    const tieneCatalogo = document.getElementById("listaProductos");
    const tieneDetalle = document.getElementById("detalleProducto");

    if (tieneCatalogo) {
        aplicarParametrosCatalogo();
        renderCatalogo();
        renderCarrito();
        mostrarSlide(0);
    }

    if (tieneDetalle) {
        cargarDetalleProducto();
        renderCarrito();
    }

    if (!tieneCatalogo && !tieneDetalle) {
        renderCarrito();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
} else {
    iniciar();
}


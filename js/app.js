const productos = [

    /* ===================== TECNOLOGÍA (10) ===================== */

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

    /* ===================== OFICINA (10) ===================== */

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

    /* ===================== HOGAR (10) ===================== */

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

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const listaProductos = document.getElementById("listaProductos");
const itemsCarrito = document.getElementById("itemsCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");

function renderProductos(lista = productos) {
    listaProductos.innerHTML = "";
    lista.forEach(prod => {
        listaProductos.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card card-producto animate__animated animate__fadeIn">
                <img src="${prod.img}" class="card-img-top product-img">
                <div class="card-body text-center">
                    <h5>
<a href="producto.html?id=${prod.id}" class="text-decoration-none text-dark">
${prod.nombre}
</a>
</h5>
                    <p class="fw-bold">$${prod.precio}</p>
                    <button class="btn btn-milante" onclick="agregarCarrito(${prod.id})">
                        Agregar al carrito
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

function filtrarCategoria(cat) {
    if (cat === "Todos") return renderProductos();
    const filtrados = productos.filter(p => p.categoria === cat);
    renderProductos(filtrados);
}

function agregarCarrito(id) {
    const producto = productos.find(p => p.id === id);

    const existe = carrito.find(p => p.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    renderCarrito();
}


function eliminarProducto(index) {
    carrito.splice(index, 1);
    guardarCarrito();
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
}

function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;

    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    renderCarrito();
}


function renderCarrito() {
    itemsCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {

        // Asegurar que cantidad exista
        if (!item.cantidad || item.cantidad < 1) {
            item.cantidad = 1;
        }

        let subtotal = item.precio * item.cantidad;
        total += subtotal;

        itemsCarrito.innerHTML += `
        <div class="mb-3 border-bottom pb-2">
            <strong>${item.nombre}</strong>
            <div class="d-flex justify-content-between align-items-center mt-2">

                <div>
                    <button class="btn btn-sm btn-outline-secondary"
                        onclick="cambiarCantidad(${index}, -1)">-</button>

                    <span class="mx-2">${item.cantidad}</span>

                    <button class="btn btn-sm btn-outline-secondary"
                        onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>

                <div>
                    $${subtotal}
                    <button class="btn btn-sm text-danger"
                        onclick="eliminarProducto(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>

            </div>
        </div>
        `;
    });

    totalCarrito.textContent = total;
    contadorCarrito.textContent = carrito.length;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}


function abrirCheckout() {
    if (carrito.length === 0) return;
    carrito = [];
    guardarCarrito();
    new bootstrap.Modal(document.getElementById('modalCheckout')).show();
}

renderProductos();
renderCarrito();

function cargarDetalleProducto() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));
    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    const contenedor = document.getElementById("detalleProducto");

    contenedor.innerHTML = `
        <div class="col-md-6">
            <img src="${producto.img}" class="img-fluid rounded shadow">
        </div>
        <div class="col-md-6">
            <h2>${producto.nombre}</h2>
            <p class="text-muted">Categoría: ${producto.categoria}</p>
            <h4 class="fw-bold">$${producto.precio}</h4>
            <p>
                Producto de alta calidad ideal para uso profesional y empresarial.
                Garantía incluida y envío rápido.
            </p>
            <button class="btn btn-milante me-2" onclick="agregarCarrito(${producto.id})">
                Agregar al carrito
            </button>
            <a class="btn btn-success"
               href="https://wa.me/521XXXXXXXXXX?text=Hola%20me%20interesa%20el%20producto%20${encodeURIComponent(producto.nombre)}%20con%20precio%20de%20$${producto.precio}"
               target="_blank">
               Consultar por WhatsApp
            </a>
        </div>
    `;
}

function buscarProducto(texto) {
    const filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto.toLowerCase())
    );
    renderProductos(filtrados);
}

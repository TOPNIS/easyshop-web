const productos = [
    {
        id: 1,
        nombre: "Teclado Mecánico RGB",
        precio: 45000,
        stock: 50,
        categoria: "teclados",
        imagen: "https://tse2.mm.bing.net/th/id/OIP.uwoQoGe_2D1kGyI9yEwZ1gHaHm?pid=Api&P=0&h=180"
    },
    {
        id: 2,
        nombre: "Mouse Inalámbrico",
        precio: 15000,
        stock: 100,
        categoria: "mouse",
        imagen: "https://tse1.mm.bing.net/th/id/OIP.xuG3lJDOsQ3c1Oo6TRc2IQHaHa?pid=Api&P=0&h=180"
    },
    {
        id: 3,
        nombre: "Monitor 24\" Full HD",
        precio: 180000,
        stock: 20,
        categoria: "monitores",
        imagen: "https://tse4.mm.bing.net/th/id/OIP.J9e16KyvF1y3C0ddGWFpagHaGx?pid=Api&P=0&h=180"
    },
    {
        id: 4,
        nombre: "Webcam HD 1080p",
        precio: 35000,
        stock: 30,
        categoria: "accesorios",
        imagen: "https://tse1.mm.bing.net/th/id/OIP.Te9PH3vh0SM-ueYM9q3DLAHaHe?pid=Api&P=0&h=180"
    },
    {
        id: 5,
        nombre: "Audífonos Gamer",
        precio: 55000,
        stock: 45,
        categoria: "accesorios",
        imagen: "https://tse2.mm.bing.net/th/id/OIP.GoH6bYypcdrz0fB8tnjhKQHaHa?pid=Api&P=0&h=180"
    },
    {
        id: 6,
        nombre: "Mouse Pad XXL",
        precio: 12000,
        stock: 80,
        categoria: "accesorios",
        imagen: "https://tse1.mm.bing.net/th/id/OIP.UgsY7sGD7DbTu6FzgtreLAHaE8?pid=Api&P=0&h=180"
    },
    {
        id: 7,
        nombre: "Teclado Compacto 60%",
        precio: 65000,
        stock: 25,
        categoria: "teclados",
        imagen: "https://tse4.mm.bing.net/th/id/OIP.ukhSLMgNpwC8oRvneH7_yAHaDI?pid=Api&P=0&h=180"
    },
    {
        id: 8,
        nombre: "Mouse Gamer RGB",
        precio: 28000,
        stock: 60,
        categoria: "mouse",
        imagen: "https://tse4.mm.bing.net/th/id/OIP.q_1mcyCh_T1mdlvY05uxQwHaHa?pid=Api&P=0&h=180"
    }
];

let carrito = [];

window.addEventListener('load', function() {
    document.getElementById('loader').style.display = 'none';
    cargarProductos(productos);
});

function formatearPrecio(precio) {
    return '$' + precio.toLocaleString('es-CL');
}

function cargarProductos(productosArray) {
    const grid = document.getElementById('productosGrid');
    grid.innerHTML = '';
    
    productosArray.forEach(producto => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        
        const stockClass = producto.stock > 0 ? '' : 'sin-stock';
        const stockText = producto.stock > 0 ? `Stock: ${producto.stock} unidades` : 'Sin stock';
        
        card.innerHTML = `
            ${producto.stock > 10 ? '<span class="producto-badge">Disponible</span>' : ''}
            <div class="producto-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/300x300?text=Sin+Imagen'">
            </div>
            <h3>${producto.nombre}</h3>
            <p class="producto-categoria">${producto.categoria}</p>
            <p class="precio">${formatearPrecio(producto.precio)}</p>
            <p class="stock ${stockClass}">${stockText}</p>
            <button class="btn-comprar" data-id="${producto.id}" ${producto.stock === 0 ? 'disabled' : ''}>
                ${producto.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
            </button>
        `;
        
        grid.appendChild(card);
    });
    
    document.querySelectorAll('.btn-comprar').forEach(btn => {
        btn.addEventListener('click', agregarAlCarrito);
    });
}

function agregarAlCarrito(e) {
    const id = parseInt(e.target.dataset.id);
    const producto = productos.find(p => p.id === id);
    
    if (producto.stock > 0) {
        const itemExistente = carrito.find(item => item.id === id);
        
        if (itemExistente) {
            if (itemExistente.cantidad < producto.stock) {
                itemExistente.cantidad++;
            } else {
                alert('No hay más stock disponible');
                return;
            }
        } else {
            carrito.push({...producto, cantidad: 1});
        }
        
        producto.stock--;
        actualizarCarrito();
        cargarProductos(productos);
        
        const badge = document.getElementById('carritoBadge');
        badge.style.transform = 'scale(1.3)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
        
        mostrarNotificacion('Producto agregado al carrito');
    }
}

function actualizarCarrito() {
    const badge = document.getElementById('carritoBadge');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    badge.textContent = totalItems;
    
    const carritoItems = document.getElementById('carritoItems');
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        document.getElementById('totalCarrito').textContent = '$0';
        return;
    }
    
    carritoItems.innerHTML = carrito.map(item => `
        <div class="carrito-item">
            <div class="carrito-item-info">
                <h4>${item.nombre}</h4>
                <p>Cantidad: ${item.cantidad}</p>
                <p class="carrito-item-precio">${formatearPrecio(item.precio * item.cantidad)}</p>
            </div>
            <button class="btn-eliminar" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    document.getElementById('totalCarrito').textContent = formatearPrecio(total);
    
    document.querySelectorAll('.btn-eliminar').forEach(btn => {
        btn.addEventListener('click', eliminarDelCarrito);
    });
}

function eliminarDelCarrito(e) {
    const id = parseInt(e.target.closest('.btn-eliminar').dataset.id);
    const item = carrito.find(item => item.id === id);
    
    if (item) {
        const producto = productos.find(p => p.id === id);
        producto.stock += item.cantidad;
        carrito = carrito.filter(item => item.id !== id);
        actualizarCarrito();
        cargarProductos(productos);
    }
}

document.getElementById('carritoBtn').addEventListener('click', () => {
    document.getElementById('carritoModal').classList.add('active');
});

document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('carritoModal').classList.remove('active');
});

document.getElementById('carritoModal').addEventListener('click', (e) => {
    if (e.target.id === 'carritoModal') {
        document.getElementById('carritoModal').classList.remove('active');
    }
});

document.getElementById('btnCheckout').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    document.getElementById('carritoModal').classList.remove('active');
    
    setTimeout(() => {
        document.getElementById('checkoutModal').classList.add('active');
        cargarResumenPedido();
    }, 300);
});

const closeCheckoutBtn = document.querySelector('.close-checkout');
if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('active');
    });
}

const checkoutModal = document.getElementById('checkoutModal');
if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
        if (e.target.id === 'checkoutModal') {
            document.getElementById('checkoutModal').classList.remove('active');
        }
    });
}

function cargarResumenPedido() {
    const resumen = document.getElementById('resumenPedido');
    
    if (!resumen) return;
    
    resumen.innerHTML = carrito.map(item => `
        <div class="resumen-item">
            <div class="resumen-item-info">
                <h4>${item.nombre}</h4>
                <p>Cantidad: ${item.cantidad}</p>
            </div>
            <div class="resumen-item-precio">
                ${formatearPrecio(item.precio * item.cantidad)}
            </div>
        </div>
    `).join('');
    
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    const metodoEntrega = document.querySelector('input[name="metodoEntrega"]:checked');
    const envio = metodoEntrega && metodoEntrega.value === 'despacho' ? 5000 : 0;
    const total = subtotal + envio;
    
    document.getElementById('subtotalPedido').textContent = formatearPrecio(subtotal);
    document.getElementById('envio').textContent = envio > 0 ? formatearPrecio(envio) : 'Gratis (Retiro en tienda)';
    document.getElementById('totalPedido').textContent = formatearPrecio(total);
}

const numeroTarjeta = document.getElementById('numeroTarjeta');
if (numeroTarjeta) {
    numeroTarjeta.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
}

const fechaExp = document.getElementById('fechaExp');
if (fechaExp) {
    fechaExp.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}

const cvv = document.getElementById('cvv');
if (cvv) {
    cvv.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
}

document.querySelectorAll('input[name="metodoPago"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const datosTarjeta = document.getElementById('datosTarjeta');
        if (datosTarjeta) {
            if (this.value === 'tarjeta') {
                datosTarjeta.style.display = 'block';
            } else {
                datosTarjeta.style.display = 'none';
            }
        }
    });
});

document.querySelectorAll('input[name="metodoEntrega"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const datosDespacho = document.getElementById('datosDespacho');
        const direccion = document.getElementById('direccion');
        const ciudad = document.getElementById('ciudad');
        const region = document.getElementById('region');
        
        if (this.value === 'despacho') {
            datosDespacho.style.display = 'block';
            direccion.required = true;
            ciudad.required = true;
            region.required = true;
        } else {
            datosDespacho.style.display = 'none';
            direccion.required = false;
            ciudad.required = false;
            region.required = false;
        }
        
        cargarResumenPedido();
    });
});

const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombreCompleto = document.getElementById('nombreCompleto').value;
        const email = document.getElementById('emailPago').value;
        const metodoPago = document.querySelector('input[name="metodoPago"]:checked').value;
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, ingresa un email válido');
            return;
        }
        
        if (metodoPago === 'tarjeta') {
            const numeroTarjetaVal = document.getElementById('numeroTarjeta').value;
            const cvvVal = document.getElementById('cvv').value;
            const fechaExpVal = document.getElementById('fechaExp').value;
            
            if (!numeroTarjetaVal || numeroTarjetaVal.replace(/\s/g, '').length < 13) {
                alert('Número de tarjeta inválido');
                return;
            }
            
            if (!cvvVal || cvvVal.length < 3) {
                alert('CVV inválido');
                return;
            }
            
            if (!fechaExpVal || fechaExpVal.length < 5) {
                alert('Fecha de expiración inválida');
                return;
            }
        }
        
        const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        const metodoEntrega = document.querySelector('input[name="metodoEntrega"]:checked').value;
        const envio = metodoEntrega === 'despacho' ? 5000 : 0;
        const total = subtotal + envio;
        
        const tipoEntrega = metodoEntrega === 'despacho' ? 'Despacho a domicilio' : 'Retiro en tienda (sin costo)';
        
        alert(`¡Pago procesado exitosamente!\n\nGracias ${nombreCompleto}\nTotal pagado: ${formatearPrecio(total)}\nMétodo de entrega: ${tipoEntrega}\n\nRecibirás un email de confirmación en ${email}`);
        
        carrito = [];
        actualizarCarrito();
        document.getElementById('checkoutModal').classList.remove('active');
        this.reset();
        
        mostrarNotificacion('¡Compra realizada exitosamente!');
    });
}

document.getElementById('searchBtn').addEventListener('click', buscarProductos);
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') buscarProductos();
});

function buscarProductos() {
    const termino = document.getElementById('searchInput').value.toLowerCase();
    
    if (!termino) {
        cargarProductos(productos);
        return;
    }
    
    const resultados = productos.filter(p => 
        p.nombre.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
    );
    
    cargarProductos(resultados);
    
    if (resultados.length === 0) {
        document.getElementById('productosGrid').innerHTML = 
            '<p style="grid-column: 1/-1; text-align:center; font-size:1.2rem; color:#666">No se encontraron productos</p>';
    }
}

document.getElementById('categoriaFilter').addEventListener('change', (e) => {
    const categoria = e.target.value;
    
    if (categoria === 'todos') {
        cargarProductos(productos);
    } else {
        const filtrados = productos.filter(p => p.categoria === categoria);
        cargarProductos(filtrados);
    } 
});

document.getElementById('precioFilter').addEventListener('change', (e) => {
    const orden = e.target.value;
    let ordenados = [...productos];
    
    if (orden === 'menor') {
        ordenados.sort((a, b) => a.precio - b.precio);
    } else if (orden === 'mayor') {
        ordenados.sort((a, b) => b.precio - a.precio);
    }
    
    cargarProductos(ordenados);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        alert('Por favor, ingresa un email válido');
        return;
    }
    
    mostrarNotificacion(`Gracias ${nombre}, tu mensaje ha sido enviado`);
    this.reset();
});

function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.className = 'notificacion';
    notif.textContent = mensaje;
    notif.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.remove();
    }, 3000);
}
// Catálogo de 12 pasteles con sus IMÁGENES REALES correspondientes
// Asegúrate de que estas imágenes existan en la carpeta 'img/'
const pasteles = [
    { id: 1, nombre: "Red Velvet Abi", precio: 80, imagen: "unnamed-14-1.png" },
    { id: 2, nombre: "Chocolate Belga", precio: 90, imagen: "pastel-chocolate-belga-exquisito.png" },
    { id: 3, nombre: "Vainilla & Fresa", precio: 70, imagen: "Strawberry-Drizzle-Cake-1-1.png" },
    { id: 4, nombre: "Zanahoria Supreme", precio: 65, imagen: "00106.png" },
    { id: 5, nombre: "Limón Siciliano", precio: 75, imagen: "pastel-limon-amantes-unen-mejor-receta-pastel-limon_811537-90.png" },
    { id: 6, nombre: "Nuez y Caramelo", precio: 95, imagen: "manzanaycaramelo-4-jpeg.png" },
    { id: 7, nombre: "Selva Negra", precio: 85, imagen: "pastel-selva-negra.png" },
    { id: 8, nombre: "Maracuyá Tropical", precio: 72, imagen: "WEBFOTOSCONTAMANO_4.png" },
    { id: 9, nombre: "Coco Cremoso", precio: 68, imagen: "OIP.png" },
    { id: 10, nombre: "Arándanos & Cheese", precio: 92, imagen: "IMG_2594.png" },
    { id: 11, nombre: "Brigadeiro Intenso", precio: 88, imagen: "tarta_brigadeiro_77219_orig.png" },
    { id: 12, nombre: "Dulce de Leche", precio: 80, imagen: "Final4-4.png" }
];

let precioBaseActual = 0;

// Renderizar pasteles al cargar la página
const contenedor = document.getElementById('contenedor-pasteles');

pasteles.forEach(p => {
    contenedor.innerHTML += `
        <div class="card">
            <img src="img/${p.imagen}" alt="${p.nombre}">
            <div class="info">
                <h3>${p.nombre}</h3>
                <p class="precio">Desde R$ ${p.precio}</p>
                <button onclick="iniciarCompra('${p.nombre}', ${p.precio}, '${p.imagen}')">Configurar ✨</button>
            </div>
        </div>
    `;
});

function iniciarCompra(nombre, precio, imagen) {
    precioBaseActual = precio;
    // Actualizar textos e imagen en el modal
    document.getElementById('nombre-pastel-sel').innerText = nombre;
    document.getElementById('modal-img-pastel').src = `img/${imagen}`;
    document.getElementById('modalCompra').style.display = "block";
    
    // Resetear formulario (quitar checks anteriores)
    document.getElementById('form-configurador').reset();
    cambiarPaso(1);
    calcularPrecio();
}

function cambiarPaso(paso) {
    // Ocultar panes y desactivar tabs
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-step').forEach(t => t.classList.remove('active'));
    
    // Activar el paso actual
    document.getElementById('paso' + paso).classList.add('active');
    document.getElementById('t' + paso).classList.add('active');
    
    // Si es el último paso, asegurar que el precio esté calculado
    if(paso === 3) calcularPrecio();
}

// Escuchar cambios para actualizar el precio en tiempo real
document.querySelectorAll('.calc').forEach(el => {
    el.addEventListener('change', calcularPrecio);
});

function calcularPrecio() {
    let adicionales = 0;
    
    // Sumar selects (Crema y Relleno)
    adicionales += parseInt(document.getElementById('crema').value);
    adicionales += parseInt(document.getElementById('relleno').value);
    
    // Sumar checkboxes (Extras)
    if(document.getElementById('extra1').checked) adicionales += 20;
    if(document.getElementById('extra2').checked) adicionales += 12;
    if(document.getElementById('extra3').checked) adicionales += 25;
    if(document.getElementById('extra4').checked) adicionales += 10;

    // Actualizar textos de precio en el Paso 3
    document.getElementById('p-base').innerText = `R$ ${precioBaseActual}`;
    document.getElementById('p-extra').innerText = `R$ ${adicionales}`;
    document.getElementById('p-total').innerText = `R$ ${precioBaseActual + adicionales}`;
}

function cerrarModal() {
    document.getElementById('modalCompra').style.display = "none";
}

// Cerrar modal si se hace clic fuera del contenido
window.onclick = function(event) {
    const modal = document.getElementById('modalCompra');
    if (event.target == modal) {
        cerrarModal();
    }
}

function finalizarPedido() {
    const total = document.getElementById('p-total').innerText;
    const nombrePastel = document.getElementById('nombre-pastel-sel').innerText;
    
    alert(`¡Pedido de ${nombrePastel} enviado a Confeitaria Abi!\n\nTotal a pagar: ${total}\n\nRecuerda copiar la llave PIX y enviar el comprobante por WhatsApp.`);
    cerrarModal();
}
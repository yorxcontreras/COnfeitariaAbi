const pasteles = [
    { id: 1, nombre: "Red Velvet Abi", precio: 80 },
    { id: 2, nombre: "Chocolate Belga", precio: 90 },
    { id: 3, nombre: "Vainilla & Fresa", precio: 70 },
    { id: 4, nombre: "Zanahoria Supreme", precio: 65 },
    { id: 5, nombre: "Limón Siciliano", precio: 75 },
    { id: 6, nombre: "Nuez y Caramelo", precio: 95 },
    { id: 7, nombre: "Selva Negra", precio: 85 },
    { id: 8, nombre: "Maracuyá Tropical", precio: 72 },
    { id: 9, nombre: "Coco Cremoso", precio: 68 },
    { id: 10, nombre: "Arándanos & Cheese", precio: 92 },
    { id: 11, nombre: "Brigadeiro Intenso", precio: 88 },
    { id: 12, nombre: "Dulce de Leche", precio: 80 }
];

let precioBaseActual = 0;

const contenedor = document.getElementById('contenedor-pasteles');
pasteles.forEach(p => {
    contenedor.innerHTML += `
        <div class="card">
            <img src="https://via.placeholder.com/300x200?text=${p.nombre}" alt="${p.nombre}">
            <div class="info">
                <h3>${p.nombre}</h3>
                <p class="precio">Desde R$ ${p.precio}</p>
                <button onclick="iniciarCompra('${p.nombre}', ${p.precio})">Configurar</button>
            </div>
        </div>
    `;
});

function iniciarCompra(nombre, precio) {
    precioBaseActual = precio;
    document.getElementById('nombre-pastel-sel').innerText = nombre;
    document.getElementById('modalCompra').style.display = "block";
    
    document.getElementById('form-configurador').reset();
    cambiarPaso(1);
    calcularPrecio();
}

function cambiarPaso(paso) {
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-step').forEach(t => t.classList.remove('active'));
    
    document.getElementById('paso' + paso).classList.add('active');
    document.getElementById('t' + paso).classList.add('active');
    
    if(paso === 3) calcularPrecio();
}

document.querySelectorAll('.calc').forEach(el => {
    el.addEventListener('change', calcularPrecio);
});

function calcularPrecio() {
    let adicionales = 0;
    
    adicionales += parseInt(document.getElementById('crema').value);
    adicionales += parseInt(document.getElementById('relleno').value);
    
    if(document.getElementById('extra1').checked) adicionales += 20;
    if(document.getElementById('extra2').checked) adicionales += 12;
    if(document.getElementById('extra3').checked) adicionales += 25;
    if(document.getElementById('extra4').checked) adicionales += 10;

    document.getElementById('p-base').innerText = `R$ ${precioBaseActual}`;
    document.getElementById('p-extra').innerText = `R$ ${adicionales}`;
    document.getElementById('p-total').innerText = `R$ ${precioBaseActual + adicionales}`;
}

function cerrarModal() {
    document.getElementById('modalCompra').style.display = "none";
}

function finalizarPedido() {
    const total = document.getElementById('p-total').innerText;
    alert("¡Pedido enviado a Confeitaria Abi!\nTotal: " + total + "\nRecuerda enviar tu comprobante PIX.");
    cerrarModal();
}
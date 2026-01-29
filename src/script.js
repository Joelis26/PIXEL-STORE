// 1. BASE DE DATOS DE PRODUCTOS (Corregida)
const productos = [
    { id: 1, nombre: "SATORU GOJO", precio: 45, cat: "Shonen", img: "https://i.imgur.com/PKnpSK8.jpeg", desc: "El amor es la peor maldición de todas." },
    { id: 2, nombre: "CHOSO", precio: 50, cat: "Shonen", img: "https://i.imgur.com/HfEwzlA.jpeg", desc: "Edición limitada de Choso." },
    { id: 3, nombre: "MONKEY.D LUFFY", precio: 65, cat: "Seinen", img: "https://i.imgur.com/gE3kpTS.jpeg", desc: "El próximo Rey de los Piratas." },
    { id: 4, nombre: "ZENITSU AGATSUMA", precio: 30, cat: "Chibi", img: "https://i.imgur.com/fWjAgJa.jpeg", desc: "Velocidad del rayo." },
    { id: 5, nombre: "RORONOA ZORO", precio: 40, cat: "Seinen", img: "https://i.imgur.com/njSa0Jn.jpeg", desc: "El mejor espadachín del mundo." },
    { id: 6, nombre: "INOSUKE HASHIBIRA", precio: 60, cat: "Chibi", img: "https://i.imgur.com/Fwt7gq4.jpeg", desc: "Si una espada no corta, basta con golpearla para que corte mejor." },
    { id: 7, nombre: "LOID, ANYA Y YOR", precio: 150, cat: "Limited", img: "https://i.imgur.com/pGHhPzY.jpeg", desc: "La familia Forger completa. Solo 50 unidades." },
    { id: 8, nombre: "SUKUNA", precio: 48, cat: "Shonen", img: "https://i.imgur.com/khoYEb6.jpeg", desc: "El Rey de las Maldiciones." }
];

// 2. NAVEGACIÓN SPA
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    
    document.getElementById(pageId).classList.add('active');
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
    
    window.scrollTo(0, 0);
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(item.getAttribute('data-page'));
    });
});

// 3. RENDERIZAR PRODUCTOS
function renderProducts(filter = "all", containerId = "products-container") {
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = "";
    
    const list = filter === "all" ? productos : productos.filter(p => p.cat === filter);
    
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.innerHTML = `
            <div class="img-wrapper">
                <img src="${p.img}" class="product-img" alt="${p.nombre}">
                <div class="card-overlay">VER DETALLES</div>
            </div>
            <div class="product-info">
                <h3 class="product-name" style="font-family:'Press Start 2P'; font-size:0.6rem;">${p.nombre}</h3>
                <p class="price" style="color:#ff00ff;">$${p.precio}.00</p>
                <button class="btn-pixel" onclick="event.stopPropagation(); addToCart()">AGREGAR</button>
            </div>
        `;
        card.onclick = () => openModal(p);
        container.appendChild(card);
    });
}

// 4. LÓGICA DEL MODAL
const modal = document.getElementById("product-modal");
const modalBody = document.getElementById("modal-body");

function openModal(p) {
    modalBody.innerHTML = `
        <img src="${p.img}" style="width:100%; border:4px solid #6930c3; margin-bottom:15px">
        <h2 style="font-family:'Press Start 2P'; font-size:0.8rem; color:#00ffd2">${p.nombre}</h2>
        <p style="margin:15px 0">${p.desc}</p>
        <p class="price" style="display:block; margin-bottom:15px; font-size:1.5rem; color:#ff00ff;">$${p.precio}.00</p>
        <button class="btn-pixel" onclick="addToCart()">AÑADIR AL INVENTARIO</button>
    `;
    modal.style.display = "block";
}

document.querySelector(".close-modal").onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; }

// 5. FILTROS
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.getAttribute('data-cat'));
    });
});

// 6. CARRITO
let count = 0;
function addToCart() {
    count++;
    document.getElementById('cart-count').innerText = count;
    const cart = document.querySelector('.cart-box');
    cart.style.transform = "scale(1.2)";
    setTimeout(() => cart.style.transform = "scale(1)", 200);
}

// CARGA INICIAL
renderProducts("all", "products-container");
renderProducts("all", "featured-container");
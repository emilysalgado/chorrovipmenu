console.log("Menú cargado correctamente");

/* =========================
   DATOS DEL MENÚ (COMPLETO)
========================= */
const menuData = {
    Mekatos: [
        { id: 1, n: "Papas Margarita grande", p: 9000, img: "img/papas-g.png" },
        { id: 2, n: "Papas Margarita pequeña", p: 3000, img: "img/papas-p.png" },
        { id: 3, n: "De todito grande", p: 10000, img: "img/detodito-g.png" },
        { id: 4, n: "De todito pequeño", p: 3000, img: "img/detodito-p.png" },
        { id: 5, n: "Golpe grande", p: 9000, img: "img/golpe.png" },
        { id: 6, n: "Maní", p: 3000, img: "img/mani.png" },
        { id: 7, n: "Bom bum", p: 500, img: "img/bombum.png" },
        { id: 8, n: "Chicle grande", p: 2000, img: "img/chicle-g.png" },
        { id: 9, n: "Chicle individual", p: 500, img: "img/chicle-p.png" }
    ],
    Cervezas: [
        { id: 10, n: "Smirnoff manzana botella", p: 10000, img: "img/smirnoff-botella.png" },
        { id: 11, n: "Smirnoff lata", p: 9000, img: "img/smirnoff-lata.png" },
        { id: 12, n: "Club Colombia", p: 4500, img: "img/club-colombia.png" },
        { id: 13, n: "Cuates", p: 5000, img: "img/cuates.png" },
        { id: 14, n: "Red’s Rosé / Verde", p: 4000, img: "img/reds.png" },
        { id: 15, n: "Light botella", p: 3000, img: "img/light.png" },
        { id: 16, n: "Negra lata", p: 3500, img: "img/negra.png" },
        { id: 17, n: "Budweiser", p: 4000, img: "img/budweiser.png" },
        { id: 18, n: "Costeñita", p: 3000, img: "img/costenita.png" },
        { id: 19, n: "Póker lata o botella", p: 3000, img: "img/poker.png" },
        { id: 20, n: "Costeña Bacana pequeña", p: 3000, img: "img/bacana-p.png" },
        { id: 21, n: "Costeña Bacana grande", p: 3500, img: "img/bacana-g.png" },
        { id: 22, n: "Coronita", p: 4000, img: "img/coronita.png" },
        { id: 23, n: "Stella Artois botella", p: 5000, img: "img/stella-b.png" },
        { id: 24, n: "Stella Artois lata", p: 4000, img: "img/stella-l.png" },
        { id: 25, n: "Heineken lata", p: 4000, img: "img/heineken-l.png" },
        { id: 26, n: "Heineken botella", p: 4000, img: "img/heineken-b.png" },
        { id: 27, n: "Like", p: 4500, img: "img/like.png" },
        { id: 28, n: "Speed Max", p: 3000, img: "img/speedmax.png" },
        { id: 29, n: "Gatorade", p: 6000, img: "img/gatorade.png" },
        { id: 30, n: "Red Bull", p: 12000, img: "img/redbull.png" },
        { id: 31, n: "Bretaña", p: 4000, img: "img/bretana.png" },
        { id: 32, n: "Agua con gas", p: 3000, img: "img/agua-gas.png" },
        { id: 33, n: "Agua grande", p: 2500, img: "img/agua-g.png" },
        { id: 34, n: "Agua pequeña", p: 1500, img: "img/agua-p.png" },
        { id: 35, n: "Electrolic", p: 10000, img: "img/electrolic.png" }
    ],
    Licores: [
        { id: 36, n: "Aguardiente Antioqueño garrafón", p: 130000, img: "img/aguardiente.png" },
        { id: 37, n: "Litro Aguardiente Tapa Verde", p: 85000, img: "img/aguardiente.png" },
        { id: 38, n: "Aguardiente Doble 750 ml", p: 50000, img: "img/aguardiente.png" },
        { id: 39, n: "Aguardiente Sencilla 375 ml", p: 35000, img: "img/aguardiente.png" },
        { id: 40, n: "Amarillo Manzanares Doble", p: 60000, img: "img/amarillo.png" },
        { id: 41, n: "Litro Amarillo Manzanares", p: 85000, img: "img/amarillo.png" },
        { id: 42, n: "Old Parr 750 ml", p: 170000, img: "img/oldparr.png" },
        { id: 43, n: "Old Parr litro", p: 220000, img: "img/oldparr.png" },
        { id: 44, n: "Buchanan’s Master litro", p: 270000, img: "img/buchanans.png" },
        { id: 45, n: "Buchanan’s Master 750 ml", p: 220000, img: "img/buchanans.png" },
        { id: 46, n: "Buchanan’s Deluxe litro", p: 250000, img: "img/buchanans.png" },
        { id: 47, n: "Buchanan’s Deluxe 750 ml", p: 200000, img: "img/buchanans.png" },
        { id: 48, n: "Ron Medellín 3 años litro", p: 85000, img: "img/medellin.png" },
        { id: 49, n: "Ron Medellín 3 años doble", p: 70000, img: "img/medellin.png" },
        { id: 50, n: "Ron Medellín garrafón 2000 ml", p: 145000, img: "img/medellin.png" },
        { id: 51, n: "Ron Medellín 375 ml", p: 40000, img: "img/medellin.png" },
        { id: 52, n: "Ron Medellín 8 años 750 ml", p: 95000, img: "img/medellin8.png" },
        { id: 53, n: "Don Julio Blanco 700 ml", p: 250000, img: "img/donjulio.png" }
    ]
};

/* =========================
   CARRITO + LOCALSTORAGE
========================= */
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

/* =========================
   MOSTRAR PRODUCTOS
========================= */
function filtrar(categoria) {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    menuData[categoria].forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.img}" class="product-img">
            <div class="product-info">
                <h3>${p.n}</h3>
                <p>$${p.p.toLocaleString("es-CO")}</p>
            </div>
            <div class="add-btn" onclick="agregar(${p.id}, '${categoria}')">+</div>
        `;
        container.appendChild(card);
    });
}

/* =========================
   CARRITO
========================= */
function agregar(id, categoria) {
    const prod = menuData[categoria].find(p => p.id === id);
    const item = carrito.find(p => p.id === id);

    if (item) item.cantidad++;
    else carrito.push({ ...prod, cantidad: 1 });

    guardar();
    renderCarrito();
}

function cambiar(id, n) {
    const item = carrito.find(p => p.id === id);
    item.cantidad += n;
    if (item.cantidad <= 0) carrito = carrito.filter(p => p.id !== id);
    guardar();
    renderCarrito();
}

function guardar() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function renderCarrito() {
    let total = 0;
    const cont = document.getElementById("cart-items");
    cont.innerHTML = "";

    carrito.forEach(p => {
        const sub = p.p * p.cantidad;
        total += sub;
        cont.innerHTML += `
            <div class="cart-item">
                <span>${p.n}</span>
                <div>
                    <button onclick="cambiar(${p.id},-1)">-</button>
                    ${p.cantidad}
                    <button onclick="cambiar(${p.id},1)">+</button>
                </div>
                <span>$${sub.toLocaleString("es-CO")}</span>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        "$" + total.toLocaleString("es-CO");
}

/* =========================
   WHATSAPP + FACTURA
========================= */
function enviarWhatsApp() {
    if (!carrito.length) return alert("Carrito vacío");

    const cliente = document.getElementById("cliente").value || "Cliente";
    const hora = new Date().toLocaleString("es-CO");
    let msg = `🛒 Pedido El Chorro VIP%0ACliente: ${cliente}%0A${hora}%0A%0A`;
    let total = 0;

    carrito.forEach(p => {
        total += p.p * p.cantidad;
        msg += `${p.cantidad} x ${p.n}%0A`;
    });

    msg += `%0ATotal: $${total.toLocaleString("es-CO")}`;
    window.open(`https://wa.me/3004531780?text=${msg}`, "_blank");
}

/* =========================
   INIT
========================= */
window.addEventListener("load", () => {
    filtrar("Mekatos");
    renderCarrito();
    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
    }, 1200);
});

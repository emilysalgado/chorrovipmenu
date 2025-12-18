console.log("Menú cargado correctamente");

const menuData = {
    Mekatos: [
        { n: "Papas Margarita grande", p: 9000, img: "img/papas-g.png" },
        { n: "Papas Margarita pequeña", p: 3000, img: "img/papas-p.png" },
        { n: "De todito grande", p: 10000, img: "img/detodito-g.png" },
        { n: "De todito pequeño", p: 3000, img: "img/detodito-p.png" },
        { n: "Golpe grande", p: 9000, img: "img/golpe.png" },
        { n: "Maní", p: 3000, img: "img/mani.png" },
        { n: "Bom bum", p: 500, img: "img/bombum.png" },
        { n: "Chicle grande", p: 2000, img: "img/chicle-g.png" },
        { n: "Chicle individual", p: 500, img: "img/chicle-p.png" }
    ],

    Cervezas: [
        { n: "Smirnoff manzana botella", p: 10000, img: "img/smirnoff-botella.png" },
        { n: "Smirnoff lata", p: 9000, img: "img/smirnoff-lata.png" },
        { n: "Club Colombia", p: 4500, img: "img/club-colombia.png" },
        { n: "Cuates", p: 5000, img: "img/cuates.png" },
        { n: "Red’s Rosé / Verde", p: 4000, img: "img/reds.png" },
        { n: "Light botella", p: 3000, img: "img/light.png" },
        { n: "Negra lata", p: 3500, img: "img/negra.png" },
        { n: "Budweiser", p: 4000, img: "img/budweiser.png" },
        { n: "Costeñita", p: 3000, img: "img/costenita.png" },
        { n: "Póker lata o botella", p: 3000, img: "img/poker.png" },
        { n: "Costeña Bacana pequeña", p: 3000, img: "img/bacana-p.png" },
        { n: "Costeña Bacana grande", p: 3500, img: "img/bacana-g.png" },
        { n: "Coronita", p: 4000, img: "img/coronita.png" },
        { n: "Stella Artois botella", p: 5000, img: "img/stella-b.png" },
        { n: "Stella Artois lata", p: 4000, img: "img/stella-l.png" },
        { n: "Heineken lata", p: 4000, img: "img/heineken-l.png" },
        { n: "Heineken botella", p: 4000, img: "img/heineken-b.png" },
        { n: "Like", p: 4500, img: "img/like.png" },
        { n: "Speed Max", p: 3000, img: "img/speedmax.png" },
        { n: "Gatorade", p: 6000, img: "img/gatorade.png" },
        { n: "Red Bull", p: 12000, img: "img/redbull.png" },
        { n: "Bretaña", p: 4000, img: "img/bretana.png" },
        { n: "Agua con gas", p: 3000, img: "img/agua-gas.png" },
        { n: "Agua grande", p: 2500, img: "img/agua-g.png" },
        { n: "Agua pequeña", p: 1500, img: "img/agua-p.png" },
        { n: "Electrolic", p: 10000, img: "img/electrolic.png" }
    ],

    Licores: [
        { n: "Aguardiente Antioqueño garrafón", p: 130000, img: "img/aguardiente.png" },
        { n: "Litro Aguardiente Tapa Verde", p: 85000, img: "img/aguardiente.png" },
        { n: "Aguardiente Doble 750 ml", p: 50000, img: "img/aguardiente.png" },
        { n: "Aguardiente Sencilla 375 ml", p: 35000, img: "img/aguardiente.png" },
        { n: "Amarillo Manzanares Doble", p: 60000, img: "img/amarillo.png" },
        { n: "Litro Amarillo Manzanares", p: 85000, img: "img/amarillo.png" },
        { n: "Old Parr 750 ml", p: 170000, img: "img/oldparr.png" },
        { n: "Old Parr litro", p: 220000, img: "img/oldparr.png" },
        { n: "Buchanan’s Master litro", p: 270000, img: "img/buchanans.png" },
        { n: "Buchanan’s Master 750 ml", p: 220000, img: "img/buchanans.png" },
        { n: "Buchanan’s Deluxe litro", p: 250000, img: "img/buchanans.png" },
        { n: "Buchanan’s Deluxe 750 ml", p: 200000, img: "img/buchanans.png" },
        { n: "Ron Medellín 3 años litro", p: 85000, img: "img/medellin.png" },
        { n: "Ron Medellín 3 años doble", p: 70000, img: "img/medellin.png" },
        { n: "Ron Medellín garrafón 2000 ml", p: 145000, img: "img/medellin.png" },
        { n: "Ron Medellín 375 ml", p: 40000, img: "img/medellin.png" },
        { n: "Ron Medellín 8 años 750 ml", p: 95000, img: "img/medellin8.png" },
        { n: "Don Julio Blanco 700 ml", p: 250000, img: "img/donjulio.png" }
    ]
};

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
        filtrar("Mekatos");
    }, 3000);
});

function filtrar(categoria) {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    const section = document.createElement("div");
    section.className = "menu-section";

    const title = document.createElement("h2");
    title.className = "neon-text-cyan";
    title.textContent = categoria.toUpperCase();
    title.style.textAlign = "center";

    section.appendChild(title);

    menuData[categoria].forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.img}" class="product-img" alt="${p.n}">
            <div class="product-info">
                <h3>${p.n}</h3>
                <p>$${p.p.toLocaleString("es-CO")}</p>
            </div>
            <div class="add-btn">+</div>
        `;
        section.appendChild(card);
    });

    container.appendChild(section);
}

document.querySelectorAll(".btn-neon").forEach(btn => {
    btn.addEventListener("click", () => filtrar(btn.dataset.cat));
});


window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
        filtrar("Mekatos");
    }, 1200);
});


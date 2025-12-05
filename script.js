function mostrar(id) {
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("oculto"));
    const izq = document.getElementById("col-izq-numeros");
    const der = document.getElementById("col-der-objetos");
    if (izq && der) { izq.innerHTML = ""; der.innerHTML = ""; }
    document.getElementById(id).classList.remove("oculto");
    if (id === "juego-numeros") generarJuegoNumeros();
}

function playSound(id) {
    const audio = document.getElementById(id);
    if (audio) {
        audio.currentTime = 0; // reinicia el audio si se pulsa varias veces
        audio.play();
    }
}


/* Juego números */
const numeros = [
    {id:1,cantidad:1},{id:2,cantidad:2},{id:3,cantidad:3},{id:4,cantidad:4},{id:5,cantidad:5}
];

function generarJuegoNumeros() {
    const izq = document.getElementById("col-izq-numeros");
    const der = document.getElementById("col-der-objetos");

    izq.innerHTML = "";
    der.innerHTML = "";

    // Números a la izquierda
    let numsBarajados = [...numeros].sort(() => Math.random() - 0.5);

    // Objetos a la derecha en diferente orden
    let objsBarajados;
    do {
        objsBarajados = [...numeros].sort(() => Math.random() - 0.5);
    } while (objsBarajados.map(n => n.id).join() === numsBarajados.map(n => n.id).join());

    // Crear números
    numsBarajados.forEach(n => {
        const div = document.createElement("div");
        div.className = "item-numero";
        div.dataset.id = n.id;
        div.textContent = n.id;
        izq.appendChild(div);
    });

    // Crear objetos
    objsBarajados.forEach(n => {
        const div = document.createElement("div");
        div.className = "item-objeto";
        div.dataset.id = n.id;
        div.innerHTML = Array(n.cantidad).fill("⚽").join(" ");
        der.appendChild(div);
    });

    let seleccion = null;
    let aciertos = 0;

    document.querySelectorAll(".item-numero, .item-objeto").forEach(el => {
        el.onclick = () => {
            if (!seleccion) {
                seleccion = el;
                el.style.background = "#ffe066";
            } else {
                if (seleccion.dataset.id === el.dataset.id && seleccion !== el) {
                    seleccion.style.background = "#c7ffcf";
                    el.style.background = "#c7ffcf";

                    lanzarConfeti(); // 🎉 Confeti al acertar

                    aciertos++;
                    if (aciertos === numeros.length) {
                        setTimeout(() => {
                            alert("🎉 ¡Muy bien! Completaste todos los números 🎉");
                            generarJuegoNumeros(); // reinicia el juego
                        }, 500);
                    }
                } else {
                    seleccion.style.background = "#ffffff";
                }
                seleccion = null;
            }
        };
    });
}

/* 🎉 Confeti animado */
function lanzarConfeti() {
    const emojis = ["🎈","🎉","✨","🎊","💫"];
    for (let i = 0; i < 25; i++) {
        const confeti = document.createElement("div");
        confeti.className = "confeti";
        confeti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confeti.style.left = Math.random() * 90 + "vw";
        confeti.style.fontSize = (Math.random() * 25 + 20) + "px";
        confeti.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
        confeti.style.color = `hsl(${Math.random()*360}, 80%, 60%)`;
        document.body.appendChild(confeti);
        setTimeout(() => confeti.remove(), 2500);
    }
}


/* Comentarios */
function guardarComentario(){
    const texto=document.getElementById("coment-text").value.trim();
    const estrellas=document.getElementById("coment-stars").value;
    if(texto===""){ alert("Escribe un comentario"); return; }
    let comentarios=JSON.parse(localStorage.getItem("comentarios"))||[];
    comentarios.push({texto:texto,estrellas:estrellas,fecha:new Date().toLocaleString()});
    localStorage.setItem("comentarios",JSON.stringify(comentarios));
    mostrarComentarios();
    document.getElementById("coment-text").value="";
    document.getElementById("coment-stars").value="0";
}

function mostrarComentarios() {
    const contenedor = document.getElementById("lista-comentarios");
    contenedor.innerHTML = "";
    const comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    comentarios.forEach(c => {
        const div = document.createElement("div");
        div.className = "comentario-box-nuevo"; // contenedor moderno

        const estrellasNum = parseInt(c.estrellas, 10);

        // Clase de color según calificación
        let claseEstrellas = "";
        if (estrellasNum <= 2) claseEstrellas = "estrellas-rojo";
        else if (estrellasNum === 3) claseEstrellas = "estrellas-amarillo";
        else claseEstrellas = "estrellas-verde";

        div.innerHTML = `
            <div class="coment-header">
                <span class="coment-estrellas ${claseEstrellas}">${"⭐".repeat(estrellasNum)}</span>
                <small>${c.fecha}</small>
            </div>
            <p class="coment-texto">${c.texto}</p>
        `;

        contenedor.appendChild(div);
    });
}

window.onload=()=>{ mostrarComentarios(); };


/* ================= BASE DE DATOS ================= */
const TABLA_DATA = {
    H: {n:"Hidrógeno", m:1.008}, He:{n:"Helio", m:4.003}, Li:{n:"Litio", m:6.94}, C:{n:"Carbono", m:12.01},
    N: {n:"Nitrógeno", m:14.01}, O:{n:"Oxígeno", m:16.00}, Na:{n:"Sodio", m:22.99}, Mg:{n:"Magnesio", m:24.30},
    Al:{n:"Aluminio", m:26.98}, S:{n:"Azufre", m:32.06}, Cl:{n:"Cloro", m:35.45}, K:{n:"Potasio", m:39.10},
    Ca:{n:"Calcio", m:40.08}, Fe:{n:"Hierro", m:55.85}, Cu:{n:"Cobre", m:63.55}, Zn:{n:"Zinc", m:65.38},
    Ag:{n:"Plata", m:107.87}, Au:{n:"Oro", m:196.97}
};

const SUSTANCIAS_LAB = {
    limon: { nombre: "Jugo de Limón", ph: 2.0, color: "#ff4757", tipo: "Ácido" },
    agua:  { nombre: "Agua Pura", ph: 7.0, color: "#2ed573", tipo: "Neutro" },
    jabon: { nombre: "Jabón Líquido", ph: 10.0, color: "#1e90ff", tipo: "Base" },
    lejia: { nombre: "Lejía", ph: 13.0, color: "#574b90", tipo: "Base Fuerte" }
};

/* ================= LAB pH ================= */
function medirPH(clave) {
    const data = SUSTANCIAS_LAB[clave];
    const liquid = document.getElementById('liquid');
    
    liquid.style.height = "75%";
    liquid.style.backgroundColor = data.color;
    liquid.style.boxShadow = `0 0 20px ${data.color}`;

    document.getElementById('lab-result').style.display = "block";
    document.getElementById('res-titulo').innerText = data.nombre;
    document.getElementById('res-ph').innerText = data.ph.toFixed(1);
    document.getElementById('res-ph').style.color = data.color;
    const tag = document.getElementById('res-tipo');
    tag.innerText = data.tipo;
    tag.style.backgroundColor = data.color;
    tag.style.color = (clave === 'limon' || clave === 'agua') ? '#000' : '#fff';
}

/* ================= GASES (BOYLE) ================= */
function actualizarGas() {
    const val = parseInt(document.getElementById('pistonSlider').value);
    const piston = document.getElementById('piston');
    const dots = document.querySelectorAll('.dot');
    
    // Top 0% (Arriba) a Top 70% (Abajo)
    piston.style.top = (val / 100) * 70 + "%";
    
    // P aumenta, V disminuye
    let presion = 1 + (val / 25); 
    let volumen = 10 / presion;
    
    document.getElementById('val-presion').innerText = presion.toFixed(2);
    document.getElementById('val-volumen').innerText = volumen.toFixed(2);

    // Velocidad de animación
    let speed = 3 - (val / 40); 
    if(speed < 0.3) speed = 0.3;
    dots.forEach(d => d.style.animationDuration = speed + "s");
}

/* ================= HERRAMIENTAS ================= */
function calcularMasa() {
    let formula = document.getElementById('inputFormula').value.trim();
    let regex = /([A-Z][a-z]?)(\d*)/g;
    let masaTotal = 0, match, encontrado = false;

    while ((match = regex.exec(formula)) !== null) {
        encontrado = true;
        let simbolo = match[1];
        let cantidad = match[2] === "" ? 1 : parseInt(match[2]);
        
        if(TABLA_DATA[simbolo]) masaTotal += TABLA_DATA[simbolo].m * cantidad;
        else { document.getElementById('masa-resultado').innerHTML = "Error <span class='unit'>?</span>"; return; }
    }
    document.getElementById('masa-resultado').innerHTML = encontrado ? masaTotal.toFixed(2) + " <span class='unit'>g/mol</span>" : "---";
}

function buscarElemento() {
    let input = document.getElementById('inputElemento').value.trim();
    let simbolo = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    let datos = TABLA_DATA[simbolo];

    if(datos) {
        document.getElementById('ficha-elemento').style.display = "flex";
        document.getElementById('el-symbol').innerText = simbolo;
        document.getElementById('el-name').innerText = datos.n;
        document.getElementById('el-mass').innerText = datos.m;
    } else alert("Prueba Fe, Au, O, H...");
}

/* ================= TRIVIA ================= */
const PREGUNTAS = [
    { q: "¿Símbolo del Oro?", opts: ["Ag", "Au", "Or", "Fe"], a: 1 },
    { q: "¿pH neutro?", opts: ["0", "7", "14", "5"], a: 1 },
    { q: "¿Fórmula del agua?", opts: ["HO2", "H2O", "O2H", "AgU"], a: 1 },
    { q: "¿Gas que respiramos?", opts: ["Oxígeno", "Helio", "Carbono", "Nitrógeno"], a: 0 },
    { q: "¿Partícula negativa?", opts: ["Protón", "Neutrón", "Electrón", "Núcleo"], a: 2 }
];
let indicePregunta = 0;

function cargarTrivia() {
    const p = PREGUNTAS[indicePregunta];
    document.getElementById('quiz-question').innerText = p.q;
    const areaOpciones = document.getElementById('quiz-options');
    areaOpciones.innerHTML = "";
    document.getElementById('quiz-feedback').innerText = "";

    p.opts.forEach((texto, i) => {
        let btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.innerText = texto;
        btn.onclick = () => checkRespuesta(i, btn);
        areaOpciones.appendChild(btn);
    });
}

function checkRespuesta(index, btn) {
    const correcta = PREGUNTAS[indicePregunta].a;
    const botones = document.querySelectorAll('.quiz-btn');
    botones.forEach(b => b.disabled = true);

    if(index === correcta) {
        btn.classList.add('correct');
        document.getElementById('quiz-feedback').innerText = "¡Correcto! 🧠";
        document.getElementById('quiz-feedback').style.color = "#2ed573";
    } else {
        btn.classList.add('wrong');
        botones[correcta].classList.add('correct');
        document.getElementById('quiz-feedback').innerText = "Incorrecto.";
        document.getElementById('quiz-feedback').style.color = "#ff4757";
    }
}

function siguientePregunta() {
    indicePregunta++;
    if(indicePregunta >= PREGUNTAS.length) indicePregunta = 0;
    cargarTrivia();
}

cargarTrivia();
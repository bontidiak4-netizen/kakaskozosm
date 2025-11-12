const tablaMeret = 5;
const hajoSzam = 3;
let jatekosHajok = [];
let gepHajok = [];
let jatekosTalalat = 0;
let gepTalalat = 0;
let jelenlegiJatekos = 'elhelyezes';

function tablaLetrehoz() {
    const jatekosTabla = document.getElementById('playerBoard');
    const gepTabla = document.getElementById('computerBoard');
    jatekosTabla.innerHTML = '';
    gepTabla.innerHTML = '';
    for (let i = 0; i < tablaMeret * tablaMeret; i++) {
        // Játékos tábla
        const jCell = document.createElement('div');
        jCell.className = 'cell';
        jCell.dataset.index = i;
        jCell.addEventListener('click', jatekosHajoKatt);
        jatekosTabla.appendChild(jCell);
        // Számítógép tábla
        const gCell = document.createElement('div');
        gCell.className = 'cell';
        gCell.dataset.index = i;
        gCell.addEventListener('click', gepTablaKatt);
        gepTabla.appendChild(gCell);
    }
}

function hajoElhelyezRandom() {
    let poziciok = [];
    while (poziciok.length < hajoSzam) {
        let poz = Math.floor(Math.random() * tablaMeret * tablaMeret);
        if (!poziciok.includes(poz)) poziciok.push(poz);
    }
    return poziciok;
}

function jatekIndit() {
    jatekosHajok = [];
    gepHajok = hajoElhelyezRandom();
    jatekosTalalat = 0;
    gepTalalat = 0;
    jelenlegiJatekos = 'elhelyezes';
    tablaLetrehoz();
    tablaFrissit();
    statuszBeallit('Válaszd ki a 3 hajó helyét a saját tábládon!');
}

function statuszBeallit(szoveg) {
    document.getElementById('status').textContent = szoveg;
}

function jatekosHajoKatt(e) {
    if (jelenlegiJatekos !== 'elhelyezes') return;
    const idx = Number(e.target.dataset.index);
    if (jatekosHajok.includes(idx)) {
        jatekosHajok = jatekosHajok.filter(i => i !== idx);
        e.target.classList.remove('ship');
    } else {
        if (jatekosHajok.length < hajoSzam) {
            jatekosHajok.push(idx);
            e.target.classList.add('ship');
        }
    }
    if (jatekosHajok.length === hajoSzam) {
        jelenlegiJatekos = 'jatekos';
        tablaFrissit();
        statuszBeallit('Hajók elhelyezve! Kattints a számítógép tábláján!');
    }
}

function gepTablaKatt(e) {
    if (jelenlegiJatekos !== 'jatekos') return;
    const idx = Number(e.target.dataset.index);
    if (e.target.classList.contains('hit') || e.target.classList.contains('miss')) return;
    if (gepHajok.includes(idx)) {
        e.target.classList.add('hit');
        jatekosTalalat++;
        gepHajok = gepHajok.filter(i => i !== idx);
        statuszBeallit('Talált!');
        if (jatekosTalalat === hajoSzam) {
            statuszBeallit('Nyertél! 🎉');
            hajokFelfed('jatekos');
            return;
        }
    } else {
        e.target.classList.add('miss');
        statuszBeallit('Mellé!');
    }
    jelenlegiJatekos = 'gep';
    setTimeout(gepLep, 700);
}

function gepLep() {
    statuszBeallit('Számítógép lép...');
    let lehetosegek = Array.from({length: tablaMeret * tablaMeret}, (_, i) => i)
        .filter(i => {
            const cell = document.querySelector(`#playerBoard .cell[data-index='${i}']`);
            return !cell.classList.contains('hit') && !cell.classList.contains('miss');
        });
    let idx = lehetosegek[Math.floor(Math.random() * lehetosegek.length)];
    let cell = document.querySelector(`#playerBoard .cell[data-index='${idx}']`);
    if (jatekosHajok.includes(idx)) {
        cell.classList.add('hit');
        gepTalalat++;
        jatekosHajok = jatekosHajok.filter(i => i !== idx);
        statuszBeallit('A gép talált!');
        if (gepTalalat === hajoSzam) {
            statuszBeallit('Vesztettél! 😢');
            hajokFelfed('gep');
            return;
        }
    } else {
        cell.classList.add('miss');
        statuszBeallit('A gép mellélőtt!');
    }
    jelenlegiJatekos = 'jatekos';
}

function tablaFrissit() {
    document.querySelectorAll('#playerBoard .cell').forEach(cell => {
        cell.classList.remove('hit', 'miss', 'ship');
        if (jatekosHajok.includes(Number(cell.dataset.index))) {
            cell.classList.add('ship');
        }
    });
    document.querySelectorAll('#computerBoard .cell').forEach(cell => {
        cell.classList.remove('hit', 'miss');
    });
}

function hajokFelfed(tabla) {
    if (tabla === 'jatekos') {
        gepHajok.forEach(i => {
            const cell = document.querySelector(`#computerBoard .cell[data-index='${i}']`);
            cell.classList.add('ship');
        });
    } else {
        jatekosHajok.forEach(i => {
            const cell = document.querySelector(`#playerBoard .cell[data-index='${i}']`);
            cell.classList.add('ship');
        });
    }
}

document.getElementById('restartBtn').onclick = jatekIndit;
window.onload = jatekIndit;

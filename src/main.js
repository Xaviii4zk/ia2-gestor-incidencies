import './style.css'

import {
    obtenirIncidencies,
    obtenirErrorCarrega,
    afegirIncidencia,
    actualitzarIncidencia,
    eliminarIncidencia,
    filtrarIncidencies
} from './services/incidenciesService.js'

import { Llistat } from './components/Llistat.js'
import { Detall } from './components/Detall.js'
import { Formulari } from './components/Formulari.js'
import { obtenirRuta, iniciarRouter } from './router.js'

const incidencies = obtenirIncidencies();
let filtreEstat = 'tots';

const aplicacio = document.querySelector('#app');

aplicacio.innerHTML = `
    <main>
        <h1>Gestor d'incidències</h1>

        <nav>
            <a href="#/incidencies">Llistat d'incidències</a>
            <a href="#/incidencies/nova">Nova incidència</a>
        </nav>

        <section id="vista"></section>
    </main>
`;

const vista = document.querySelector('#vista');

function mostrarVista() {
    const ruta = obtenirRuta();

    const errorCarrega = obtenirErrorCarrega();

    if (errorCarrega !== '') {
        vista.innerHTML = `
            <h2>Error</h2>
            <p>${errorCarrega}</p>
        `;
        return;
    }

    if (ruta.vista === 'llistat') {
        const incidenciesFiltrades = filtrarIncidencies(filtreEstat);

        vista.innerHTML = Llistat(
            incidenciesFiltrades,
            filtreEstat,
            incidencies.length
        );
    }
    else if (ruta.vista === 'nova') {
        vista.innerHTML = Formulari();
    }
    else if (ruta.vista === 'editar') {
        let incidenciaTrobada = null;

        for (const incidencia of incidencies) {
            if (incidencia.id === Number(ruta.id)) {
                incidenciaTrobada = incidencia;
            }
        }

        if (incidenciaTrobada !== null) {
            vista.innerHTML = Formulari(incidenciaTrobada, {}, 'editar');
        }
        else {
            vista.innerHTML = `
                <h2>Incidència no trobada</h2>
                <p>No existeix cap incidència amb aquest ID.</p>
                <a href="#/incidencies">Tornar al llistat</a>
            `;
        }
    }
    else if (ruta.vista === 'detall') {
        let incidenciaTrobada = null;

        for (const incidencia of incidencies) {
            if (incidencia.id === Number(ruta.id)) {
                incidenciaTrobada = incidencia;
            }
        }

        if (incidenciaTrobada !== null) {
            vista.innerHTML = Detall(incidenciaTrobada);
        }
        else {
            vista.innerHTML = `
                <h2>Incidència no trobada</h2>
                <p>No existeix cap incidència amb aquest ID.</p>
                <a href="#/incidencies">Tornar al llistat</a>
            `;
        }
    }
    else {
        vista.innerHTML = `
            <h2>Ruta no trobada</h2>
            <p>La pàgina que busques no existeix.</p>
            <a href="#/incidencies">Tornar al llistat</a>
        `;
    }
}

function gestionarFormulario(evento) {

    if (evento.target.id !== 'formulariIncidencia') {
        return;
    }

    evento.preventDefault();

    const ruta = obtenirRuta();

    const datos = {
        titol: evento.target.elements.titol.value,
        descripcio: evento.target.elements.descripcio.value,
        assignat: evento.target.elements.assignat.value,
        estat: evento.target.elements.estat.value,
        prioritat: evento.target.elements.prioritat.value
    };

    const errors = {};

    if (datos.titol.trim() === '') {
        errors.titol = 'El títol és obligatori.';
    }

    if (datos.descripcio.trim() === '') {
        errors.descripcio = 'La descripció és obligatòria.';
    }

    if (datos.assignat.trim() === '') {
        errors.assignat = 'La persona assignada és obligatòria.';
    }

    if (datos.estat === '') {
        errors.estat = 'Has de seleccionar un estat.';
    }

    if (datos.prioritat === '') {
        errors.prioritat = 'Has de seleccionar una prioritat.';
    }

    if (Object.keys(errors).length > 0) {

        if (ruta.vista === 'editar') {
            vista.innerHTML = Formulari(datos, errors, 'editar');
        }
        else {
            vista.innerHTML = Formulari(datos, errors);
        }

    }
    else {

        const incidencia = {
            titol: datos.titol.trim(),
            descripcio: datos.descripcio.trim(),
            assignat: datos.assignat.trim(),
            estat: datos.estat,
            prioritat: datos.prioritat
        };

        try {

            if (ruta.vista === 'editar') {

                const incidenciaActualitzada = actualitzarIncidencia(
                    Number(ruta.id),
                    incidencia
                );

                if (incidenciaActualitzada !== null) {
                    window.location.hash = `#/incidencies/${incidenciaActualitzada.id}`;
                }

            }
            else {

                const novaIncidencia = afegirIncidencia(incidencia);

                window.location.hash = `#/incidencies/${novaIncidencia.id}`;
            }

        } catch (error) {
            alert(error.message);
        }
    }
}

aplicacio.addEventListener('submit', gestionarFormulario);

aplicacio.addEventListener('click', function(evento) {

    let boto = evento.target;

    boto = boto.closest('[data-action="eliminar"]');

    if (boto !== null) {

        const id = Number(boto.dataset.id);

        const confirmacio = confirm('Segur que vols eliminar aquesta incidència?');

        if (confirmacio) {
            try {
                eliminarIncidencia(id);
                mostrarVista();
            } catch (error) {
                alert(error.message);
            }
        }
    }

});

aplicacio.addEventListener('change', function(evento) {
    if (evento.target.id === 'filtreEstat') {
        filtreEstat = evento.target.value;
        mostrarVista();
    }
});

iniciarRouter(mostrarVista);
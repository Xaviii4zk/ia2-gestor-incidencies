const clau = 'incidencies';

const dadesMostra = [
    {
        id: 1,
        titol: "Error en iniciar sessió",
        descripcio: "No es pot iniciar sessió a l'aplicació.",
        estat: "obert",
        prioritat: "alta",
        dataCreacio: "2026-11-20",
        assignat: "Xavi"
    },
    {
        id: 2,
        titol: "Problema amb el menú",
        descripcio: "El menú principal no es mostra correctament.",
        estat: "en procés",
        prioritat: "mitjana",
        dataCreacio: "2026-11-21",
        assignat: "Maria"
    },
    {
        id: 3,
        titol: "Actualització de perfil",
        descripcio: "No es guarden els canvis del perfil.",
        estat: "tancat",
        prioritat: "baixa",
        dataCreacio: "2026-11-22",
        assignat: "Pau"
    }
];

let incidencies = [];
let errorCarrega = '';

function validarIncidencies(dades) {
    if (!Array.isArray(dades)) {
        return false;
    }

    for (const incidencia of dades) {
        if (typeof incidencia.id !== 'number' ||
            incidencia.id <= 0 ||
            incidencia.id % 1 !== 0) {
            return false;
        }

        if (typeof incidencia.titol !== 'string' ||
            typeof incidencia.descripcio !== 'string' ||
            typeof incidencia.estat !== 'string' ||
            typeof incidencia.prioritat !== 'string' ||
            typeof incidencia.dataCreacio !== 'string' ||
            typeof incidencia.assignat !== 'string') {
            return false;
        }

        if (incidencia.titol === '' ||
            incidencia.descripcio === '' ||
            incidencia.assignat === '') {
            return false;
        }

        for (const altraIncidencia of dades) {
            if (incidencia.id === altraIncidencia.id &&
                incidencia !== altraIncidencia) {
                return false;
            }
        }
    }

    return true;
}

function guardarIncidencies() {
    try {
        localStorage.setItem(clau, JSON.stringify(incidencies));
    } catch (error) {
        throw new Error('No s\'han pogut desar les incidències.');
    }
}

function carregarIncidencies() {
    try {
        const dadesGuardades = localStorage.getItem(clau);

        if (dadesGuardades === null) {
            incidencies = dadesMostra;
            guardarIncidencies();
        } else {
            const dades = JSON.parse(dadesGuardades);

            if (validarIncidencies(dades) === false) {
                throw new Error('Les dades no són vàlides.');
            }

            incidencies = dades;
        }
    } catch (error) {
        incidencies = [];
        errorCarrega = 'No s\'han pogut carregar les incidències. Les dades poden estar malmeses.';
    }
}

carregarIncidencies();

export function obtenirErrorCarrega() {
    return errorCarrega;
}

export function obtenirIncidencies() {
    return incidencies;
}

export function afegirIncidencia(incidencia) {

    let id = 1;

    for (const element of incidencies) {
        if (element.id >= id) {
            id = element.id + 1;
        }
    }

    const novaIncidencia = {
        id: id,
        titol: incidencia.titol,
        descripcio: incidencia.descripcio,
        estat: incidencia.estat,
        prioritat: incidencia.prioritat,
        dataCreacio: new Date().toISOString().split('T')[0],
        assignat: incidencia.assignat
    };

    incidencies.push(novaIncidencia);

    try {
        guardarIncidencies();
    } catch (error) {
        incidencies.pop();
        throw error;
    }

    return novaIncidencia;
}

export function actualitzarIncidencia(id, dades) {

    for (const incidencia of incidencies) {

        if (incidencia.id === id) {

            const titolAnterior = incidencia.titol;
            const descripcioAnterior = incidencia.descripcio;
            const assignatAnterior = incidencia.assignat;
            const estatAnterior = incidencia.estat;
            const prioritatAnterior = incidencia.prioritat;

            incidencia.titol = dades.titol;
            incidencia.descripcio = dades.descripcio;
            incidencia.assignat = dades.assignat;
            incidencia.estat = dades.estat;
            incidencia.prioritat = dades.prioritat;

            try {
                guardarIncidencies();
            } catch (error) {
                incidencia.titol = titolAnterior;
                incidencia.descripcio = descripcioAnterior;
                incidencia.assignat = assignatAnterior;
                incidencia.estat = estatAnterior;
                incidencia.prioritat = prioritatAnterior;

                throw error;
            }

            return incidencia;
        }
    }

    return null;
}

export function eliminarIncidencia(id) {

    for (let i = 0; i < incidencies.length; i++) {

        if (incidencies[i].id === id) {

            const incidenciaEliminada = incidencies[i];

            incidencies.splice(i, 1);

            try {
                guardarIncidencies();
            } catch (error) {
                incidencies.splice(i, 0, incidenciaEliminada);
                throw error;
            }

            return true;
        }
    }

    return false;
}

export function filtrarIncidencies(estat) {

    let resultat = [];

    for (const incidencia of incidencies) {

        if (estat === 'tots' || incidencia.estat === estat) {
            resultat.push(incidencia);
        }
    }

    return resultat;
}
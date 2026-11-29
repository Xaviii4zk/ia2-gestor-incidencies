let incidencies = [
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

    return novaIncidencia;
}

export function actualitzarIncidencia(id, dades) {

    for (const incidencia of incidencies) {

        if (incidencia.id === id) {

            incidencia.titol = dades.titol;
            incidencia.descripcio = dades.descripcio;
            incidencia.assignat = dades.assignat;
            incidencia.estat = dades.estat;
            incidencia.prioritat = dades.prioritat;

            return incidencia;
        }
    }

    return null;
}

export function eliminarIncidencia(id) {
    for (let i = 0; i < incidencies.length; i++) {
        if (incidencies[i].id === id) {
            incidencies.splice(i, 1);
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
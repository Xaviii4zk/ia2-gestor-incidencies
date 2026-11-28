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
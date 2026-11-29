export function obtenirRuta() {
    const ruta = window.location.hash;

    if (ruta === '' || ruta === '#/incidencies') {
        return {
            vista: 'llistat'
        };
    } 

    else if (ruta.startsWith('#/incidencies/')) {
        const id = ruta.split('/')[2];

        return {
            vista: 'detall',
            id: id
        };
    } 

    else {
        return {
            vista: 'desconeguda'
        };
    }
}

export function iniciarRouter(funcioMostrarVista) {
    window.addEventListener('hashchange', funcioMostrarVista);

    funcioMostrarVista();
}
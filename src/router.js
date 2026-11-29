export function obtenirRuta() {
    const ruta = window.location.hash;

    if (ruta === '' || ruta === '#/incidencies') {
        return {
            vista: 'llistat'
        };
    }
    else if (ruta === '#/incidencies/nova') {
        return {
            vista: 'nova'
        };
    }
}

export function iniciarRouter(funcioMostrarVista) {
    window.addEventListener('hashchange', funcioMostrarVista);

    funcioMostrarVista();
}
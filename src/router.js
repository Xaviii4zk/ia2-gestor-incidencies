
export function obtenirRuta() {
    const ruta = window.location.hash;
    const partes = ruta.split('/');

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
    else if (partes.length === 4) {
        if (partes[1] === 'incidencies' && partes[3] === 'editar' && partes[2] !== '') {
            return {
                vista: 'editar',
                id: partes[2]
            };
        }
    }
    else if (partes.length === 3) {
        if (partes[1] === 'incidencies' && partes[2] !== '') {
            return {
                vista: 'detall',
                id: partes[2]
            };
        }
    }

    return {
        vista: 'desconeguda'
    };
}

export function iniciarRouter(funcioMostrarVista) {
    window.addEventListener('hashchange', funcioMostrarVista);

    funcioMostrarVista();
}
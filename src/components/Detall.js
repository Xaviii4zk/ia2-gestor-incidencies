function protegerHTML(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function Detall(incidencia) {
    return `
        <h2>Detall de la incidència</h2>

        <p><strong>ID:</strong> ${protegerHTML(incidencia.id)}</p>
        <p><strong>Títol:</strong> ${protegerHTML(incidencia.titol)}</p>
        <p><strong>Descripció:</strong> ${protegerHTML(incidencia.descripcio)}</p>
        <p><strong>Estat:</strong> ${protegerHTML(incidencia.estat)}</p>
        <p><strong>Prioritat:</strong> ${protegerHTML(incidencia.prioritat)}</p>
        <p><strong>Data de creació:</strong> ${protegerHTML(incidencia.dataCreacio)}</p>
        <p><strong>Assignat:</strong> ${protegerHTML(incidencia.assignat)}</p>

        <a href="#/incidencies/${protegerHTML(incidencia.id)}/editar">
            Editar incidència
        </a>

        <a href="#/incidencies">Tornar al llistat</a>
    `;
}
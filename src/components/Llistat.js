function protegerHTML(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function Llistat(incidencies) {

    let files = '';

    if (incidencies.length === 0) {
        return `
            <h2>Llistat d'incidències</h2>
            <p>No hi ha incidències registrades.</p>
        `;
    }

    for (const incidencia of incidencies) {
        files += `
            <tr>
                <td>
                    <a href="#/incidencies/${protegerHTML(incidencia.id)}">
                        ${protegerHTML(incidencia.id)}
                    </a>
                </td>
                <td>${protegerHTML(incidencia.titol)}</td>
                <td>${protegerHTML(incidencia.descripcio)}</td>
                <td>${protegerHTML(incidencia.estat)}</td>
                <td>${protegerHTML(incidencia.prioritat)}</td>
                <td>${protegerHTML(incidencia.dataCreacio)}</td>
                <td>${protegerHTML(incidencia.assignat)}</td>
                <td>
                    <button type="button" class="boto-eliminar" data-action="eliminar" data-id="${protegerHTML(incidencia.id)}">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    }

    return `
        <h2>Llistat d'incidències</h2>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Títol</th>
                    <th>Descripció</th>
                    <th>Estat</th>
                    <th>Prioritat</th>
                    <th>Data de creació</th>
                    <th>Assignat</th>
                    <th>Accions</th>
                </tr>
            </thead>
            <tbody>
                ${files}
            </tbody>
        </table>
    `;
}
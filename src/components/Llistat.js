function protegerHTML(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function Llistat(incidencies, filtreEstat, totalIncidencies) {
    let files = '';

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

    let missatge = '';

    if (totalIncidencies === 0) {
        missatge = '<p>No hi ha incidències registrades.</p>';
    }
    else if (incidencies.length === 0) {
        missatge = '<p>No hi ha incidències amb aquest estat.</p>';
    }

    let taula = '';

    if (incidencies.length > 0) {
        taula = `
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

    return `
        <h2>Llistat d'incidències</h2>

        <label class="etiqueta-filtre" for="filtreEstat">Filtrar per estat:</label>
        <select id="filtreEstat">
            <option value="tots" ${filtreEstat === 'tots' ? 'selected' : ''}>Totes</option>
            <option value="obert" ${filtreEstat === 'obert' ? 'selected' : ''}>Obert</option>
            <option value="en procés" ${filtreEstat === 'en procés' ? 'selected' : ''}>En procés</option>
            <option value="tancat" ${filtreEstat === 'tancat' ? 'selected' : ''}>Tancat</option>
        </select>

        ${missatge}
        ${taula}
    `;
}
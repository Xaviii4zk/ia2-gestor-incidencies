
function protegerHTML(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function Formulari(incidencia = {}, errors = {}, mode = 'nova') {

    let titolFormulari = 'Nova incidència';

    if (mode === 'editar') {
        titolFormulari = 'Editar incidència';
    }

    return `
        <h2>${titolFormulari}</h2>

        <form id="formulariIncidencia">
            <label for="titol">Títol:</label>
            <input type="text" id="titol" name="titol" value="${protegerHTML(incidencia.titol || '')}">
            <p>${protegerHTML(errors.titol || '')}</p>

            <label for="descripcio">Descripció:</label>
            <textarea id="descripcio" name="descripcio">${protegerHTML(incidencia.descripcio || '')}</textarea>
            <p>${protegerHTML(errors.descripcio || '')}</p>

            <label for="assignat">Persona assignada:</label>
            <input type="text" id="assignat" name="assignat" value="${protegerHTML(incidencia.assignat || '')}">
            <p>${protegerHTML(errors.assignat || '')}</p>

            <label for="estat">Estat:</label>
            <select id="estat" name="estat">
                <option value="">Selecciona un estat</option>
                <option value="obert" ${incidencia.estat === 'obert' ? 'selected' : ''}>Obert</option>
                <option value="en procés" ${incidencia.estat === 'en procés' ? 'selected' : ''}>En procés</option>
                <option value="tancat" ${incidencia.estat === 'tancat' ? 'selected' : ''}>Tancat</option>
            </select>
            <p>${protegerHTML(errors.estat || '')}</p>

            <label for="prioritat">Prioritat:</label>
            <select id="prioritat" name="prioritat">
                <option value="">Selecciona una prioritat</option>
                <option value="alta" ${incidencia.prioritat === 'alta' ? 'selected' : ''}>Alta</option>
                <option value="mitjana" ${incidencia.prioritat === 'mitjana' ? 'selected' : ''}>Mitjana</option>
                <option value="baixa" ${incidencia.prioritat === 'baixa' ? 'selected' : ''}>Baixa</option>
            </select>
            <p>${protegerHTML(errors.prioritat || '')}</p>

            <button type="submit">Guardar incidència</button>
            <a href="#/incidencies">Cancel·lar</a>
        </form>
    `;
}
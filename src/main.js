import './style.css'
import { obtenirIncidencies } from './services/incidenciesService.js'
import { Llistat } from './components/Llistat.js'
import { obtenirRuta, iniciarRouter } from './router.js'

const incidencies = obtenirIncidencies();

document.querySelector('#app').innerHTML = `
    <main>
        <h1>Gestor d'incidències</h1>

        <nav>
            <a href="#/incidencies">Llistat d'incidències</a>
        </nav>

        <section id="vista"></section>
    </main>
`;
const vista = document.querySelector('#vista');

function mostrarVista() {
    const ruta = obtenirRuta();

    if (ruta.vista === 'llistat') {
        vista.innerHTML = Llistat(incidencies);
    } 
    else if (ruta.vista === 'detall') {
        vista.innerHTML = `
            <h2>Detall de la incidència ${ruta.id}</h2>
            <p>Vista de detall en desenvolupament.</p>
        `;
    } 
    else {
        vista.innerHTML = `
          <h2>Ruta no encontrada</h2>
          <p>La ruta que buscas no existe.</p>
          <a href="#/incidencies">Volver al listado</a>
      `;
    }
}

iniciarRouter(mostrarVista);
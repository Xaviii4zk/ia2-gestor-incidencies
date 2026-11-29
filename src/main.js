import './style.css'
import { obtenirIncidencies } from './services/incidenciesService.js'
import { Llistat } from './components/Llistat.js'
import { obtenirRuta, iniciarRouter } from './router.js'
import { Detall } from './components/Detall.js'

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
        let incidenciaTrobada = null;

        for (const incidencia of incidencies) {
            if (incidencia.id === Number(ruta.id)) {
                incidenciaTrobada = incidencia;
            }
        }

        if (incidenciaTrobada !== null) {
            vista.innerHTML = Detall(incidenciaTrobada);
        }
        else {
            vista.innerHTML = `
                <h2>Incidència no trobada</h2>
                <p>No existeix cap incidència amb aquest ID.</p>
                <a href="#/incidencies">Tornar al llistat</a>
            `;
        }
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
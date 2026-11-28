import './style.css'

import { obtenirIncidencies } from './services/incidenciesService.js'
import { Llistat } from './components/Llistat.js'

const incidencies = obtenirIncidencies()


document.querySelector('#app').innerHTML = `
    <main>
        <h1>Gestor d'incidències</h1>
        ${Llistat(incidencies)}
    </main>
`;
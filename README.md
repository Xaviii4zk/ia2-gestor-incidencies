Gestor d'incidències

E01 - Llistat d'incidències

Objectiu

Crear una primera versió del gestor d'incidències per poder veure les incidències registrades.

Feina realitzada

Afegides tres incidències d'exemple.

Creat el llistat per mostrar les incidències.

Afegit un missatge quan no hi ha incidències.

Afegida una protecció perquè les etiquetes HTML es mostrin com a text.

Afegit el disseny de la pàgina amb CSS.

Comprovacions

Es mostren les tres incidències d'exemple.

Es mostra el missatge quan no hi ha incidències.

Les etiquetes HTML es mostren com a text.

La pàgina funciona correctament.

La compilació amb npm run build funciona correctament.

La pàgina funciona amb npm run preview.

Versió

Exercici: E01

Branca: ia2/e01-llistat

Versió: v0.1.0


E02 - Navegació i vista de detall

Objectiu

Poder consultar totes les incidències i veure la informació de cadascuna per separat.

Feina realitzada

Afegida la possibilitat de moure's entre el llistat i el detall de les incidències.

Afegida una opció per veure totes les incidències.

Afegida una opció per consultar una incidència concreta.

Creat el fitxer Detall.js per mostrar tota la informació de cada incidència.

Afegit un enllaç per tornar al llistat.

Afegit un missatge quan no es troba una incidència.

Afegit un missatge quan s'intenta entrar en una pàgina que no existeix.

Mantinguts el títol i el menú en totes les pàgines.

Comprovacions

Es mostra el llistat en entrar a l'aplicació.

Es pot entrar al detall de cada incidència.

Es mostra tota la informació de la incidència seleccionada.

Es pot tornar al llistat des del detall.

Funcionen els botons enrere i endavant del navegador.

Es pot entrar directament al detall d'una incidència.

Es mostra un missatge quan la incidència no existeix.

Es mostra un missatge quan s'entra en una pàgina incorrecta.

La pàgina continua funcionant correctament després de recarregar-la.

Versió

Exercici: E02

Branca: ia2/e02-vistes

Versió: v0.2.0


E03 - Crear i editar incidències

Objectiu

Poder afegir incidències noves i modificar les que ja existeixen.

Feina realitzada

Afegida una opció per crear incidències noves.

Afegida una opció per editar incidències existents.

Creat un formulari que serveix tant per crear com per editar incidències.

Afegits camps per introduir el títol, la descripció, la persona assignada, l'estat i la prioritat.

Afegits missatges per avisar quan falta alguna dada obligatòria.

Mantingudes les dades introduïdes quan hi ha algun error.

Afegida la creació automàtica de l'ID i la data de les incidències noves.

Mantingudes la data i l'ID quan es modifica una incidència.

Afegida una opció per cancel·lar sense guardar els canvis.

Després de guardar una incidència, es mostra la seva informació.

Comprovacions

Es pot entrar al formulari per crear una incidència.

Es pot crear una incidència nova.

Es genera un ID i una data automàticament.

Es mostren avisos quan falta alguna dada.

Es mantenen les dades escrites quan hi ha errors.

Es pot editar una incidència existent.

Es mostren les dades de la incidència seleccionada.

Es mantenen l'ID i la data quan s'edita.

Es pot cancel·lar sense modificar les dades.

Després de guardar els canvis es mostra la incidència actualitzada.

Funcionen els botons enrere i endavant del navegador.

La pàgina continua funcionant correctament després de recarregar-la.

Versió

Exercici: E03

Branca: ia2/e03-formulari

Versió: v0.3.0


Exercici E04 — Eliminació i filtre per estat

Objectiu

Afegir la possibilitat d'eliminar incidències i filtrar-les segons el seu estat.

Feina realitzada

Afegir un botó per eliminar cada incidència.

Mostrar un missatge de confirmació abans d'eliminar una incidència.

Actualitzar el llistat després d'eliminar una incidència.

Afegir un selector per filtrar les incidències per estat.

Mostrar totes les incidències o només les obertes, en procés o tancades.

Mostrar un missatge quan no hi ha incidències registrades.

Mostrar un missatge quan el filtre no troba cap incidència.

Comprovacions

Comprovar que es pot eliminar una incidència acceptant la confirmació.

Comprovar que si es cancel·la la confirmació, la incidència no s'elimina.

Comprovar que es poden filtrar les incidències per tots els estats.

Comprovar que el filtre funciona després de modificar l'estat d'una incidència.

Comprovar que es pot eliminar una incidència mentre hi ha un filtre seleccionat.

Comprovar que es mostra el missatge corresponent quan no hi ha incidències.

Comprovar que es mostra el missatge corresponent quan el filtre no troba resultats.

Versió

Exercici: E04

Branca: ia2/e04-filtre-eliminacio

Versió: v0.4.0



Exercici E05 — Persistència de les incidències

Objectiu

Guardar les incidències perquè no es perdin quan es recarrega o es tanca la pàgina.

Feina realitzada

Guardar les incidències perquè es mantinguin en obrir de nou l'aplicació.

Carregar les incidències guardades quan s'inicia l'aplicació.

Mostrar les incidències de mostra només quan encara no hi ha dades guardades.

Guardar els canvis quan es crea, s'edita o s'elimina una incidència.

Controlar els possibles errors en carregar o guardar les incidències.

Mostrar un missatge quan no es poden carregar les dades correctament.

Evitar perdre les dades anteriors si falla el guardat d'un canvi.

Comprovacions

Comprovar que les incidències es mantenen després de recarregar la pàgina.

Comprovar que les dades de mostra només apareixen quan no hi ha dades guardades.

Comprovar que es conserva el llistat quan no hi ha cap incidència.

Comprovar que es pot crear una incidència i que continua apareixent després de recarregar.

Comprovar que es pot editar una incidència i que els canvis es mantenen.

Comprovar que es pot eliminar una incidència i que continua eliminada després de recarregar.

Comprovar que es mostren els errors quan les dades no es poden carregar o guardar.

Comprovar que la navegació entre les diferents pàgines continua funcionant correctament.

Comprovar que no es dupliquen les accions en navegar entre les pàgines.

Comprovar que l'aplicació es compila i funciona correctament en la versió final.

Versió

Exercici: E05

Branca: ia2/e05-persistencia

Versió: v1.0.0
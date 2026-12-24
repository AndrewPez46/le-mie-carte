# Le mie carte

Sito personale per la collezione di carte Pokémon. GitHub scarica ogni notte il listino pubblico di Cardmarket e ripubblica il sito.

## Installazione

1. Su GitHub crea un repository **pubblico** chiamato `le-mie-carte`, spuntando "Add a README file".
2. Vai in **Settings > Pages** e in **Source** scegli **GitHub Actions**.
3. Torna alla pagina del repository, scegli **Add file > Upload files** e trascina **tutto il contenuto** di questa cartella, compresa la cartella `.github`. Conferma con **Commit changes**.
4. Apri la scheda **Actions** e aspetta la spunta verde su "Pubblica sito e listino".
5. Il sito è su `https://TUO-NOME.github.io/le-mie-carte/`.

## Portare la collezione dal vecchio file

Nel vecchio sito: **Altro > Esporta backup**. In quello nuovo: **Altro > Importa backup**.

## Se qualcosa non va

- **Croce rossa in Actions:** controlla il punto 2, poi apri l'esecuzione e premi **Re-run all jobs**.
- **In Actions non c'è nulla:** la cartella `.github` non è stata caricata. Ripeti il punto 3.
- **Avviso "download da Cardmarket non riuscito":** il sito tiene gli ultimi prezzi scaricati e riprova al giro successivo.
- **Aggiornare subito:** Actions > Pubblica sito e listino > **Run workflow**.

La collezione resta nel browser: su GitHub ci sono solo il sito e i prezzi pubblici.

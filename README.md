<h1><a href="https://moduloapp.github.io"><img src=".github/immagini/logo.svg" alt="Modulo" width="460"></a></h1>

App per l'asta dal vivo di una lega tra amici, riuniti nella stessa stanza. Il computer di chi organizza fa da server, la TV mostra l'asta, telefoni e tablet rilanciano dal browser. Funziona sulla rete di casa, anche senza internet.

**Stato:** in sviluppo, uscita prevista nel 2027 per macOS e Windows, gratuita.<br>
**Sito:** [moduloapp.github.io](https://moduloapp.github.io) · [come funziona, passo per passo](https://moduloapp.github.io/come-funziona.html)

> [!NOTE]
> Questo archivio contiene il sito. Il codice dell'app non è pubblico: qui sotto è descritto com'è costruita.

**Indice:** [Architettura](#architettura) · [Il percorso di un rilancio](#il-percorso-di-un-rilancio) · [Scelte di progetto](#scelte-di-progetto) · [Tecnologie](#tecnologie) · [Prove](#prove) · [Dati e rete](#dati-e-rete) · [Licenza](#licenza)

## Architettura

Tutto ruota attorno al computer di chi organizza. È lì che gira il server, ed è l'unico punto in cui si prendono decisioni: gli altri dispositivi mostrano l'asta e inviano richieste.

Telefoni e tablet aprono una pagina nel browser, sulla stessa rete WiFi, e restano collegati al server con un WebSocket. Quando qualcuno tocca un pulsante parte un **comando**. Il server lo passa al motore delle regole, salva il risultato in un archivio SQLite sul disco e solo allora invia a tutti l'**evento** corrispondente, che aggiorna gli schermi.

La TV riceve gli stessi eventi e non invia mai comandi sull'asta. Può essere una seconda finestra dell'app, collegata via HDMI, oppure il browser del televisore. Anche la finestra di chi conduce è collegata allo stesso modo: durante l'asta ha più comandi degli altri, che passano dagli stessi controlli.

Le parti sono separate, così ognuna si prova da sola:

| Parte | Compito |
| --- | --- |
| **Motore** | Regole dell'asta come funzioni pure: `(stato, comando, istante) → eventi`. Orologio e numeri casuali arrivano da fuori, quindi ogni asta si può rigiocare identica. |
| **Stanza** | Registro degli eventi, scadenze, connessioni, e ciò che ogni dispositivo può vedere. Non sa dove gira: archivio e rete le vengono passati. |
| **Protocollo** | Messaggi con versione, controllati in entrata e in uscita. |
| **Server** | Pagine via HTTP, comandi ed eventi via WebSocket. Sta in un processo separato dalla finestra: se la finestra si blocca, l'asta continua. |
| **Interfaccia** | Le stesse pagine web per telefono, tablet, computer e TV. |

## Il percorso di un rilancio

```mermaid
%%{init: {"sequence": {"mirrorActors": false}}}%%
sequenceDiagram
    participant T as Telefono
    participant S as Server
    participant D as SQLite
    participant A as Tutti gli schermi
    T->>S: rilancio {id, importo, giocatore}
    S->>S: controlla le regole
    S->>D: scrive evento e risposta
    D-->>S: scritto su disco
    S-->>T: ok, seq
    S-->>A: evento con seq
    Note over T,S: senza risposta il telefono rimanda lo stesso id
```

Il prezzo cambia sugli schermi quando arriva l'evento, anche per chi ha rilanciato: il dispositivo non anticipa mai l'esito.

## Scelte di progetto

- **Decide solo il server.** Ordine dei rilanci, tempo, crediti ed estrazione. Vale l'ordine di arrivo al server; gli orari dei dispositivi non contano.
- **Prima si scrive, poi si conferma.** Evento e risposta vanno su disco nella stessa transazione (`WAL`, `synchronous=FULL`). Se si spegne il computer, l'asta riparte in pausa sullo stesso giocatore e allo stesso prezzo.
- **Ogni comando conta una volta.** Ha un `id` creato dal dispositivo: ripetuto, riceve la stessa risposta senza effetto doppio.
- **Eventi numerati.** Chi trova un buco nella sequenza chiede quelli mancanti; se sono troppi riceve lo stato intero.
- **Scadenze come istanti assoluti.** I dispositivi misurano lo scarto dall'orologio del server. L'asta si chiude 150 ms dopo lo zero visibile, per non penalizzare chi tocca all'ultimo.
- **Segreti fino all'ultimo.** Nome, club e quotazione partono dal server solo quando si aprono sullo schermo, per tutti, compreso chi conduce. Una prova legge i messaggi e fallisce se qualcosa esce prima.
- **La rosa si può sempre completare.** Offerta massima = crediti rimasti − (posti vuoti − 1).
- **Le animazioni non toccano lo stato.** Saltate o interrotte, dati e pulsanti sono già giusti.

## Tecnologie

| Ambito | Scelta |
| --- | --- |
| Linguaggio | TypeScript in modalità strict, dal server all'interfaccia |
| Applicazione | Electron, un solo codice per macOS (Apple e Intel) e Windows (x64) |
| Interfaccia | React, Vite, CSS e canvas |
| Rete | WebSocket con `ws`, server HTTP di Node |
| Archivio | SQLite con `node:sqlite`: nessun modulo da compilare |
| Prove | Vitest, Playwright |

## Prove

| Che cosa | Come |
| --- | --- |
| Regole | Oltre 200 prove automatiche, con aste casuali e tracce di riferimento da riprodurre identiche |
| Qualità delle prove | Errori inseriti apposta nel motore: circa il 93% viene scoperto |
| Carico | 20 telefoni simulati più la TV: il 95% dei rilanci arriva entro 47 ms, misurato su un solo computer |
| Guasti | Rete che cade, ritardi fino a 2 s, messaggi in disordine, app chiusa a forza, file rovinato |
| Aspetto | Migliaia di schermate su misure e orientamenti diversi, in cerca di testi tagliati o sovrapposti |
| Fluidità | Fotogrammi contati con il processore rallentato 4 e 6 volte |
| Fotosensibilità | Mai più di 3 lampi al secondo su un quarto dello schermo |

I numeri vengono da simulazioni. Le prove su reti domestiche e dispositivi diversi sono in corso.

## Dati e rete

- Nessun account, nessuna statistica, nessun servizio esterno: squadre, rilanci e listone restano sul computer di chi organizza.
- Il server accetta solo indirizzi della rete locale. Si entra con un codice di 4 caratteri e i tentativi sono limitati.
- Ogni squadra riceve una chiave salvata nel browser, con cui rientra da sola dopo una caduta.
- A ogni vendita si salva una copia dell'asta, che si può riprendere anche su un altro computer.
- L'elenco dei giocatori non è compreso: si importa da Excel o CSV. Le rose si esportano in CSV.

## Licenza

Tutti i diritti riservati: vedi [LICENZA.md](LICENZA.md). I caratteri sono distribuiti con licenza SIL Open Font License 1.1.

Progetto indipendente, non collegato a leghe, squadre o altri giochi. [Privacy](https://moduloapp.github.io/privacy.html) · [Note legali](https://moduloapp.github.io/note-legali.html)

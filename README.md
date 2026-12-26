<a href="https://moduloapp.github.io"><img src=".github/immagini/copertina.jpg" alt="Modulo: una TV e un telefono con la stessa asta" width="100%"></a>

# Modulo

App per l'asta dal vivo di una lega tra amici, riuniti nella stessa stanza. Il computer di chi organizza fa da server, la TV mostra l'asta, telefoni e tablet rilanciano dal browser. Funziona sulla rete di casa, anche senza internet.

**Stato:** in sviluppo, uscita prevista nel 2027 per macOS e Windows, gratuita.<br>
**Sito:** [moduloapp.github.io](https://moduloapp.github.io) · [come funziona, passo per passo](https://moduloapp.github.io/come-funziona.html)

> [!NOTE]
> Questo archivio contiene il sito. Il codice dell'app non è pubblico: qui sotto è descritto com'è costruita.

**Indice:** [Architettura](#architettura) · [Il percorso di un rilancio](#il-percorso-di-un-rilancio) · [Scelte di progetto](#scelte-di-progetto) · [Tecnologie](#tecnologie) · [Prove](#prove) · [Dati e rete](#dati-e-rete) · [Il sito](#il-sito) · [Licenza](#licenza)

## Architettura

```mermaid
flowchart TB
    T["Telefoni e tablet<br>browser"]
    TV["TV<br>finestra HDMI o browser"]
    subgraph PC["Computer di chi organizza"]
        S["Server<br>HTTP + WebSocket"]
        F["Finestra di chi conduce"]
        M["Motore delle regole"]
        D[("SQLite")]
        S <--> F
        S <--> M
        S --> D
    end
    T -- "comandi" --> S
    S -- "eventi" --> T
    S -- "eventi" --> TV
    PC ~~~ V[" "]
    style V fill:none,stroke:none
```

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

## Il sito

HTML, CSS e JavaScript senza librerie e senza passaggi di costruzione. GitHub Pages pubblica la cartella `docs`.

```text
docs/
├── index.html           pagina principale
├── come-funziona.html   guida animata
├── privacy.html
├── note-legali.html
├── stile/               fogli di stile
├── script/              animazioni e guida
├── immagini/
│   ├── marchio/         logo, icona, anteprima
│   ├── scene/           dispositivi in 3D, già renderizzati
│   ├── schermi/         schermate appoggiate in prospettiva sulle scene
│   └── guida/           schermate della guida
└── caratteri/           Unbounded e Mona Sans, con le licenze
```

Per vederlo sul proprio computer:

```bash
git clone https://github.com/moduloapp/moduloapp.github.io.git
cd moduloapp.github.io
python3 -m http.server 8000 --directory docs
```

Poi si apre `http://localhost:8000`.

- **Schermate vere.** Sono prese dall'app e disposte sui dispositivi con `matrix3d`. Giocatori, squadre della lega e prezzi sono inventati.
- **Niente da fuori.** Caratteri, immagini e script arrivano dal sito stesso. Nessun cookie.
- **Accessibilità.** Con «riduci movimento» attivo la pagina resta ferma e leggibile.
- **Verificato** in Chrome e nel motore di Safari, da 360 a 1920 px.

## Licenza

Tutti i diritti riservati: vedi [LICENZA.md](LICENZA.md). I caratteri sono distribuiti con licenza SIL Open Font License 1.1.

Progetto indipendente, non collegato a leghe, squadre o altri giochi. [Privacy](https://moduloapp.github.io/privacy.html) · [Note legali](https://moduloapp.github.io/note-legali.html)

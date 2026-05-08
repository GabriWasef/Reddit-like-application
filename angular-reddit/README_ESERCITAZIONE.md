# Angular Reddit-Like Application - Esercitazione

Un'applicazione Web didattica costruita con **Angular** che implementa i concetti fondamentali del framework attraverso un piccolo social network per articoli, ispirato a Reddit.

## 📋 Caratteristiche Implementate

✅ **Componenti Angular Standalone**
- `AppComponent`: componente principale con gestione della form e lista articoli
- `ArticleComponent`: componente per visualizzare i singoli articoli

✅ **Modello dati**
- Classe `Article` con proprietà (title, link, votes) e metodi (voteUp, voteDown)

✅ **Funzionalità core**
- Inserimento di nuovi articoli tramite form
- Template reference variables (`#newtitle`, `#newlink`)
- Event binding per il click sul bottone
- Gestione reattiva della lista articoli con signals
- Upvote/downvote per gli articoli
- Ordinamento automatico per voti decrescenti

✅ **Interfaccia utente**
- Form pulita e intuitiva
- Card di articoli in stile Reddit
- Pulsanti di voto (▲/▼)
- Link cliccabili con apertura in nuova finestra
- Responsive design per mobile/tablet

✅ **Didattica**
- Commenti esplicativi nel codice
- File teorico con risposte sull'architettura (RISPOSTE_ESERCITAZIONE.md)
- Logging in console degli articoli inseriti

## 🚀 Come avviare il progetto

### 1. Verificare i prerequisiti
```bash
node --version    # v24.14.0 o superiore
npm --version     # 11.9.0 o superiore
ng version        # Angular CLI disponibile
```

### 2. Installare le dipendenze (se necessario)
```bash
cd angular-reddit
npm install
```

### 3. Avviare il server di sviluppo
```bash
ng serve
# oppure
npm start
```

Il progetto sarà disponibile su: **http://localhost:4200**

### 4. Build per la produzione
```bash
ng build
# Output in: dist/angular-reddit/
```

## 📁 Struttura del progetto

```
angular-reddit/
├── src/
│   ├── app/
│   │   ├── article.ts               # Modello Article
│   │   ├── app.ts                   # AppComponent (logica principale)
│   │   ├── app.html                 # Template AppComponent
│   │   ├── app.css                  # Stili AppComponent
│   │   ├── article/
│   │   │   ├── article.ts           # ArticleComponent
│   │   │   ├── article.html         # Template ArticleComponent
│   │   │   └── article.css          # Stili ArticleComponent
│   │   └── app.config.ts            # Configurazione
│   ├── main.ts                      # Entry point
│   ├── index.html                   # HTML principale
│   └── styles.css                   # Stili globali
├── angular.json                     # Configurazione Angular CLI
├── tsconfig.json                    # Configurazione TypeScript
├── package.json                     # Dipendenze npm
└── RISPOSTE_ESERCITAZIONE.md       # Risposte teoriche
```

## 📚 Concetti Angular Implementati

| Concetto | Implementazione |
|----------|-----------------|
| **Components** | AppComponent, ArticleComponent |
| **Standalone Components** | Entrambi i componenti usano `imports` |
| **Template Reference Variables** | `#newtitle`, `#newlink` |
| **Event Binding** | `(click)="addArticle()"` |
| **Property Binding** | `[article]="article"` |
| **Interpolation** | `{{ article.votes }}` |
| **Signals** | `articles = signal<Article[]>([])` |
| **Event Emitter** | Output dal componente figlio |
| **CommonModule** | Per direttive come `@if` e `@for` |

## 🧪 Test manuale

1. **Inserisci un articolo**
   - Titolo: "Angular Tutorial"
   - Link: "https://angular.dev"
   - Clicca "Posta Articolo"
   - Verifica la console del browser (F12)

2. **Prova i voti**
   - Clicca ▲ per aumentare i voti
   - Clicca ▼ per diminuirli
   - Gli articoli si riordinano automaticamente

3. **Apri i link**
   - Clicca sul testo del link per aprirlo in una nuova scheda
   - Clicca il pulsante ↗ per aprire il link

4. **Inserisci più articoli**
   - L'app mantiene una lista ordinata per voti

## 📖 Risposte Teoriche

Nel file **RISPOSTE_ESERCITAZIONE.md** troverai risposte dettagliate a:
- Funzionalità dell'AppComponent
- Descrizione di label e input
- Event binding e gestori di evento
- Template reference variables
- Concetti di binding in Angular
- Distinzione tra `${title}` e `${title.value}`

## 🎯 Obiettivi Didattici Raggiunti

✅ Implementazione fedele della traccia dell'esercitazione  
✅ Uso corretto di TypeScript e Angular  
✅ Componenti ben separati e responsabilità chiara  
✅ Codice leggibile con commenti esplicativi  
✅ UI intuitiva e funzionale  
✅ Spiegazione teorica completa  

## 📝 Note di implementazione

- L'applicazione usa **Standalone Components** (sintassi moderna di Angular)
- I **signals** permettono reattività automatica della UI
- L'ordinamento per voti avviene ogni volta che cambia il conteggio
- Il metodo `addArticle()` ritorna `false` come nella traccia didattica
- Tutti gli import sono espliciti e corretti per Angular 18+

## 🔧 Eventuale troubleshooting

**Il progetto non si avvia?**
```bash
# Pulisci il cache di Angular
rm -rf .angular node_modules
npm install
ng serve
```

**Errori di compilazione?**
```bash
# Verifica la versione di Angular
ng version

# Ricompila da zero
ng build --configuration development
```

---

**Progetto completato**: 8 Maggio 2026  
**Versione Angular**: 18+  
**TypeScript**: 5.5+  
**Node**: 24.14.0  

Buon lavoro! 🚀

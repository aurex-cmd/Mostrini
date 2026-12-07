<p align="center"><img src="icon-512.png" width="160" alt="Icona di Mostrini"></p>

# Mostrini

Un mostriciattolo casuale, sempre diverso, a ogni tocco.

Ogni mostro nasce da un **seme**: una stringa di 6 caratteri, oppure un nome che scrivi tu. Il codice trasforma il seme in forma, colori, occhi, bocca, accessori, nome, carattere e mestiere. Lo stesso seme dà sempre lo stesso mostro.

## Cosa fa

- **Nuovo mostriciattolo**: ne genera uno a caso (anche con il tasto freccia →).
- **Evoca**: scrivi un nome e nasce il mostro di quel nome.
- **Tieni**: salva il mostro nella tua squadra (resta salvato nel browser).
- **Copia seme**: copia il codice per ritrovare lo stesso mostro.

Si installa sul telefono come un'app e funziona anche offline.

## Installarla sul telefono

1. Apri il sito dell'app (vedi sotto).
2. **iPhone (Safari)**: tocca Condividi → *Aggiungi alla schermata Home*.
   **Android (Chrome)**: menu ⋮ → *Installa app*.

## Pubblicarla con GitHub Pages

1. In GitHub apri **Settings → Pages**.
2. In *Source* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, e salva.
3. Dopo un minuto l'app è online su `https://<tuo-utente>.github.io/mostrini/`.

GitHub Pages è gratuito per i repository pubblici; per uno privato serve un piano a pagamento.

## Come funziona

Tutto è in `index.html`, senza librerie né immagini: i mostri sono disegnati in SVG dal codice.

- **Seme → numeri casuali**: il seme diventa un numero che alimenta un generatore pseudo-casuale ripetibile.
- **Forma**: punti disposti in cerchio, con il raggio deformato da onde sinusoidali e uniti da curve morbide (macchie, fiori, stelle, nuvole, gocce, uova, pagnotte, fantasmini).
- **Colore**: due tonalità vicine in un gradiente radiale, con una grana di puntini.
- **Faccia e accessori**: scelte pesate da liste di occhi, bocche e accessori.

## File

| File | A cosa serve |
| --- | --- |
| `index.html` | L'app intera |
| `manifest.webmanifest` | Nome, icone e colori per installarla come app |
| `sw.js` | Service worker: la fa funzionare offline |
| `icon.svg`, `icon-*.png` | Icona dell'app |

## Widget per iPhone (Scriptable)

In `widget/Mostrini.js` c'è uno script per l'app gratuita [Scriptable](https://scriptable.app): mostra sulla Home la tua squadra, oppure mostrini casuali.

1. Copia `widget/Mostrini.js` in iCloud Drive › Scriptable (o incollane il testo in un nuovo script).
2. Nell'app Mostrini tocca **Esporta** sotto «La tua squadra»: la squadra va negli appunti.
3. Avvia lo script in Scriptable e scegli **Importa squadra dagli appunti**.
4. Aggiungi alla Home un widget Scriptable e scegli lo script **Mostrini**. Con il parametro `casuali` mostra sempre mostrini casuali.

Lo script contiene lo stesso generatore dell'app, quindi i mostri escono identici. Dopo aver tenuto nuovi mostri, ripeti Esporta e Importa.

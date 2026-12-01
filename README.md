# Webshop

Startcode voor de webshop-opdracht van informatica op het Emmauscollege Rotterdam.

## Starten

1. Wacht tot je Codespace klaar is met opstarten.
2. Klik onderin op "Bouw DB & Start API", of typ in de terminal:
   ```
   bash start.sh
   ```
3. Klik rechtsonder op "Open in Browser" (of open het tabblad "Ports" en klik op het wereldbolletje bij poort 8080).

Start de server opnieuw na elke wijziging in `db` of `api`. Stoppen doe je met `Ctrl` + `C` in de terminal.
Een wijziging in `web` zie je al als je de pagina in de browser ververst.

## Hoe werkt het?

De webshop bestaat uit drie delen. Elk deel heeft een eigen map:

| Map | Deel | Wat doet het? |
|---|---|---|
| `db` | Database | Bewaart de producten. `create.sql` maakt de tabellen en vult ze. |
| `api` | Server | Haalt gegevens uit de database en stuurt ze naar de website. |
| `web` | Website | De pagina's die je in de browser ziet. |

Wat er gebeurt als je de webshop opent:

```
Browser                    Server (api/index.js)          Database (db)
   |  -- /api/products -->        |                            |
   |                              |  -- SELECT ... FROM ... --> |
   |                              |  <------ producten -------- |
   |  <---- JSON ---------        |                            |
   |  zet producten op de pagina
```

1. De browser laadt `index.html`.
2. JavaScript in die pagina vraagt de producten op: `fetch('/api/products')`.
3. De server voert een SQL-query uit op de database.
4. De server stuurt het antwoord terug als JSON. Je kunt dat zelf bekijken: zet `/api/products` achter het adres van je webshop.
5. JavaScript maakt voor elk product een kaartje en zet dat op de pagina.

De winkelwagen wordt in je browser bewaard, niet in de database. Een bestelling verschijnt in de terminal van de server.

## De bestanden

| Bestand | Wat staat erin? |
|---|---|
| `db/create.sql` | Tabellen maken (`CREATE TABLE`) en vullen (`INSERT INTO`) |
| `api/index.js` | De adressen van de API en de SQL-queries |
| `web/index.html` | Overzicht van alle producten, met zoekveld |
| `web/product.html` | Eén product |
| `web/winkelwagen.html` | Winkelwagen en bestelformulier |
| `web/js/winkelwagen.js` | Functies voor de winkelwagen (hoef je meestal niet aan te passen) |
| `web/css/style.css` | Opmaak |
| `web/images` | Plaatjes. Product 3 gebruikt `3.jpg`. |

## Voorbeeld 1: een eigenschap toevoegen

Stel: je wilt bij elk product de kleur laten zien. Dan pas je alle drie de delen aan.

Database, in `db/create.sql`: voeg een kolom toe en vul hem.
```sql
CREATE TABLE products (
  ...
  price NUMERIC(10, 2),
  kleur VARCHAR(20)
);

INSERT INTO products (name, description, code, price, kleur) VALUES ('French Film', '...', '816905633-0', 10.5, 'rood');
```

API, in `api/index.js`: vraag de kolom op in de query.
```js
const sqlOpdracht = db.prepare('SELECT id, name, description, code, price, kleur FROM products WHERE id = ?')
```

Website, in `web/product.html`: maak een plek voor de kleur en vul die in.
```html
<p>Kleur: <span id="kleur"></span></p>
```
```js
document.querySelector('#kleur').textContent = product.kleur
```

Start de server opnieuw en ververs de pagina.

## Voorbeeld 2: zoeken

Het zoekveld op `index.html` gebruikt een parameter in het adres:
`/api/products?zoek=film` geeft alleen producten met "film" in de naam.

In `api/index.js` lees je de parameter zo:
```js
const zoek = request.query.zoek || ''
```
En gebruik je hem in de query:
```js
db.prepare('SELECT ... FROM products WHERE name LIKE ? ORDER BY id').all(`%${zoek}%`)
```

Zo kun je ook andere filters maken, bijvoorbeeld `?maxprijs=12` met `WHERE price <= ?`.

## Tabellen koppelen (JOIN)

Heb je meerdere tabellen, dan combineer je ze in de API met een `JOIN`. De API stuurt het resultaat gewoon als JSON door, dus voor de website maakt het niet uit uit hoeveel tabellen de gegevens komen.

Elke `?` in een query wordt ingevuld met wat je meegeeft aan `.get(...)` of `.all(...)`. Zet gegevens van de gebruiker nooit zelf in de SQL-tekst, maar altijd via een `?`.

## Fouten zoeken

In de database: open de database in de terminal met
```
sqlite3 db/my.db
```
Daarna kun je typen:
- `.tables` toont alle tabellen
- `.schema products` toont de kolommen van products
- `SELECT * FROM products;` toont alle producten (vergeet de `;` niet)
- `.quit` sluit af

In de API: kijk in de terminal. Daar zie je elke SQL-query en alle foutmeldingen. Zelf iets laten zien kan met `console.log("waarde van x:", x)`.

In de website: open de console van de browser (`F12`, of rechtermuisknop → Inspecteren → Console). Daar zie je foutmeldingen en de uitvoer van `console.log`.

Werkt de winkelwagen raar nadat je de database hebt aangepast? Klik op "Winkelwagen legen".

## Werk opslaan op GitHub

Open links het tabblad Source Control, typ een korte beschrijving van wat je gedaan hebt en klik op Commit. Je werk wordt dan ook meteen naar GitHub gestuurd.
Doe dit elke les. Haal ook het werk van je teamgenoot binnen met de knop Sync.

## Handige links

- HTML, CSS en JavaScript: https://www.w3schools.com
- SQL: https://www.khanacademy.org/computing/computer-programming/sql
- better-sqlite3 (database in JavaScript): https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md
- Express (server): https://expressjs.com

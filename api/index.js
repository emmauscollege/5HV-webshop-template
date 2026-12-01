// De server van de webshop.
// Hij doet twee dingen:
// 1. Hij stuurt de bestanden uit de map web naar de browser (de website).
// 2. Hij beantwoordt vragen van de website via adressen die beginnen met /api.
//    Het antwoord haalt hij uit de database en stuurt hij terug als JSON.

const express = require('express')
const Database = require('better-sqlite3')

// open de database, elke SQL-opdracht wordt in de terminal getoond
const db = new Database('db/my.db', { verbose: console.log })

const app = express()
app.use(express.json())       // zodat de server JSON kan lezen die de website stuurt
app.use(express.static('web')) // stuur de bestanden uit de map web naar de browser

// koppel elk adres van de API aan een functie
app.get('/api/products', getProducts)
app.get('/api/products/:id', getProductById)
app.post('/api/checkout', checkout)

app.listen(8080, serverIsGestart)

function serverIsGestart() {
  console.log('De webshop draait op poort 8080')
}

// -----------------------------------------
// Functies die vragen van de website beantwoorden
// -----------------------------------------

// GET /api/products
// Geeft alle producten.
// Met ?zoek=... krijg je alleen producten waarvan de naam dat woord bevat.
// Voorbeeld: /api/products?zoek=film
function getProducts(request, response) {
  const zoek = request.query.zoek || ''
  const sqlOpdracht = db.prepare('SELECT id, name, description, code, price FROM products WHERE name LIKE ? ORDER BY id')
  const producten = sqlOpdracht.all(`%${zoek}%`)
  response.json(producten)
}

// GET /api/products/3
// Geeft één product, hier het product met id 3.
function getProductById(request, response) {
  const id = request.params.id
  const sqlOpdracht = db.prepare('SELECT id, name, description, code, price FROM products WHERE id = ?')
  const product = sqlOpdracht.get(id)
  if (product) {
    response.json(product)
  } else {
    response.status(404).json({ fout: 'Product niet gevonden' })
  }
}

// POST /api/checkout
// Ontvangt een bestelling: de gegevens van de klant en de winkelwagen.
// De winkelwagen ziet er zo uit: { "3": 2, "5": 1 } (product 3 twee keer, product 5 één keer).
// De bestelling wordt in de terminal getoond.
function checkout(request, response) {
  const klant = request.body.klant
  const winkelwagen = request.body.winkelwagen

  // de prijzen halen we uit de database, niet uit de browser (daar kan iemand mee knoeien)
  const sqlOpdracht = db.prepare('SELECT name, price FROM products WHERE id = ?')
  let totaal = 0
  console.log('Nieuwe bestelling van', klant)
  for (const id in winkelwagen) {
    const product = sqlOpdracht.get(id)
    if (!product) {
      return response.status(400).json({ fout: `Product ${id} bestaat niet meer. Leeg je winkelwagen.` })
    }
    const aantal = winkelwagen[id]
    console.log(`${aantal} x ${product.name} à € ${product.price.toFixed(2)}`)
    totaal += aantal * product.price
  }
  console.log(`Totaal: € ${totaal.toFixed(2)}`)

  // ordernummer: datum + willekeurig getal, bijvoorbeeld 2026-12-1-123
  const vandaag = new Date()
  const orderId = `${vandaag.getFullYear()}-${vandaag.getMonth() + 1}-${vandaag.getDate()}-${Math.floor(Math.random() * 1000)}`

  response.json({ orderId: orderId, totaal: totaal })
}

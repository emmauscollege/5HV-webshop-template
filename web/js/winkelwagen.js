// Functies voor de winkelwagen.
// De winkelwagen wordt in de browser bewaard (localStorage), niet op de server.
// Zo blijft hij gevuld als je naar een andere pagina gaat.
//
// De winkelwagen ziet er zo uit:
// { "3": { product: {id: 3, name: "...", price: 13.5, ...}, aantal: 2 } }

function leesWinkelwagen() {
  return JSON.parse(localStorage.getItem('winkelwagen') || '{}')
}

function bewaarWinkelwagen(winkelwagen) {
  localStorage.setItem('winkelwagen', JSON.stringify(winkelwagen))
  toonAantalInMenu()
}

function voegToe(product, aantal) {
  const winkelwagen = leesWinkelwagen()
  if (winkelwagen[product.id]) {
    winkelwagen[product.id].aantal += aantal
  } else {
    winkelwagen[product.id] = { product: product, aantal: aantal }
  }
  bewaarWinkelwagen(winkelwagen)
  toonMelding('Product toegevoegd aan je winkelwagen')
}

function veranderAantal(id, verschil) {
  const winkelwagen = leesWinkelwagen()
  winkelwagen[id].aantal = Math.max(1, winkelwagen[id].aantal + verschil)
  bewaarWinkelwagen(winkelwagen)
}

function verwijder(id) {
  const winkelwagen = leesWinkelwagen()
  delete winkelwagen[id]
  bewaarWinkelwagen(winkelwagen)
}

function leegWinkelwagen() {
  bewaarWinkelwagen({})
}

function totaalPrijs() {
  const winkelwagen = leesWinkelwagen()
  let totaal = 0
  for (const id in winkelwagen) {
    totaal += winkelwagen[id].aantal * winkelwagen[id].product.price
  }
  return totaal
}

// zet het aantal artikelen achter "Winkelwagen" in het menu
function toonAantalInMenu() {
  const winkelwagen = leesWinkelwagen()
  let aantal = 0
  for (const id in winkelwagen) {
    aantal += winkelwagen[id].aantal
  }
  document.querySelector('#aantal_in_menu').textContent = `(${aantal})`
}

// toont een melding rechtsboven die na 2 seconden verdwijnt
function toonMelding(tekst) {
  const melding = document.createElement('div')
  melding.className = 'alert alert-success melding'
  melding.textContent = tekst
  document.body.appendChild(melding)
  setTimeout(() => melding.remove(), 2000)
}

toonAantalInMenu()

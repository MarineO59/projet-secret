const emojis = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"]
const cartes = [...emojis, ...emojis]

function melangerTableau(tableau) {
  return tableau.sort(() => Math.random() - 0.5)
}

const cartesMelangees = melangerTableau(cartes)
const plateau = document.getElementById("plateau")

cartesMelangees.forEach(function(emoji) {
  const carte = document.createElement("div")
  carte.classList.add("carte")
  carte.dataset.emoji = emoji
  carte.textContent = "🎴"
  plateau.appendChild(carte)
})
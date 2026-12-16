import { getNotes, products } from '../data/products'

// Returns the points an answer earns and, when it matches, the reason to show the visitor.
function judge(product, answer) {
  if (answer.family === product.family) return [3, `${answer.label.toLowerCase()} points to ${product.family.toLowerCase()} scents`]
  if (answer.intensity === product.intensity) return [2, `you wanted something that ${answer.intensity === 'light' ? 'stays close' : 'fills the room'}`]
  if (answer.note && getNotes(product).includes(answer.note)) return [2, `it has the ${answer.note.toLowerCase()} you reached for`]
  return [0]
}

export function matchScents(answers) {
  return products
    .map((product) => {
      const results = answers.map((a) => judge(product, a)).filter(([points]) => points > 0)
      return {
        product,
        score: results.reduce((sum, [points]) => sum + points, 0),
        reasons: results.map(([, reason]) => reason),
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

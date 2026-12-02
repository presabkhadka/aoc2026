import fs from 'node:fs/promises'

const instructions = await fs.readFile('./text.txt').then(res => res.toString().trim())

const indicatedColor = ['r', 'o', 'y', 'g', 'b', 'v']

function getPath(instructions: string) {
  let counter = 0
  let previous = 'r'
  const frequency: Record<string, number> = {}


  for (const path of instructions) {
    frequency[path] = (frequency[path] ?? 0) + 1
  }

  let remainingInstruction = instructions.length

  while (remainingInstruction > 0) {
    let maxDistance = -1
    let bestColor = ''

    for (const color of indicatedColor) {
      if ((frequency[color] ?? 0) <= 0) continue

      const distance = (indicatedColor.indexOf(color) - indicatedColor.indexOf(previous) + indicatedColor.length) % indicatedColor.length || indicatedColor.length

      if (distance > maxDistance) {
        maxDistance = distance
        bestColor = color
      }
    }
    counter += maxDistance
    frequency[bestColor]--
    previous = bestColor
    remainingInstruction--
  }
  return counter
}

console.log('path', getPath(instructions))

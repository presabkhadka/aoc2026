import fs from 'node:fs/promises'

const input = await fs.readFile('./text.txt').then(res => res.toString().split('\n').map(x => +x).filter(x => x))

function most_occuring(list: number[]) {

  const counters: Record<string, number> = {}

  for (const value of list) {
    counters[value] = counters[value] + 1 || 1
  }

  const entries = Object.entries(counters).sort((a, b) => {
    // day 1  part one
    // return b[1] - a[1]

    // day 2 part two
    return a[1] - b[1]
  })

  return entries.slice(0, 3)
}

console.log(most_occuring(input))

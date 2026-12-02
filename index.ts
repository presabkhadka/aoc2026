import fs from 'node:fs/promises'

const input = await fs.readFile('./text.txt').then(res => res.toString().split('\n').map(x => +x).filter(x => x))

function most_occuring(list: number[]) {

  const counters: Record<string, number> = {}

  for (const value of list) {
    counters[value] = counters[value] + 1 || 1
  }

  const entries = Object.entries(counters).sort((a, b) => {
    return b[1] - a[1]
  })

  return entries.slice(0, 3)
}

console.log(most_occuring(input))

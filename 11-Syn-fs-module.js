const { readFileSync, writeFileSync } = require('fs')

const first = readFileSync('./Tutorial/content/first.txt', 'utf8')
const second = readFileSync('./Tutorial/content/second.txt', 'utf8')

writeFileSync(
  './Tutorial/content/result-sync.txt',
  `Here is the result : ${first}, ${second}`,
  { flag: 'a' }
)
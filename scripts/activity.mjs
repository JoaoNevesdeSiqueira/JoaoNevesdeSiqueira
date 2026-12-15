import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { weeks { contributionDays { weekday contributionCount } } }
    }
  }
}`
const result = execFileSync(process.env.GH_BIN || 'gh', [
  'api', 'graphql', '-f', 'query=' + query, '-f', 'login=JoaoNevesdeSiqueira'
])
const weeks = JSON.parse(result).data.user.contributionsCollection.contributionCalendar.weeks.slice(-26)
assert.equal(weeks.length, 26)
const days = weeks.flatMap(({ contributionDays }, x) =>
  contributionDays.map(({ weekday: y, contributionCount: n }) => ({ x, y, n })))
assert.ok(days.length >= 176 && days.length <= 182)
const total = days.reduce((sum, d) => sum + d.n, 0)
const peak = Math.max(1, ...days.map(d => d.n))
const colors = ['#1e304d', '#7558c8', '#9766f8', '#659fff', '#36ebea']
const X = x => 285 + 25 * x
const Y = y => 35 + 25 * y
// Complete the grid visually without adding future dates to the activity data.
const grid = [...days]
for (let y = days.at(-1).y + 1; y < 7; y++) {
  grid.push({ x: weeks.length - 1, y, n: 0 })
}
assert.equal(grid.length, weeks.length * 7)
const cells = grid.map(({ x, y, n }) => {
  const color = colors[Math.ceil(4 * Math.sqrt(n / peak))]
  return `<rect x="${X(x)-10}" y="${Y(y)-10}" width="20" height="20" rx="5" fill="${color}"/>`
}).join('\n')

// Walk the active dates in chronological order, one grid step at a time.
const route = [{ x: 0, y: 3 }]
function walk(x, y) {
  let { x: a, y: b } = route.at(-1)
  while (x !== a || y !== b) {
    if (a !== x) a += Math.sign(x - a)
    else b += Math.sign(y - b)
    route.push({ x: a, y: b })
  }
}
for (const day of days.filter(d => d.n)) {
  while (day.x - route.at(-1).x > 4) {
    const x = route.at(-1).x + 4
    walk(x, x % 8 ? 1 : 5)
  }
  walk(day.x, day.y)
}
walk(25, route.at(-1).y)
const duration = Math.max(9, route.length * 0.19)
const steps = route.map(({ x, y }, i) =>
  `${(5 + i * 88 / (route.length - 1)).toFixed(3)}% {transform:translate(${X(x)}px,${Y(y)}px)}`
).join('\n')
const trail = ['#874eff','#9456ff','#9b69ff','#928aff','#7ea5ff','#61caff','#42e9fc','#6bfff2']
const snake = `<style>
@keyframes glide {
0% {transform:translate(285px,110px);opacity:0}
5%,93% {opacity:1}
${steps}
100% {transform:translate(${X(25)}px,${Y(route.at(-1).y)}px);opacity:0}
}
.segment {opacity:0;animation:glide ${duration}s linear infinite}
</style>
${trail.map((color, i) => {
  const r = 4 + i * 0.93
  const eyes = i === 7 ? '<path d="M3 -5v2m0 6v2" stroke="#101831" stroke-width="3" stroke-linecap="round"/>' : ''
  return `<g class="segment" style="animation-delay:${(-duration * .34 + (7-i)*duration*.88/(route.length-1)*.82).toFixed(3)}s"><circle r="${r+4}" fill="${color}" opacity=".17"/><circle r="${r}" fill="${color}"/>${eyes}</g>`
}).join('\n')}`

mkdirSync('generated', { recursive: true })
for (const en of [false, true]) {
  const title = en ? 'Contributions' : 'Contribuições'
  const period = en ? '26 weeks' : '26 semanas'
  for (const still of [false, true]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="220" viewBox="0 0 960 220" role="img" aria-label="${total} ${title} · ${period}">
<rect width="960" height="220" rx="18" fill="#0b1426"/>
<g font-family="Arial,sans-serif">
<text x="38" y="65" font-size="26" font-weight="bold" fill="#66f7ea">${title}</text>
<text x="35" y="139" font-size="${total>9999?53:72}" font-weight="bold" fill="#f0f4ff">${total}</text>
<text x="38" y="178" font-size="24" fill="#bcacff">${period}</text>
</g>
${cells}
${still ? '' : snake}
</svg>\n`
    writeFileSync('generated/activity' + (en ? '-en' : '') + (still ? '-still' : '') + '.svg', svg)
  }
}
console.log(total, 'contributions across', days.length, 'days')

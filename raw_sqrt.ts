function sqrt(x: number): number {
  let min = 1

  for (let i = 0; i < x; i++){
    if (x % min === 0 && min !== 1) {
      break
    } else min++
  }

  let sqr = min

  for (let i = 0; i < x; i++) {
    if (sqr * sqr === x) {
      break
    }

    if (sqr * sqr > x) {
      sqr -= min
      break
    }

    sqr += min
  }

  return sqr
}

console.log(sqrt(4))
console.log(sqrt(81))
console.log(sqrt(144))
console.log(sqrt(2704))
console.log(sqrt(8))

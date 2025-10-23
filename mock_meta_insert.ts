/**
  {
    '0': 0,
    '1': 1,
    '2': 2,
    '3': 3
  }
 */

class NumberList {
  private memo = new Map<number, number>()
  private numbers: number[] = []

  constructor(){}

  insert(number: number) {
    if (!this.memo.has(number)) {      
      this.memo.set(number, this.numbers.length)
      this.numbers.push(number)

      console.log('insert', this.memo)

      return true
    }

    return false
  }

  delete(number: number) {
    if (this.memo.has(number)) {
      const index = this.memo.get(number)

      if (index !== undefined) {
          if (index !== this.numbers.length - 1) {
            this.numbers[index] = this.numbers[this.numbers.length - 1]
            this.numbers[this.numbers.length - 1] = number
            this.memo.set(this.numbers[index], index)
          }
  
          this.memo.delete(number)
          this.numbers.pop()
      }

      console.log('delete', this.memo)

      return true
    }

    return false
  }

  random() {
    console.log('array', this.numbers)

    if (this.numbers.length === 1) {
      return this.numbers[0]
    }

    return this.numbers[Math.floor(Math.random() * this.numbers.length)]
  }
}

const list = new NumberList()

console.log(list.insert(0))
console.log(list.insert(1))
console.log(list.delete(0))
console.log(list.insert(2))
console.log(list.delete(1))
console.log(list.random())

// console.time('list.random')

// const random = list.random()

// console.timeEnd('list.random')

// console.log(random)
class QueueNode {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

export class Queue {
  constructor() {
    this.head = null
    this.tail = null
    this.length = 0
  }

  enqueue(value) {
    const node = new QueueNode(value)

    if (!this.tail) {
      this.head = node
      this.tail = node
    } else {
      this.tail.next = node
      this.tail = node
    }

    this.length++
  }

  dequeue() {
    if (!this.head) return null

    const value = this.head.value
    this.head = this.head.next

    if (!this.head) this.tail = null

    this.length--
    return value
  }

  peek() {
    return this.head ? this.head.value : null
  }

  isEmpty() {
    return this.length === 0
  }

  size() {
    return this.length
  }

  toArray() {
    const result = []
    let current = this.head

    while (current) {
      result.push(current.value)
      current = current.next
    }

    return result
  }

  print() {
    console.log(this.toArray())
  }
}

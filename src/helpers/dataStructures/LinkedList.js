class ListNode {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

export class LinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.length = 0
  }

  append(value) {
    const node = new ListNode(value)

    if (!this.head) {
      this.head = node
      this.tail = node
    } else {
      this.tail.next = node
      this.tail = node
    }

    this.length++
  }

  prepend(value) {
    const node = new ListNode(value)
    node.next = this.head
    this.head = node

    if (!this.tail) this.tail = node

    this.length++
  }

  peek() {
    return this.head ? this.head.value : null
  }

  peekLast() {
    return this.tail ? this.tail.value : null
  }

  remove(id) {
    if (!this.head) return false

    if (this.head.value.id === id) {
      this.head = this.head.next
      if (!this.head) this.tail = null
      this.length--
      return true
    }

    let current = this.head
    while (current.next) {
      if (current.next.value.id === id) {
        if (current.next === this.tail) this.tail = current
        current.next = current.next.next
        this.length--
        return true
      }
      current = current.next
    }

    return false
  }

  size() {
    return this.length
  }

  isEmpty() {
    return this.length === 0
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

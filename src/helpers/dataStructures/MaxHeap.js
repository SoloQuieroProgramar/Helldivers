export class MaxHeap {
  constructor() {
    this.heap = []
  }

  size() {
    return this.heap.length
  }

  peek() {
    return this.heap[0] || null
  }

  push(weapon) {
    this.heap.push(weapon)
    this._percolateUp(this.heap.length - 1)
  }

  pop() {
    if (this.heap.length === 0) return null
    const top = this.heap[0]
    const last = this.heap.pop()

    if (this.heap.length > 0) {
      this.heap[0] = last
      this._percolateDown(0)
    }

    return top
  }

  topK(k) {
    const copy = new MaxHeap()
    copy.heap = [...this.heap]
    const result = []

    for (let i = 0; i < k && copy.size() > 0; i++) {
      result.push(copy.pop())
    }

    return result
  }

  _percolateUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)

      if (this.heap[parent].cost >= this.heap[index].cost) break

      this._swap(parent, index)
      index = parent
    }
  }

  _percolateDown(index) {
    const length = this.heap.length

    while (true) {
      const left = 2 * index + 1
      const right = 2 * index + 2
      let largest = index

      if (left < length && this.heap[left].cost > this.heap[largest].cost) {
        largest = left
      }

      if (right < length && this.heap[right].cost > this.heap[largest].cost) {
        largest = right
      }

      if (largest === index) break

      this._swap(index, largest)
      index = largest
    }
  }

  _swap(i, j) {
    const temp = this.heap[i]
    this.heap[i] = this.heap[j]
    this.heap[j] = temp
  }

  heapify(weapons) {
    this.heap = [...weapons]

    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this._percolateDown(i)
    }
  }
}

class TrieNode {
  constructor() {
    this.children = {}
    this.isEndOfWord = false
    this.weapons = []
  }
}

export class Trie {
  constructor() {
    this.root = new TrieNode()
  }

  insert(weapon) {
    const word = weapon.name.toLowerCase()
    let node = this.root

    for (const char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode()
      }
      node = node.children[char]
    }

    node.isEndOfWord = true
    node.weapons.push(weapon)
  }

  search(prefix) {
    const lower = prefix.toLowerCase()
    let node = this.root

    for (const char of lower) {
      if (!node.children[char]) return []
      node = node.children[char]
    }

    return this._collectWeapons(node)
  }

  _collectWeapons(node) {
    let results = []

    if (node.isEndOfWord) {
      results = [...results, ...node.weapons]
    }

    for (const child of Object.values(node.children)) {
      results = [...results, ...this._collectWeapons(child)]
    }

    return results
  }
}

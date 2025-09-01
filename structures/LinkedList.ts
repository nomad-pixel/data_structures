
class Node {
  constructor(
    public value: string,
    public next: Node | null,
    public prev: Node | null,
  ) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoubleLinkedList {
  constructor(value: string,
    public head: Node,
    public tail: Node,
    public length: number,
  ) {
    this.head = new Node(value, null, null);
    this.tail = this.head;
    this.length = 1;
  }

  append(value: string) {
    const newNode = new Node(value, null, null);
    newNode.prev = this.tail;
    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;
    return this;
  }

  prepend(value: string) {
      const newNode = new Node(value, null, null);
      this.head.prev = newNode;
      newNode.next = this.head;
      this.head = newNode;
      this.length++;
      return this;
  }

  reverse() {
    if (!this.head.next) {
        return this.head;
    }
    let first = this.head;
    this.tail = this.head;
    let second = first.next;
    while (second) {
        const temp = second.next;
        second.next = first;
        first = second;
        second = temp;
    }
    this.head.next = null;
    this.head = first;
    return this;
  }
}
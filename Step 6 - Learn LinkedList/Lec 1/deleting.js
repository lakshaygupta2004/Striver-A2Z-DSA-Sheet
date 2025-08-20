class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  insertAtHead(value) {
    const newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  insertAtTail(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  deleteFromHead() {
    if (!this.head) return;
    this.head = this.head.next;
  }

  deleteFromTail() {
    if (!this.head) return;
    if (!this.head.next) {
      this.head = null;
      return;
    }
    let current = this.head;
    while (current.next && current.next.next) {
      current = current.next;
    }
    current.next = null;
  }

  deleteAtPosition(position) {
    if (!this.head) return;
    if (position === 0) {
      this.head = this.head.next;
      return;
    }

    let current = this.head;
    let index = 0;

    while (current && current.next && index < position - 1) {
      current = current.next;
      index++;
    }

    if (current && current.next) {
      current.next = current.next.next;
    } else {
      console.log("Position out of bounds");
    }
  }

  printList() {
    let current = this.head;
    const values = [];
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log(values.join(" -> "));
  }
}

// Usage:
const list = new LinkedList();
list.insertAtTail(1);
list.insertAtTail(2);
list.insertAtTail(3);
list.printList(); // 1 -> 2 -> 3

list.deleteFromHead();
list.printList(); // 2 -> 3

list.deleteFromTail();
list.printList(); // 2

list.insertAtTail(4);
list.insertAtTail(5);
list.deleteAtPosition(1);
list.printList(); // 2 -> 5

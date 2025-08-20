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

  insertAtPosition(position, value) {
    if (position === 0) {
      this.insertAtHead(value);
      return;
    }

    const newNode = new Node(value);
    let current = this.head;
    let index = 0;

    while (current && index < position - 1) {
      current = current.next;
      index++;
    }

    if (current) {
      newNode.next = current.next;
      current.next = newNode;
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
list.insertAtHead(5);
list.insertAtTail(10);
list.insertAtPosition(1, 7);
list.printList(); // Output: 5 -> 7 -> 10
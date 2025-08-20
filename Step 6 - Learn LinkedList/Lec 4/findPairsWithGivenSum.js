// Define node structure
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

// Find tail of the DLL
function getTail(head) {
  let temp = head;
  while (temp.next !== null) {
    temp = temp.next;
  }
  return temp;
}

// Function to find pairs with a given sum
function findPairsWithSum(head, targetSum) {
  if (!head) return;

  let left = head;
  let right = getTail(head);
  const pairs = [];

  while (left !== right && right.next !== left) {
    const sum = left.data + right.data;

    if (sum === targetSum) {
      pairs.push([left.data, right.data]);
      left = left.next;
      right = right.prev;
    } else if (sum < targetSum) {
      left = left.next;
    } else {
      right = right.prev;
    }
  }

  return pairs;
}

// Example usage:
const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
const node4 = new Node(4);
const node5 = new Node(5);

node1.next = node2; node2.prev = node1;
node2.next = node3; node3.prev = node2;
node3.next = node4; node4.prev = node3;
node4.next = node5; node5.prev = node4;

const head = node1;
const targetSum = 7;

const result = findPairsWithSum(head, targetSum);
console.log(result); // Output: [[2, 5], [3, 4]]
// Explanation: The function finds pairs of nodes in a doubly linked list that sum to a given target value.
// Note: The function assumes that the input linked list is non-empty and contains nodes with integer values.
// Note: The function returns an array of pairs, where each pair is an array of two node values that sum to the target value.
// Note: The function handles cases where the target sum is not achievable by any pair of nodes.
// Note: The function uses a two-pointer technique to efficiently find pairs in O(n) time complexity.
// Note: The function assumes that the linked list is sorted in ascending order.
// Note: The function does not modify the original linked list and does not create new nodes.
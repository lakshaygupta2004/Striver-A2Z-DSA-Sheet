// Function to insert an element into the sorted stack
function sortedInsert(stack, element) {
  if (stack.length === 0 || stack[stack.length - 1] <= element) {
    stack.push(element);
  } else {
    // Remove the top element
    const top = stack.pop();
    // Recursively call sortedInsert
    sortedInsert(stack, element);
    // Push the top element back
    stack.push(top);
  }
}

// Function to sort the stack
function sortStack(stack) {
  if (stack.length > 0) {
    // Remove the top element
    const top = stack.pop();
    // Recursively sort the remaining stack
    sortStack(stack);
    // Insert the element back in sorted order
    sortedInsert(stack, top);
  }
}

// Example usage
const stack = [3, 1, 4, 2, 5];
sortStack(stack);
console.log(stack); // Output: [1, 2, 3, 4, 5]
// Explanation: The function sorts a stack using recursion.
// It removes the top element, sorts the remaining stack, and then inserts the removed element back in sorted order.
// Note: The function modifies the original stack and does not create a new one.
// Note: The function uses a helper function sortedInsert to insert elements in sorted order.
// Note: The function assumes that the stack is implemented as an array.
// Note: The function does not handle edge cases like empty stacks or non-numeric elements.
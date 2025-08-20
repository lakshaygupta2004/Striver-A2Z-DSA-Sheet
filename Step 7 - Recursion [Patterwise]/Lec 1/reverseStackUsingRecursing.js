// Helper function to insert an element at the bottom of the stack
function insertAtBottom(stack, element) {
  if (stack.length === 0) {
    stack.push(element);
  } else {
    // Remove the top element
    const top = stack.pop();
    // Recursively insert at bottom
    insertAtBottom(stack, element);
    // Push the top element back
    stack.push(top);
  }
}

// Function to reverse the stack
function reverseStack(stack) {
  if (stack.length > 0) {
    // Remove the top element
    const top = stack.pop();
    // Recursively reverse the remaining stack
    reverseStack(stack);
    // Insert the removed element at the bottom
    insertAtBottom(stack, top);
  }
}

// Example usage
const stack = [1, 2, 3, 4, 5];
reverseStack(stack);
console.log(stack); // Output: [5, 4, 3, 2, 1]
// Explanation: The function reverses a stack using recursion.
// It removes the top element, reverses the remaining stack, and then inserts the removed element at the bottom.
// Note: The function modifies the original stack and does not create a new one.
// Note: The function uses a helper function insertAtBottom to insert elements at the bottom of the stack.
// Note: The function assumes that the stack is implemented as an array.
// Note: The function does not handle edge cases like empty stacks or non-numeric elements.
// Note: The function can be used to reverse any stack-like structure that supports push and pop operations.
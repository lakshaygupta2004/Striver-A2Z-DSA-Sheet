var isPalindrome = function (head) {
    if (head == null || head.next == null) return true;

    // Step 1: Find the middle of the linked list
    let slow = head;
    let fast = head;
    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Step 2: Reverse the second half of the list
    let prev = null;
    let curr = slow;
    while (curr !== null) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }

    // Step 3: Compare the two halves
    let firstHalf = head;
    let secondHalf = prev; // Head of reversed second half
    while (secondHalf !== null) {
        if (firstHalf.val !== secondHalf.val) {
            return false;
        }
        firstHalf = firstHalf.next;
        secondHalf = secondHalf.next;
    }

    // Optional: Restore the original list (reverse the second half back)
    // (not required if just checking)

    return true;
};


// Example usage
const head = {
    val: 1,
    next: {
        val: 2,
        next: {
            val: 2,
            next: {
                val: 1,
                next: null
            }
        }
    }
};
const result = isPalindrome(head);
console.log(result); // Output: true
// Explanation: The function checks if a linked list is a palindrome.
// It uses the fast and slow pointer technique to find the middle of the list,
// then reverses the second half and compares it with the first half.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a while loop to traverse the linked list, checking for palindromes.
// Note: The function uses a variable 'prev' to reverse the second half of the list.
// Note: The function uses a variable 'curr' to traverse the second half of the list.
// Note: The function uses a variable 'firstHalf' to traverse the first half of the list.
// Note: The function uses a variable 'secondHalf' to traverse the second half of the list.
// Note: The function returns true if the list is a palindrome, false otherwise.
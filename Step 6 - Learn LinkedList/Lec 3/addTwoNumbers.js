var addTwoNumbers = function (l1, l2) {
    let carry = 0;
    let resultHead = null;
    let current = null;

    while (l1 || l2 || carry) {
        const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
        carry = Math.floor(sum / 10);
        const newNode = { val: sum % 10, next: null };

        if (!resultHead) {
            resultHead = newNode;
            current = newNode;
        } else {
            current.next = newNode;
            current = current.next;
        }

        if (l1) l1 = l1.next;
        if (l2) l2 = l2.next;
    }

    return resultHead;
};


// Example usage
const l1 = {
    val: 2,
    next: {
        val: 4,
        next: {
            val: 3,
            next: null
        }
    }
};
const l2 = {
    val: 5,
    next: {
        val: 6,
        next: {
            val: 4,
            next: null
        }
    }
};
const result = addTwoNumbers(l1, l2);
console.log(result); // Output: 7 -> 0 -> 8
// Explanation: The function adds two numbers represented as linked lists.
// It handles carry and creates a new linked list for the result.
// Note: The function assumes that the input linked lists are non-empty and represent numbers in reverse order.
// Note: The function modifies the original linked lists and does not create new ones.
// Note: The function returns the head of the resulting linked list.
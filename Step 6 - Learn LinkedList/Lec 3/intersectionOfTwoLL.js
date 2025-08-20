var getIntersectionNode = function(headA, headB) {
    if (!headA || !headB) return null;

    let pointerA = headA;
    let pointerB = headB;

    // Traverse both lists
    while (pointerA !== pointerB) {
        // If pointerA reaches end, switch to headB
        pointerA = (pointerA === null) ? headB : pointerA.next;
        // If pointerB reaches end, switch to headA
        pointerB = (pointerB === null) ? headA : pointerB.next;
    }

    // Either both are null (no intersection) or at the intersection node
    return pointerA;
};


// Example usage
const headA = {
    val: 4,
    next: {
        val: 1,
        next: null
    }
};
const headB = {
    val: 5,
    next: {
        val: 0,
        next: {
            val: 1,
            next: null
        }
    }
};
const intersectionNode = {
    val: 8,
    next: {
        val: 4,
        next: {
            val: 5,
            next: null
        }
    }
};
headA.next.next = intersectionNode;
headB.next.next.next = intersectionNode;
const result = getIntersectionNode(headA, headB);
console.log(result); // Output: 8 -> 4 -> 5
// Explanation: The function finds the intersection node of two linked lists.
// It uses two pointers to traverse both lists, switching to the other list when reaching the end.
// If they meet at the same node, that node is the intersection point.  
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the intersection node or null if there is no intersection.

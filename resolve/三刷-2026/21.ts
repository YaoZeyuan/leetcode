/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
    /**
     * 像拉链一样，左右交织向下遍历即可
     */

    const bufferNode = new ListNode()
    let currentNode = new ListNode()
    bufferNode.next = currentNode
    let leftNode = list1
    let rightNode = list2
    // 没有值
    if (leftNode === null && rightNode === null) {
        return null
    }

    while (leftNode !== null || rightNode !== null) {
        if (leftNode === null) {
            currentNode.next = rightNode
            rightNode = rightNode!.next
            currentNode = currentNode.next!
            continue
        }
        if (rightNode === null) {
            currentNode.next = leftNode
            leftNode = leftNode.next
            currentNode = currentNode.next
            continue
        }
        // 左右节点均存在
        if (leftNode.val <= rightNode.val) {
            currentNode.next = leftNode
            leftNode = leftNode.next
            currentNode = currentNode.next
        } else {
            currentNode.next = rightNode
            rightNode = rightNode.next
            currentNode = currentNode.next
        }
    }
    return bufferNode.next.next
};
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

function rotateRight(head: ListNode | null, k: number): ListNode | null {
    /**
     * 问题分析
     * 实质是: 将链表分为n-k和k两部分，将第n个节点指向第1个节点，第n-k个节点的next置为null, 以第n-k+1个节点为返回的头节点
     * 
     * 实现思路
     * 1.  创建hookNode，保存返回的头节点
     * 2.  编写函数getNodeLength，返回从head节点起的链表长度
     * 3.  编写函数getNode，返回从head节点起，第n个节点，以便进行操作
     * 4.  获取getNode(n-k+1)，作为头部nextHead
     * 5.  获取getNode(n)，将尾部指针指向oldHead
     * 6.  获取getNode(n)，将指针指向head
     * 7.  返回nextHead
     * 
     * 特殊场景
     * k = 0
     * k 大于length
     */

    // 处理特殊情况
    if (head === null || head.next === null) {
        return head
    }

    // 添加工具方法

    /**
     * 获取链表长度
     * @param checkNode 
     * @returns 
     */
    function getLinkLength(checkNode: ListNode | null) {
        let currentCheckNode = checkNode
        let count = 1
        while (currentCheckNode?.next !== null) {
            currentCheckNode = currentCheckNode!.next
            count += 1
        }
        return count
    }


    /**
     * 获取第pos个节点
     */
    function getPosNode(checkHeadNode: ListNode | null, pos: number) {
        let currentCheckNode = checkHeadNode
        let currentPos = 1
        while (currentPos < pos) {
            currentCheckNode = currentCheckNode?.next || null
            currentPos += 1
        }
        return currentCheckNode
    }
    // 保留旧节点
    let oldHeadNode = head
    // 链表长度
    let linkLength = getLinkLength(head)

    // 特殊场景
    const remainK = k % linkLength
    if (remainK === 0) {
        return head
    }

    // 开始操作
    // 尾部节点
    let oldEndNode = getPosNode(head, linkLength)!
    // 新的尾部节点
    let newEndNode = getPosNode(head, linkLength)!
    // 新头部节点-不可能是最后一个节点，所以可以取next
    let newStartNode = newEndNode.next

    // 开始操作
    newEndNode.next = null
    oldEndNode.next = head

    return newStartNode
};
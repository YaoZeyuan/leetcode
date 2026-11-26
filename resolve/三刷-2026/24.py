# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def swapPairs(self, head: ListNode | None) -> ListNode | None:
        """
        解题思路:

        如果长度小于等于2，手工处理
        如果长度大于2，则每次遍历两个节点进行交换，返回原始头
        """
        
        # 长度为0/1
        if head == None or head.next == None:
            return head
        # 长度为2
        if head.next.next == None:
            node1 = head
            node2 = head.next
            node2.next = node1
            node1.next = None
            return node2
        
        # 剩余部分长度一定大于2
        head1 = head
        head2 = head.next

        processNode1 = head2.next
        
        head2.next = head1
        head1.next = processNode1
        # 长度为3时的特例
        if processNode1.next == None:
            return head2
        
        # 缓存指向 node1的地址
        preNode = head1
        # 接着分开处理
        while preNode.next != None:
            processNode1 = preNode.next
            if processNode1.next == None:
                # 奇数场景，待处理链表不足2个，直接返回即可
                return head2
            # 偶数场景，可以继续
            processNode2 = processNode1.next

            # 检查接下来是否还有一组链表等待处理

            # 记录下个节点引用
            bufNode = processNode2.next
            # 开始替换processNode1 和 processNode2
            preNode.next = processNode2
            processNode2.next = processNode1
            processNode1.next = bufNode
            preNode = processNode1


        # 替换完毕，直接返回
        return head2

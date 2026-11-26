# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def removeNthFromEnd(self, head: ListNode | None, n: int) -> ListNode | None:
        """
        首先, 了解列表长度

        接着，创建引导节点，方便处理移除第一个节点的情况

        将第n-1项指向第n+1
        """
        listLength = self.getListLength(head)
        targetItemIndex = listLength - n
        prevHead = ListNode(0, head)
        # 处理特殊情况
        if listLength == 0:
            return None
        if listLength == 1:
            return None
        
        # 前进到前一个节点
        currentIndex = 0
        currentNode = prevHead
        while currentIndex < targetItemIndex:
            currentNode = currentNode.next
            currentIndex += 1
        
        # 做出处理
        currentNode.next = currentNode.next.next

        
        # 一定是这个值
        return prevHead.next

    
    def getListLength(self,  head: ListNode | None):
        """
        获取列表长度
        """
        listLenth = 0 
        currentHead = head
        while currentHead != None:
            listLenth += 1
            currentHead = currentHead.next
        return listLenth
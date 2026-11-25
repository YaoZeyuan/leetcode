# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def addTwoNumbers(self, l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
        """
        问题解析： 
        1. 将两个链表相加
        2. 由于为逆序，所以可以直接相加并输出，不需要考虑位数匹配情况
        
        解题思路:
        实质是将两条链表合成为一条链表。也可以把链表先转成数组，然后操作。这里按链表方式解决

        加法函数: 读取两个节点，返回新节点和进位值。节点不存在视为0
        循环函数: 持续读取两条链表，将节点转给加法函数，待处理完毕后返回首个节点

        """
        output_node = ListNode()

    def loop(self, l1: ListNode | None, l2: ListNode | None):
        current_l1_node = l1
        current_l2_node = l2
        
        is_l1_complete = current_l1_node == None
        is_l2_complete = current_l2_node == None
        current_node, current_init_val = self.add(current_l1_node, current_l2_node, 0)
        return_head_node = current_node
        while not (is_l1_complete and is_l2_complete):
            if not is_l1_complete:
                current_l1_node = current_l1_node.next
            else:
                current_l1_node = None
            if not is_l1_complete:
                current_l2_node = current_l2_node.next
            else:
                current_l2_node = None
            # 更新条件
            is_l1_complete = current_l1_node == None
            is_l2_complete = current_l2_node == None

            next_node, next_init_val = self.add(current_l1_node, current_l2_node, current_init_val)
            current_node.next = next_node
            # 切换节点
            current_node = next_node
            current_init_val = next_init_val
        # 循环完毕, 解决最后一位进位
        if current_init_val > 0:
            current_node.next = ListNode(current_init_val)
        return return_head_node


    def add(self, l1: ListNode | None, l2: ListNode | None, inital_val: int = 0) -> [ListNode, int]:
        l1_val = self.getVal(l1)
        l2_val = self.getVal(l2)

        summary = l1_val + l2_val + inital_val
        
        base_val = summary % 10
        next_val = 0
        if summary > 10:
            next_val = 1
        
        return ListNode(base_val), next_val
    
    def getVal(self, l1: ListNode | None) -> int:
        """
        获取节点值，默认为0
        """
        if l1 == None:
            return 0
        return l1.val


print(Solution().addTwoNumbers(None, None))


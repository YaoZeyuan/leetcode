import math

class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        """
        解题思路:

        实际上是快速查找，思路是快速削去不存在目标值的区间

        1.  确认数组中是否有目标值，如果没有，返回[-1,-1]
        2.  如果有，从数组中段检查，看是否有目标值。
            1. 如果没有，舍弃不存在的部分，递归检查。
            2. 如果有，向左右两边延伸，继续检查
        
        实际上是两个问题:
        - 找到指定数字的首次出现位置
        - 找到指定数字的最后一次出现位置

        """
        # 先处理特殊情况
        if len(nums) == 0:
            return [-1, -1]

        if self.hasTargetVal(nums, target) == False:
            return [-1, -1]
        first_index = self.findFirstIndex(nums, target, 0, len(nums)-1)
        last_index = self.findLastIndex(nums, target, 0, len(nums)-1)

        return [first_index, last_index]        

    def hasTargetVal(self, nums: list[int], target: int)->bool:
        """
        如果最左侧大于目标，最右侧小于目标，则一定没有目标值
        """
        if nums[0] > target:
            return False
        if nums[len(nums) - 1] < target:
            return False
        return True

    def findFirstIndex(self, nums: list[int], target: int, startPos:int, endPos:int)->int:
        """
        不一定有值，找到首次出现位置
        """
        if startPos == endPos:
            if nums[startPos] == target:
                return startPos
            else:
                return -1
        middle_index = startPos + math.floor((endPos - startPos) / 2) 
        if middle_index == startPos:
            if nums[startPos] == target:
                # 左右一致，只有这个了
                return startPos
            elif nums[endPos] == target:
                return endPos
            else:
                return -1


        if nums[middle_index] < target:
            # 偏小 -> 向右找
            return self.findFirstIndex(nums, target, middle_index, endPos)
        elif nums[middle_index] > target:
            # 偏大 -> 向左找
            return self.findFirstIndex(nums, target, startPos, middle_index)
        else:
            # 正好 -> 向左找
            if nums[middle_index - 1] != target:
                return middle_index
            else:
                return self.findFirstIndex(nums, target, startPos, middle_index - 1)
    
    def findLastIndex(self, nums: list[int], target: int, startPos:int, endPos:int)->int:
        """
        不一定有值，如果有，要找到末次出现位置
        """
        if startPos == endPos:
            if nums[startPos] == target:
                return startPos
            else:
                return -1

        middle_index = startPos + math.ceil((endPos - startPos) / 2) 
        if middle_index == endPos:
            if nums[endPos] == target:
                # 左右一致，只有这个了
                return endPos
            elif nums[startPos] == target:
                return startPos
            else:
                return -1


        if nums[middle_index] < target:
            # 偏小 -> 向右找
            return self.findLastIndex(nums, target, middle_index, endPos)
        elif nums[middle_index] > target:
            # 偏大 -> 向左找
            return self.findLastIndex(nums, target, startPos, middle_index)
        else:
            # 正好 -> 向右找
            if nums[middle_index + 1] != target:
                return middle_index
            else:
                return self.findLastIndex(nums, target, middle_index + 1, endPos)
            
print(Solution().searchRange([0,0,1,2,2], 0))
# print(Solution().searchRange([2,2], 2))
# print(Solution().searchRange([1,2,2,3,4,4,4], 4))
# print(Solution().searchRange([5,7,7,8,8,10], 6))
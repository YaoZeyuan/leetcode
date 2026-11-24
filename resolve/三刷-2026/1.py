class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        """
        问题: 找到两个相加后等于target的元素，且每个元素只能用一次
        
        解决思路:
        1. 直接map映射不可行。重复元素只会记一个index
        2. 循环两次列表，检查相加是否等于目标值，相等则返回
        """
        for currentIndex,detectNum in enumerate(nums):
            for nextIndex,nextNum in enumerate(nums):
                if currentIndex == nextIndex:
                    # 相同元素，无需比较
                    continue
                if (detectNum + nextNum) == target:
                    return [currentIndex, nextIndex]
        # 匹配失败
        return []
        

sol = Solution()
result = sol.twoSum([3,2,4], 6)
print("result => ", result)
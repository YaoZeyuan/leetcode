class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # 初始化数字 -> index映射关系
        numMap = {}
        for index,num in enumerate(nums):
            numMap[num] = index
        # 开始检验目标数字是否存在
        for currentIndex,detectNum in enumerate(nums):
            targetNum = target - detectNum
            if targetNum < 0:
                # 不考虑负数情况
                continue
            hasTargetNum = not (numMap.get(targetNum) is None)
            if not hasTargetNum:
                # 没有目标数字就返回
                continue
            targetIndex = numMap.get(targetNum)
            return [currentIndex, targetIndex]
        # 匹配失败
        return []
        

sol = Solution()
result = sol.twoSum([3,2,4], 6)
print("result => ", result)
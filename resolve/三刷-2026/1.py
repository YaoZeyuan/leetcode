class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        """
        问题: 找到两个相加后等于target的元素，且每个元素只能用一次
        
        解决思路:
        1. 直接map映射不可行。重复元素只会记一个index
        2. 循环两次列表，检查相加是否等于目标值，相等则返回

        进阶思路: hash表
        关键点：先查后插。这样因为还没插入，可以保证当前元素永远不会和自己匹配
        该思路对三数和、四数和也有效
        """
        cacheMap = dict()
        for currentIndex,detectNum in enumerate(nums):
            needNum = target - detectNum
            if  needNum in cacheMap:
                # 成功匹配，进行返回
                return [currentIndex, cacheMap.get(needNum)]
            else:
                # 没有匹配，再插入到数据库中
                cacheMap[detectNum] = currentIndex
        # 匹配失败
        return []
        

sol = Solution()
result = sol.twoSum([3,2,4], 6)
print("result => ", result)
class Solution:
    def maxArea(self, height: list[int]) -> int:
        """
        解题思路:
        从两边向中间收缩
        如果想有比两边更大的面积，一定要有更高的墙才可以，所以可以通过持续收缩，寻找高墙的方式确认问题是否有解

        - 一次缩一边，直到遇到比当前大的值，停止，计算面积，然后从另一侧开始缩减
        - 统计最大面积
        """

        # 初始化数据
        start_pos = 0
        end_pos = len(height) - 1

        max_area = 0
        current_area = 0

        # 开始缩放
        left_height = height[start_pos]
        right_height = height[end_pos]
        
        while (start_pos < end_pos):
            # 计算本轮下的面积
            current_area = self.computeArea(start_pos, end_pos, height)    
            max_area = max(current_area, max_area)
            
            # 如果缩放后比原先低，就继续缩放
            while (left_height >=  height[start_pos] and right_height >=  height[end_pos]):
                if left_height > right_height:
                    end_pos -= 1
                else:
                    start_pos += 1
                if start_pos > end_pos:
                    break
            # 直到有一个更高的墙壁出现，或者开始/结束位置一致，流程结束
            # 更新当前宽高
            if end_pos > 0 and start_pos < len(height):
                left_height = height[start_pos]
                right_height = height[end_pos]
        return max_area

    # 快速计算面积
    def computeArea(self, start_pos:int, end_pos:int, rawList: list[int]) -> int:
        length = end_pos - start_pos
        height = min(rawList[end_pos], rawList[start_pos])
        return height * length


print(Solution().maxArea([1,1]))
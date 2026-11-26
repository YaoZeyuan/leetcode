class Solution:
    def threeSumClosest(self, nums: list[int], target: int) -> int:
        """
        要求: 从输入数组中找出3个不同的数，使和最接近target

        思路: 
        同三数之和，只是需要找到最接近target的值，且只记录1组即可

        -  先排序
        -  再从左/右分别递进
        -  直到完成全部验证
        """

        # 处理边界场景
        if len(nums) < 3:
            return 0
        if len(nums) == 3:
            return nums[0] + nums[1] + nums[2]
        
        # 初始化变量
        current_val = nums[0] + nums[1] + nums[2]
        current_diff_val = abs(target - current_val)
        current_list = []
        # 复制一份使用
        target_nums = nums.copy()
        # 排序-从小到大
        target_nums.sort()

        # 开始遍历、检查

        for base_index in range(len(target_nums)):
            left_index = base_index + 1
            right_index = len(target_nums) - 1
            
            base_val = target_nums[base_index]
            while left_index < right_index:
                left_val = target_nums[left_index]
                right_val = target_nums[right_index]
                
                test_val = base_val + left_val + right_val
                test_val_diff = test_val - target
                # 方便观察运行状态
                demo_val_list = [base_val , left_val , right_val]
                # 差距绝对值
                test_val_diff_abs = abs(test_val_diff)
                if test_val_diff_abs == 0:
                    # 匹配到最接近值，直接返回
                    return test_val
                if test_val_diff_abs < current_diff_val:
                    # 若有比当前情况更接近的，更新数据
                    current_diff_val = test_val_diff_abs
                    current_val = test_val
                    current_list = [base_val, left_val, right_val]
                if test_val_diff < 0:
                    # 偏小，需要增大
                    left_index += 1
                if test_val_diff > 0:
                    # 偏大，需要减小
                    right_index -= 1
        # 循环完毕后
        return current_val


print(Solution().threeSumClosest([4,0,5,-5,3,3,0,-4,-5],-2))
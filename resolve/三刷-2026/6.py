class Solution:
    def convert(self, s: str, numRows: int) -> str:
        """
        思路：
        实质是二维数组填充，从上到下进行，完成后将各数组进行join
        """
        
        # 所以先创建出这些数组
        chatListGroup = []
        init_row_count = 0
        while init_row_count < numRows:
            chatListGroup.append([])
            init_row_count += 1

        # 然后将字符填进去
        char_index = 0
        # 实际计算中使用到的index(两边需要额外处理)
        compute_index = 0
        # 是否进行反转
        is_need_reverse = False
        while char_index < len(s):
            char = s[char_index]
            # 填充第一列
            line_no = compute_index % numRows
            if is_need_reverse:
                # 颠倒时需要额外处理
                line_no = numRows - line_no - 1

            chatListGroup[line_no].append(char)
            char_index += 1
            compute_index += 1
            if(compute_index > 0 and compute_index % numRows == 0):
                # 此时需要反转
                is_need_reverse = not is_need_reverse
                if is_need_reverse is True:
                    # 在最下面一排时，需要额外加一，空掉一个
                    compute_index += 1
                else :
                    # 在最上面一排时，也需要+1，以跳过最上一层的填充
                    compute_index += 1
        # 最后合并到一起输出
        level_1_list = []
        for chatList in chatListGroup:
            level_1_list.append("".join(chatList))

        return "".join(level_1_list)

print(Solution().convert("0123456789", 5))

        
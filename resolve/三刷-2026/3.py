class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        """
        解题思路:

        1.  选定起始点，不断延展，记录当前长度和最大长度
        2.  若延展到最后，那么符合条件
        3.  若延展失败，则剃掉最接近起始点的重复字符，继续延展
        4.  直到字符串结尾

        特殊情况处理:
        1.  若字符串长度为0/1，直接返回
        """
        if len(s) < 2:
            return len(s)
        # 初始化最长字符串长度
        current_len = 0
        max_len = 0
        index = 0

        start_pos = 0
        end_pos = len(s) - 1
        window_map:dict[str, int] = {}
        while index < len(s):
            test_char = s[index]
            if not test_char in window_map:
                # 若不在列表中，记录，并前进1
                window_map[test_char] = index
                end_pos = index
                current_len = end_pos - start_pos + 1
                max_len = max(current_len, max_len)
            else:
                # 若在列表中，起始游标前进至第一次重复的字符的下一位
                start_pos = window_map[test_char] + 1
                end_pos = index
                current_len = end_pos - start_pos + 1
                max_len = max(current_len, max_len)
                # 重建window_map
                current_str = s[start_pos:(end_pos+1)]
                window_map = {}
                for char_index,char in enumerate(current_str):
                    window_map[char] = char_index + start_pos
            index = index + 1
        return max_len

print(Solution().lengthOfLongestSubstring("01200120034"))
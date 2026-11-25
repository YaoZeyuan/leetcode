class Solution:
    def longestCommonPrefix(self, strs: list[str]) -> str:
        """
        思路：

        从第0位开始, 逐个遍历列表，检查对应位字符是否均相同，若均相同，记录并检查下一个
        若不相同，停止流程
        直到最短字符串的重点

        """
        
        result_char_list = []
        min_index = 999999999999999999999999999
        current_index = 0

        if len(strs) == 0:
            return ''
        if len(strs) == 1:
            return strs[0]

        # 找到最短的字符串
        for str_list in strs:
            min_index = min(min_index, len(str_list))

        # 然后依次检查是否相同
        while current_index < min_index:
            char = strs[0][current_index]
            for str_list in strs:
                if char != str_list[current_index]:
                    return "".join(result_char_list)
            result_char_list.append(char)
            current_index += 1
        
        return "".join(result_char_list)
    
print(Solution().longestCommonPrefix(["flower","flow","flight"]))
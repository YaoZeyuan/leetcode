import math

class Solution:
    def longestPalindrome(self, s: str) -> str:
        """
        解题思路:
        1.  生成所有可能子串
        2.  判断子串是否为回文字符串
        """    
        string_lenght = len(s)
        if string_lenght == 0:
            return s
        if string_lenght == 1:
            return s
        current_check_length = len(s)
        while current_check_length > 1:
            check_str_list = self.generateSubString(current_check_length, s)
            for check_str in check_str_list:
                if(self.isPalindrome(check_str)):
                    return check_str
            current_check_length -= 1
        return s[0]


    def generateSubString(self, sub_str_len: int, s:str) -> list[str]:
        str_list = []
        start_pos = 0
        end_pos = len(s) - sub_str_len
        while start_pos <= end_pos:
            if s[start_pos] == s[start_pos+sub_str_len - 1 ]:
                # 这里先自行过滤下，如果不匹配就没必要生成了
                str_list.append(s[start_pos:(start_pos+sub_str_len)])
            start_pos += 1
        return str_list

    
    def isPalindrome(self, s: str) -> bool:
        """
        判断是否为回文字符串

        s[::-1]也行
        """
        s_length = len(s)
        half_s_length = math.ceil(s_length/2)
        index = 0
        while index < half_s_length:
            if s[index] != s[s_length - index - 1]:
                return False
            index += 1
        return True
    

print( Solution().longestPalindrome("1234567890abcdefghijklmnopqrstuvwxyz"))
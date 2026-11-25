class Solution:
    def intToRoman(self, num: int) -> str:
        """
        思路:

        实际是一个数字按位拆解的过程
        - 如果位数不是4/9，正常拼接字符串
        - 如果位数为4/9，使用特殊字符串

        - 按1000/100/10/1共4种场景拆解即可
        """
        result_char_list = []
        # 首先拆解千位，最多3999
        if num >= 1000:
            repeat_time = num // 1000
            result_char_list.append(self.switch(1000) * repeat_time)
        num = num % 1000
        # 接着是百/十/个位
        # 百位
        if num >= 100:
            if num // 100 == 9:
                result_char_list.append(self.switch(900))
            elif num // 100 == 4:
                result_char_list.append(self.switch(400))
            elif num >= 500:
                result_char_list.append(self.switch(500))
                result_char_list.append(self.switch(100) * (num // 100 - 5))
            else:
                # 大于100的情况
                result_char_list.append(self.switch(100) * (num // 100))
        num = num % 100
        # 十位
        if num >= 10:
            if num // 10 == 9:
                result_char_list.append(self.switch(90))
            elif num // 10 == 4:
                result_char_list.append(self.switch(40))
            elif num >= 50:
                result_char_list.append(self.switch(50))
                result_char_list.append(self.switch(10) * (num // 10 - 5))
            else:
                # 大于10的情况
                result_char_list.append(self.switch(10) * (num // 10))
        num = num % 10
        # 个位
        if num >= 1:
            if num  == 9:
                result_char_list.append(self.switch(9))
            elif num  == 4:
                result_char_list.append(self.switch(4))
            elif num >= 5:
                result_char_list.append(self.switch(5))
                result_char_list.append(self.switch(1) * (num // 1 - 5))
            else:
                # 大于1的情况
                result_char_list.append(self.switch(1) * (num // 1))
        return "".join(result_char_list)

    def switch(self,num:int) -> str:
        if num == 900:
            return 'CM'
        if num == 400:
            return 'CD'
        if num == 90:
            return 'XC'
        if num == 40:
            return 'XL'
        if num == 9:
            return 'IX'
        if num == 4:
            return 'IV'
        if num == 1:
            return "I"
        if num == 5:
            return "V"
        if num == 10:
            return "X"
        if num == 50:
            return "L"
        if num == 100:
            return "C"
        if num == 500:
            return "D"
        if num == 1000:
            return "M"
        return ""

print(Solution().intToRoman(58))
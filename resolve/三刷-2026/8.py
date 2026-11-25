class Solution:
    def char2int(self, char:str) -> int:
        if char == '0':
            return 0
        if char == '1':
            return 1
        if char == '2':
            return 2
        if char == '3':
            return 3
        if char == '4':
            return 4
        if char == '5':
            return 5
        if char == '6':
            return 6
        if char == '7':
            return 7
        if char == '8':
            return 8
        if char == '9':
            return 9
    def myAtoi(self, s: str) -> int:
        # 首先移除空格
        next_s = s.lstrip()
        if(len(next_s) == 0):
            return 0
        isPositive = True 
        # 判断接下来是否为+/-
        if next_s[0] == '-':
            next_s = next_s[1:]
            isPositive = False
        else :
            if next_s[0] == '+':
                next_s = next_s[1:]
        if(len(next_s) == 0):
            return 0
        if not next_s[0].isnumeric():
            # 非数字，返回0
            return 0
        
        # 从剩余字符中抽取出数字
        buffer_list = []
        for char in next_s:
            if char.isnumeric():
                buffer_list.append(char)
            else:
                break
        val = 0
        buffer_list.reverse()
        for char_index,char in enumerate(buffer_list):
            val += self.char2int(char) * pow(10, char_index)

        if isPositive == False:
            val = 0 - val

        lower_val = 0-pow(2,31)
        upper_val = pow(2,31) - 1
        if val <= lower_val:
            return lower_val
        if val >= upper_val:
            return upper_val
        return val


print(Solution().myAtoi(""))
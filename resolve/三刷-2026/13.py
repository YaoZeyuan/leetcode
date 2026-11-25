class Solution:
    def romanToInt(self, s: str) -> int:
        """
        思路：
        实际是字符串匹配的过程
        - 优先匹配4/9的情况，匹配到就累加
        - 4/9场景只出现1次，因此可以暴力执行
        - 然后再逐个字母匹配
        """
        sum_val = 0
        speialValMap ={
            "CM":900,
            "CD": 400,
            "XC": 90,
            "XL":40,
            "IX": 9,
            "IV": 4
        }
        commonValMap = {
            "I": 1,
            "V": 5,
            "X": 10,
            "L": 50,
            "C": 100,
            "D": 500,
            "M": 1000,
        }
        process_str = s
        for charKey, val in speialValMap.items():
            # 发现就移除，并累加上去
            if process_str.find(charKey) >= 0:
                sum_val += val
                process_str = process_str.replace(charKey, "")
        # 常数可以直接累加
        for charKey, val in commonValMap.items():
            sum_val += val * process_str.count(charKey)
        return sum_val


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
    
print(Solution().romanToInt("MCMXCIV"))
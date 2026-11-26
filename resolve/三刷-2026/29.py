class Solution:
    def divide(self, dividend: int, divisor: int) -> int:
        """
        思路: 

        1. 要分为符号相同、符号不同两种场景处理
        2. 需要实现快速乘除法 
        """
        
        counter = 0
        currentDividend  = dividend
        # 常规检查
        if divisor == 0:
            return 0

        
        isNeedReverse = False
        # 确保符号一样
        if (dividend > 0 and  divisor < 0) or  (dividend < 0 and  divisor > 0) :
            currentDividend = abs(currentDividend)
            divisor = abs(divisor)
            isNeedReverse = True
        else:
            currentDividend = abs(currentDividend)
            divisor = abs(divisor)

        counter = self.fastDiv(currentDividend, divisor)
    
        val = self.formatVal(counter, isNeedReverse)
        
        return val
    

    def faseFindMiddle(self,dividend:int,divisor:int):
        """
        快速查找最接近一半时的倍数值

        要去除数和被除数都是正数
        """
        muiltCount = 0
        remain = dividend - divisor
        while dividend >= divisor:
            remain = dividend - divisor
            divisor = divisor + divisor
            if muiltCount == 0:
                muiltCount = muiltCount + 1
            else:
                muiltCount = muiltCount + muiltCount
        return muiltCount, remain
    
    def fastDiv(self,dividend:int,divisor:int):
        """
        基于折半减法，实现快速触发
        """
        counter = 0
        remain = dividend
        while remain > 0:
            nextCounter,nextRemain=  self.faseFindMiddle(remain, divisor)
            counter = counter + nextCounter
            remain = nextRemain
        return counter
    
    def formatVal(self, val:int, isNeedReverse:bool):
        """
        格式化商        
        """
        max_val = 2147483647 # pow(2, 31)-1
        min_val =  -2147483648 # 0 - pow(2, 31)
        if isNeedReverse:
            val = 0 - val

        if val > max_val:
            return max_val
        elif val < min_val:
            return min_val
        return val
    
print(Solution().divide(-2147483648,1))
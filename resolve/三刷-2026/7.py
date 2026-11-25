class Solution:
    def reverse(self, x: int) -> int:
        # 符号检验
        isBiggerThan0 = x > 0
        x_str = str(x)
        if not isBiggerThan0:
            x_str = str(-x)
        reversed_x_str = x_str[::-1]
        reversed_x = int(reversed_x_str)
        final_result = reversed_x
        if not isBiggerThan0:
            final_result = -reversed_x
        # 范围检验
        if final_result > (pow(2, 31) -1):
            return 0
        if final_result < (0- pow(2, 31)):
            return 0
        return final_result

print(Solution().reverse(1534236469))
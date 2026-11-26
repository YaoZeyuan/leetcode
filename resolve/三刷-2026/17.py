class Solution:
    def letterCombinations(self, digits: str) -> list[str]:
        """
        深度优先遍历多叉树即可
        """
        result_list = []
        for digit in digits:
            val_list = self.getVal(digit)
            # 复制一份原数组，开始扩展
            buf_result_list = result_list.copy()
            result_list.clear()
            for val in val_list:
                if len(buf_result_list) > 0:
                    for buf_result in buf_result_list:
                        result_list.append( "".join(buf_result) + val)
                else:
                    result_list.append(val)
        return result_list

    
    def getVal(self, digit: str):
        if digit == '2':
            return ['a','b','c']
        elif digit == '3':
            return ['d','e','f']
        elif digit == '4':
            return ['g', 'h','i']
        elif digit == '5':
            return ['j', 'k','l']
        elif digit == '6':
            return ['m','n','o']
        elif digit == '7':
            return ['p','q','r','s']
        elif digit == '8':
            return ['t','u','v']
        elif digit == '9':
            return ['w','x','y', 'z']
        return []


print(Solution().letterCombinations("23"))
class Solution:
    cacheMap:map(int, list[str]) = {
        1: ["()"]
    }

    def generateParenthesis(self, n: int) -> list[str]:
        """
        思路：

        这是一道递归类题目

        什么是合法的括号? 
        1.  左右匹配
        2.  不打断其他的匹配

        解法：
        先生成1个括号
        此后每增加一个括号，就把上一轮的值，不断从每个位置插入，再加一层轮廓
        """

        if n in self.cacheMap:
            return self.cacheMap[n]
        if n == 1:
            return self.cacheMap[1]
        
        beforeNList = self.generateParenthesis(n-1)
        resultSet = set()
        for strContent in beforeNList:
            resultSet.add("(" + strContent + ")")
            for index in range(len(strContent)):
                resultSet.add(strContent[:index] + "()" + strContent[index:])
        resultList = []
        for x in resultSet:
            resultList.append(x)
        self.cacheMap[n] = resultList
        return self.cacheMap[n]

        
print(Solution().generateParenthesis(4))
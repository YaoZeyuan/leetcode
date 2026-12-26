function minDistance(word1: string, word2: string): number {
    /**
     * 这道题比较难以理解，通过记思路硬完成的
     * 
     * 原理: word1 和 word2 之间的最短编辑距离，为 min(w1 + 1, w2+1, w1/w2替换一个字符)中的最小值，每次只需要算加一个字符后如何处理即可
     * 
     * 所以执行过程为:
     * 建立二维数组，i、j分别对应w1和w2的第i、j个字符:
     * 假定w1长度为0，则得到w2从0到全长的编辑距离
     * 假定w2长度为0，则得到w1从0到全长的编辑距离
     * 
     * 针对每一个非0值，取[i-1][j]、[i][j-1]中最小值，再检查新增字符i、j是否相等，相等则+0(不需要编辑)，不相等+1(需要编辑1次)
     * 
     * 返回[i][j]值
     * 
     * 注: 为方便计算，从空字符串开始记录，这样x、y的值和字符串总长度一样
     */

    // 防范特殊情况
    if (word1.length === 0) {
        return word2.length
    }
    if (word2.length === 0) {
        return word1.length
    }

    const maxOpCount = word1.length + word2.length

    const cacheMap: number[][] = []
    // 方便操作数组
    function getXY(x: number, y: number) {
        return cacheMap?.[y]?.[x] ?? maxOpCount
    }
    function setXY(val: number, x: number, y: number) {
        cacheMap[y][x] = val
        return
    }
    // 初始化数组
    for (let y = 0; y <= word2.length; y++) {
        cacheMap[y] = []
        for (let x = 0; x <= word1.length; x++) {
            cacheMap[y].push(maxOpCount)
        }
    }
    // 初始化第一行/第一列的值
    // 由于是和空字符串对比，所以一定要加一
    for (let x = 1; x <= word1.length; x++) {
        setXY(x, x, 0)
    }
    for (let y = 0; y <= word2.length; y++) {
        setXY(y, 0, y)
    }
    setXY(0, 0, 0)

    // 开始逐步生成x,y列的数据
    for (let y = 1; y <= word2.length; y++) {
        for (let x = 1; x <= word1.length; x++) {
            const char1 = word1[x - 1]
            const char2 = word2[y - 1]
            if (char1 === char2) {
                const minVal = Math.min(getXY(x, y - 1) + 1, getXY(x - 1, y) + 1, getXY(x - 1, y - 1))
                setXY(minVal, x, y)
            } else {
                const minVal = Math.min(getXY(x, y - 1) + 1, getXY(x - 1, y) + 1, getXY(x - 1, y - 1) + 1)
                setXY(minVal, x, y)
            }
        }
    }
    return getXY(word1.length, word2.length)
};

console.log(minDistance("hr", "ro"))
function fourSum(nums: number[], target: number): number[][] {
    /**
     * 该问题先使用穷举实现
     * 
     * - 减掉一个数，看剩下的数中能否相加等于remain
     * - 若可以，返回并拼接成最终结果
     * - 若不行，返回空数组
     * - 使用sort对结果排序，作为key进行去重
     */
    const resultMap: Map<string, number[]> = new Map()

    function findResult(nextNumList: number[], remain: number, remainCount: number) {
        // 若只剩一个，则只需要检查是否有和remain相同的数字
        if (remainCount === 1) {
            const result = []
            for (const value of nextNumList.filter(item => item === remain)) {
                result.push([value])
            }
            return result
        }
        if (nextNumList.length < remainCount) {
            // 数量不足，不需要排查
            return []
        }

        let resultList: number[][] = []
        // 若剩余多个，则移除后检查是否有匹配的
        for (let index = 0; index < nextNumList.length; index++) {
            const checkItem = nextNumList[index]
            // 下一组数据为从结果集中移除index后的数组
            const nextCheckItemList = nextNumList.filter((val, checkIndex) => {
                return checkIndex !== index
            })
            const nextRemain = remain - checkItem
            const nextResultList = findResult(nextCheckItemList, nextRemain, remainCount - 1).filter(item => item.length !== 0)
            if (nextResultList.length === 0) {
                continue
            }
            // 否则, 组合拼接到一起就是对应值
            for (const nextResultItem of nextResultList) {
                resultList.push([checkItem, ...nextResultItem])
            }
        }
        return resultList
    }

    // 对结果去重
    const checkResultList = findResult(nums, target, 4)
    for (const item of checkResultList) {
        const key = item.sort().join("-")
        resultMap.set(key, item)
    }
    return [...resultMap.values()]
};

console.log(fourSum([2, 2, 2, 2, 2], 8))
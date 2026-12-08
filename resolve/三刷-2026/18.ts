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
    // 当只剩余2个时，对计算结论进行缓存
    // key为remain_排序后数组join形成的key => 计算结果
    const remain2ResultCache: Map<string, number[][]> = new Map()

    function findResult(nextNumList: number[], remain: number, remainCount: number) {
        if (nextNumList.length < remainCount) {
            // 数量不足，不需要排查
            return []
        }
        // 若只剩一个，则只需要检查是否有和remain相同的数字
        if (remainCount === 1) {
            const result = []
            for (const value of nextNumList.filter(item => item === remain)) {
                result.push([value])
            }
            return result
        }
        // 若只剩两个，则可以通过key-value加速
        if (remainCount === 2) {
            // 继续加速-增加结果缓存
            const checkKey = `${remain}_${nextNumList.join("-")}`
            if (remain2ResultCache.has(checkKey)) {
                return remain2ResultCache.get(checkKey)!
            }

            // 先建立key-value表
            const cacheMap: Map<number, number> = new Map()
            for (const item of nextNumList) {
                if (cacheMap.has(item)) {
                    cacheMap.set(item, cacheMap.get(item)! + 1)
                } else {
                    cacheMap.set(item, 1)
                }
            }
            let result: Map<string, number[]> = new Map()
            // 然后只要检查是否有余下的值，就可以快速检测是否有匹配的
            for (const checkItem of nextNumList) {
                const nextRemain = remain - checkItem
                if (checkItem !== nextRemain) {
                    if (cacheMap.has(nextRemain) === false) {
                        // 不能完成匹配
                        continue
                    } else {
                        result.set([checkItem, nextRemain].sort().join("-"), [checkItem, nextRemain])
                    }
                } else {
                    if (cacheMap.get(nextRemain)! > 1) {
                        result.set([checkItem, nextRemain].sort().join("-"), [checkItem, nextRemain])
                    } else {
                        // 候选项不足，一定不能完成匹配
                        continue
                    }
                }
            }

            // 继续加速-缓存数据
            remain2ResultCache.set(checkKey, [...result.values()])
            return [...result.values()]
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

    // 对结果去重-nums要先排序一遍，方便检索
    const checkResultList = findResult(nums.sort(((a, b) => a - b)), target, 4)
    for (const item of checkResultList) {
        const key = item.sort().join("-")
        resultMap.set(key, item)
    }
    return [...resultMap.values()]
};

// console.log(fourSum([-494, -487, -471, -470, -465, -462, -447, -445, -441, -432, -429, -422, -406, -398, -397, -364, -344, -333, -328, -307, -302, -293, -291, -279, -269, -269, -268, -254, -198, -181, -134, -127, -115, -112, -96, -94, -89, -58, -58, -58, -44, -2, -1, 43, 89, 92, 100, 101, 106, 106, 110, 116, 143, 156, 168, 173, 192, 231, 248, 256, 281, 316, 321, 327, 346, 352, 353, 355, 358, 365, 371, 410, 413, 414, 447, 473, 473, 475, 476, 481, 491, 498], 8511))

// console.log(fourSum([1, 0, -1, 0, -2, 2], 0))
console.log(fourSum([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90], 200))
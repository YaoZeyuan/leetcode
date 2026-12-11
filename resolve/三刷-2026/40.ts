function combinationSum2(candidates: number[], target: number): number[][] {
    // 实质是一个递归算法
    // 对于数字x，剩余数字中是否存在值，使得相加等于他
    // 最后排序过滤下
    function getKey(numList: number[]) {
        numList.sort()
        return numList.join("-")
    }
    const globalCache: Record<number, Record<string, number[][]>> = {
    }
    function generateList(chooseList: number[], testValue: number): number[][] {
        let bufResultList: number[][] = []
        const minValue = Math.min(...chooseList)
        // 主动过滤掉匹配值不存在的场景
        if (testValue < minValue) {
            return []
        }
        const realChooseList = chooseList.filter(item => item <= testValue)

        for (let index = 0; index < realChooseList.length; index++) {
            let item = realChooseList[index]
            if (testValue === item) {
                // 直接相等，问题结束
                bufResultList.push([item])
            } else {
                // 如果不相等的话，检查剩余数字中是否有能组合到一起的
                const nextChooseList = realChooseList.filter((item, itemIndex) => {
                    return index !== itemIndex
                })
                const numsKey = getKey(nextChooseList)
                const nextCheckValue = testValue - item
                let nextList = []
                if (globalCache?.[nextCheckValue]?.[numsKey]) {
                    nextList = globalCache[nextCheckValue][numsKey]
                } else {
                    nextList = generateList(nextChooseList, nextCheckValue)
                    if (!globalCache[nextCheckValue]) {
                        globalCache[nextCheckValue] = {}
                    }
                    globalCache[nextCheckValue][numsKey] = nextList
                }

                if (nextList.length !== 0) {
                    // 添加跑得通的候选项
                    bufResultList.push(...nextList.map(nextAnswerList => {
                        return [item, ...nextAnswerList]
                    }))
                }
            }
        }
        const resultList: number[][] = []
        const keySet: Set<string> = new Set()
        for (let checkList of bufResultList) {
            const key = getKey(checkList)
            if (keySet.has(key)) {
                continue
            } else {
                keySet.add(key)
            }
            resultList.push(checkList)
        }
        return resultList
    }

    candidates.sort()
    return generateList(candidates, target)
};

// console.log(combinationSum2([10, 1, 2, 7, 6, 1, 5], 8))

// console.log(combinationSum2([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 27))
console.log(combinationSum2([14, 6, 25, 9, 30, 20, 33, 34, 28, 30, 16, 12, 31, 9, 9, 12, 34, 16, 25, 32, 8, 7, 30, 12, 33, 20, 21, 29, 24, 17, 27, 34, 11, 17, 30, 6, 32, 21, 27, 17, 16, 8, 24, 12, 12, 28, 11, 33, 10, 32, 22, 13, 34, 18, 12], 27))
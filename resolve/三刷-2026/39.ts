

/**
 * 递归解决
 * 
 * target 依次减去每一个值，直到剩下的数据正好能拼出实际值，或者不能拼出实际值
 */
function combinationSum(candidates: number[], target: number): number[][] {
    const cacheMap: Map<number, Map<string, number[]>> = new Map()
    const notSupport: Set<number> = new Set()

    function getResult(candidateList: number[], currentTarget: number): number[][] {
        if (cacheMap.has(currentTarget)) {
            return [...cacheMap.get(currentTarget)?.values()!]
        }
        if (notSupport.has(currentTarget)) {
            return []
        }

        const resultList: number[][] = []
        for (const candidate of candidates) {
            if (currentTarget < candidate) {
                // 不能使用
                continue
            }
            const remain = currentTarget - candidate
            if (remain === 0) {
                // 匹配成功
                resultList.push([candidate])
                continue
            }
            const subResultList = getResult(candidateList, remain)
            if (subResultList.length === 0) {
                // remain无法使用
            } else {
                // 成功匹配
                resultList.push(...subResultList.map(item => [candidate, ...item]))
            }
        }
        if (resultList.length === 0) {
            notSupport.add(currentTarget)
        } else {
            const subMap = new Map()
            const nextList = resultList.map(item => item.sort())
            for (const item of nextList) {
                subMap.set(item.join("-"), item)
            }
            cacheMap.set(currentTarget, subMap)
        }

        const subMap = new Map()
        const nextList = resultList.map(item => item.sort())
        for (const item of nextList) {
            subMap.set(item.join("-"), item)
        }
        return [...subMap.values()]
    }


    return getResult(candidates, target)
};

console.log(combinationSum([2, 3, 6, 7], 7))
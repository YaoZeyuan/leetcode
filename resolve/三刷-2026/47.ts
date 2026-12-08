function permuteUnique(nums: number[]): number[][] {
    // 同46全排列，只是加了过滤
    const cacheSet: Set<string> = new Set()
    function getKey(input: number[]) {
        return input.join("-")
    }
    /**
     * 广度优先吧
     */
    function generateList(nums: number[], baseValueList: number[]): number[][] {
        if (nums.length <= 1) {
            return [[...baseValueList, ...nums]]
        }
        let resultList: number[][] = []
        for (let numIndex = 0; numIndex < nums.length; numIndex++) {
            const remainNums = nums.filter((item, index) => {
                return index !== numIndex
            })
            const selectNum = nums[numIndex]
            const nextList = generateList(remainNums, [...baseValueList])
            for (const item of nextList) {
                const val = [...baseValueList, selectNum, ...item]
                // const key = getKey(val)
                // if (cacheSet.has(key)) {
                //     continue
                // } else {
                //     cacheSet.add(key)
                // }
                resultList.push(val)
            }
        }
        return resultList
    }
    const rawResultList = generateList(nums, [])
    const resultList = []
    for (const item of rawResultList) {
        const key = getKey(item)
        if (cacheSet.has(key)) {
            continue
        } else {
            cacheSet.add(key)
        }
        resultList.push(item)
    }

    return resultList
};

console.log(permuteUnique([1, 2, 1]))

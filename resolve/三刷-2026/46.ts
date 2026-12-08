function permute(nums: number[]): number[][] {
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
                resultList.push([...baseValueList, selectNum, ...item])
            }
        }
        return resultList
    }

    return generateList(nums, [])
};

console.log(permute([1, 2, 3]))

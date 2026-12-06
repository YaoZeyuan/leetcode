function removeDuplicates(nums: number[]): number {
    const valSet = new Set(nums)
    const valList = [...valSet.values()]
    for (let index = 0; index < valSet.size; index++) {
        nums[index] = valList[index]
    }
    return valSet.size

};
function canJump(nums: number[]): boolean {
    /**
     * 关键点，跨越路径上的每一个点，都可以更新向前的距离 
     **/
    // 当前能走到的最远位置
    let maxNextIndex = 0
    // 当前检查的位置
    let currentCheckIndex = 0

    // 当当前检查的位置和能走到的最远位置一致时，检查终止

    // 执行逻辑
    // 1.  获取当前检查位置的值val，currentCheckIndex + val是maxNextIndex
    // 2.  若val等于0，且maxNextIndex等于currentIndex，检查终止，检查maxNextIndex是否为nums.length - 1
    // 3.  若currentIndex < nums.length - 1, 且 maxNextIndex > currentIndex，则currentIndex+1， 继续执行逻辑1
    // 4.  若maxNextIndex >= nums.length - 1, 返回true

    // 特殊处理，若只有一个元素，则总能抵达最后
    if (nums.length <= 1) {
        return true
    }

    let currentValue = nums[currentCheckIndex]
    maxNextIndex = Math.max(maxNextIndex, currentCheckIndex + currentValue)
    let isFinish = maxNextIndex <= currentCheckIndex || currentCheckIndex === nums.length - 1 || maxNextIndex >= nums.length - 1
    while (isFinish === false) {
        // 继续向前检查
        currentCheckIndex += 1
        currentValue = nums[currentCheckIndex]
        maxNextIndex = Math.max(maxNextIndex, currentCheckIndex + currentValue)
        isFinish = maxNextIndex === currentCheckIndex || currentCheckIndex === nums.length - 1 || maxNextIndex >= nums.length - 1
    }
    let canJump = maxNextIndex >= nums.length - 1
    return canJump
};

console.log(canJump([2, 3, 1, 1, 4]))
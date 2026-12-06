function removeDuplicates(nums: number[]): number {
    // 用指针进行更新
    // 检查下一个值，是不是和当前值相等
    // 不等则进入下一个值
    // - currentValueCount = 0
    // - checkIndex+1
    // - currentIndex+1
    // 相等则检查currentValueCount的值，如果小于2，则
    // 将currentIndex所在值设为该值
    // - currentValueCount+1
    // - currentIndex+1
    // - checkIndex+1
    // 若大于等于2，则
    // - checkIndex+1
    // 直到最终

    // 处理特殊情况
    if (nums.length === 0) {
        return 0
    }
    if (nums.length === 1) {
        return 1
    }

    // 开始正常处理
    let currentIndex = 0
    let checkIndex = 1
    let currentValue = nums[0]
    let currentValueCount = 1
    let differentValueCount = 1

    // 先初始化项目
    while (checkIndex < nums.length) {
        let checkVal = nums[checkIndex]
        if (checkVal === currentValue) {
            // 值相等，看是否要更新数组
            if (currentValueCount >= 2) {
                // 只增加checkIndex项
                // pass
            } else {
                // 不到两个重复项，可以加一
                // 先增加index，再更新
                currentIndex += 1
                nums[currentIndex] = checkVal
                currentValueCount = 2
                differentValueCount += 1
            }

        } else {
            // 值不相等，正常记录值，并重置
            currentValue = checkVal
            // 先增加index，再更新
            currentIndex += 1
            nums[currentIndex] = checkVal
            currentValueCount = 1
            differentValueCount += 1

        }
        checkIndex += 1
    }

    // console.log(nums.slice(0, differentValueCount + 1))
    return differentValueCount
};

console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 3]))
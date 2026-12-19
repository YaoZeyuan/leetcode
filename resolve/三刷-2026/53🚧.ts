function maxSubArray(nums: number[]): number {
    // 设定 cur[i]为以第i位数字结尾的数组最大值。
    // 则只有两种可能
    // 1.  cur[i] 之前的数字为负数，则num[i]本身就是最大值
    // 2.  cur[i] 之前的数字为正数，则cur[i-1] + num[i]的和为cur[i]的最大值
    // 通过max记录这个过程中出现的最大值，最后返回

    // 数据处理
    if (nums.length === 1) {
        return nums[0]
    }

    // 截止第i位，其最大的值
    const stopAtI: number[] = []
    let maxValue = 0
    for (let i = 0; i < nums.length; i++) {
        if (i === 0) {
            stopAtI[i] = nums[i]
            maxValue = nums[i]
            continue
        }
        // 后续每个数，都可以进行检查
        stopAtI[i] = Math.max(nums[i], stopAtI[i - 1] + nums[i])
        maxValue = Math.max(maxValue, stopAtI[i])
    }
    return maxValue
};
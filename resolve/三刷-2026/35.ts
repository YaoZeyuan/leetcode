function searchInsert(nums: number[], target: number): number {
    const index = nums.indexOf(target)
    if (index >= 0) {
        return index
    }
    // 否则，找到最接近的位置
    if (target < nums[0]) {
        return 0
    }
    if (nums[nums.length - 1] < target) {
        return nums.length
    }

    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] < target && target < nums[i + 1]) {
            return i+1
        }
    }
    return 0
};
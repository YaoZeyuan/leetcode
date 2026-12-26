/**
 Do not return anything, modify nums in-place instead.
 */
function sortColors(nums: number[]): void {
    /**
     * 看起来就是一道平平无奇的原地排序题
     */
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] > nums[j]) {
                let buf = nums[j]
                nums[j] = nums[i]
                nums[i] = buf
            }
        }
    }
    return
};
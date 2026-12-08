function removeElement(nums: number[], val: number): number {
    /**
     * 双指针解决，发现不同的数往前加一即可
     */
    let currentIndex = 0;
    for (let index = 0; index < nums.length; index++) {
        if (nums[index] === val) {
            continue
        }
        nums[currentIndex] = nums[index]
        currentIndex += 1
    }
    return currentIndex
};
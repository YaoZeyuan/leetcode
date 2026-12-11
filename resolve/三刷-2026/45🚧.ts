function jump(nums: number[]): number {
    /**
    * 看是否抵达了边界，抵达边界或者maxPos增加，就更新步数
    */

    let maxPos = 0;
    let end = 0;
    let step = 0;
    for (let currentIndex = 0; currentIndex < nums.length - 1; currentIndex += 1) {
        if (maxPos >= currentIndex) {
            // 边界之内，慢慢向前走, 更新maxPos值
            // 但不需要更新end值----因为end一定是上一轮发现的最大maxPos
            maxPos = Math.max(maxPos, currentIndex + nums[currentIndex])
            if (currentIndex === end) {
                // 抵达边界
                // 边界发生更新
                end = maxPos
                // 步数+1
                step++
            }
            // 否则，都在边界之内，逐个检查，不需要增加步数
        }

    }

    return step
};

console.log(jump([2, 3, 0, 1, 4]))
// console.log(jump([2, 0, 2, 0, 1]))
// console.log(jump([5, 9, 3, 2, 1, 0, 2, 3, 3, 1, 0, 0]))
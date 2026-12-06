/**
 Do not return anything, modify nums in-place instead.
 */
function nextPermutation(nums: number[]): void {
    /**
     * 计算下一个排列，目标是让序列尽可能小的加一，由于是让序列尽可能小的加一，所以要从右侧向左找
     * 
     * 从右向左，找到第一个"下降"的位置 x[i] < x[i+1]，这样替换x[i]之后，可以让序列提升
     * 从右向左，找到第一个比x[i]大的数字x[k], 交换x[i]和x[k], 这样是最小程度的提升
     * 替换后，要让序列最小，所以x[i]之后要修正成升序，确保变化最小
     */

    // 特殊场景处置
    if (nums.length === 1) {
        return
    }


    let iIndex = nums.length - 2
    let kIndex = nums.length - 1

    // 找到从右向左，第一个下降的位置
    while (iIndex > 0) {
        if (nums[iIndex] < nums[iIndex + 1]) {
            break
        } else {
            iIndex -= 1
        }
    }
    if (iIndex === 0) {
        if (nums[iIndex] >= nums[iIndex + 1]) {
            // 整个序列都严格满足降序，已经到了最高，这时候直接反转就可以了
            nums.reverse()
            return
        }
    }
    // 接下来找kIndex
    while (kIndex > iIndex) {
        if (nums[kIndex] > nums[iIndex]) {
            break
        } else {
            kIndex -= 1
        }
    }
    // 交换i、k
    let buf = nums[kIndex]
    nums[kIndex] = nums[iIndex]
    nums[iIndex] = buf
    // 将iIndex之后改为升序

    let bufNums = nums.slice(iIndex + 1)
    bufNums.sort((a, b) => {
        // 按从小到大排序
        return a - b
    })

    // 将数组值替换到原值里
    function mergeIntoNums(inputNums: number[]) {
        let bufIndex = 1
        while (bufIndex <= inputNums.length) {
            nums[nums.length - bufIndex] = inputNums[inputNums.length - bufIndex]
            bufIndex += 1
        }
        return
    }
    
    mergeIntoNums(bufNums)
    return
};

let input = [2, 2, 1]
nextPermutation(input)
console.log(input)
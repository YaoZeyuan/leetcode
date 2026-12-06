/**
 Do not return anything, modify nums in-place instead.
 */
function nextPermutation(nums: number[]): void {
    /**
     * 计算下一个排列，需要先按三步执行
     * 1.  检查一个序列是否符合从大到小的排序
     * 1.1 若符合，则当前无法再提升序列，继续向前检查。
     * 1.1.1 若前面没有，则整体重置
     * 1.2 若不符合，则一定是刚进入的数据不满足要求，将该位，和序列中最小的大于其的值进行替换  
     * 1.3 若发生置换，将置换位之后的序列，按从小到大的顺序重置
     * 
     * 完成以上逻辑后，再调整、符合题目时空复杂度要求
     */

    // 检查是否符合排序
    function isInOrder(startIndex: number, endIndex: number, orderType: "desc" | "asc" = "asc") {
        let checkIndex = startIndex
        let lastValue = nums[startIndex]
        while (checkIndex <= endIndex) {
            let checkValue = nums[checkIndex]
            // 每一项都要比前一项
            switch (orderType) {
                case "asc":
                    // 按从小到大顺序排列，则checkValue一定大于等于前一个值
                    if (checkValue < lastValue) {
                        return false
                    }
                    break;
                case "desc":
                    // 按从大到小顺序排列，则checkValue一定小于等于前一个值
                    if (checkValue > lastValue) {
                        return false
                    }
                    break;
                default:
                    return false
            }
            lastValue = checkValue
            checkIndex += 1
        }
        return true
    }

    // 重新排序, 返回重新排序后的值
    function reRank(startIndex: number, endIndex: number) {
        // 将startIndex到endIndex的数字，按从大到小顺序进行重排
        const bufferNums = nums.slice(startIndex, endIndex + 1)
        bufferNums.sort((a, b) => {
            // 从大到小
            return b - a
        })
        // 找到比nextNum大一位的数字
        const nextFirstNumIndex = bufferNums.indexOf(nums[startIndex]) - 1
        if (nextFirstNumIndex === -1) {
            // 没有比nums[startIndex]更大的数字，直接返回
            return bufferNums
        }

        // 下一个首位数字
        const nextFirstNum = bufferNums[nextFirstNumIndex]
        const nextNums = []

        // 🕛 @todo 现在已经不会写快速排序了啊
        const nextNum = [nextFirstNum]
        for (let index = startIndex; index <= endIndex; index++) {
            if (index === nextFirstNumIndex) {
                continue
            }
            nextNums.unshift(bufferNums[index])
        }
        nextNum.push(...nextNums)
        return nextNum
    }

    // 将数组值替换到原值里
    function mergeIntoNums(inputNums: number[]) {
        let bufIndex = 1
        while (bufIndex <= inputNums.length) {
            nums[nums.length - bufIndex] = inputNums[inputNums.length - bufIndex]
            bufIndex += 1
        }
        return
    }

    // 开始实际执行
    // 长度为1，不需要考虑
    if (nums.length === 1) {
        return
    }
    // 实际执行
    let startIndex = nums.length - 2
    const endIndex = nums.length - 1
    while (startIndex > 0) {
        let checkResult = isInOrder(startIndex, endIndex, "asc")
        if (checkResult) {
            // 检查通过
            startIndex -= 1
        } else {
            // 检查不通过，可以替换
            const nextNums = reRank(startIndex, endIndex)
            mergeIntoNums(nextNums)
            return
        }
    }
    // 到这一步，说明除了首位，其他都已经满足排序
    let checkResult = isInOrder(startIndex, endIndex, "asc")
    if (checkResult) {
        // 还是检查通过，重排所有数组
        nums.reverse()
        return
    } else {
        // 检查不通过，可以替换
        const nextNums = reRank(startIndex, endIndex)
        mergeIntoNums(nextNums)
        return
    }
};

let input = [3, 1, 4, 2]
nextPermutation(input)
console.log(input)
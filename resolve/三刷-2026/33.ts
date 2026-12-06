function search(nums: number[], target: number): number {
    // 1.  实现二分检索, 支持传递升序/降序标记
    // 2.  通过二分检索，找到反转位置
    // 3.  将数组拆分为升序/降序两部分，分别进行二分检索，找到对应值
    // 
    // 注意：本身一直都是递增的

    /**
     * 二分检索
     */
    function midSearch(startIndex: number, endIndex: number, orderType: "asc" | "desc" = "asc") {
        if (endIndex - startIndex <= 3) {
            // 剩下3个, 直接检查
            let checkIndex = startIndex
            while (checkIndex <= endIndex) {
                const checkVal = nums[checkIndex]
                if (checkVal === target) {
                    return checkIndex
                }
                checkIndex++
            }
            return -1
        }

        const middleIndex = Math.floor((startIndex + endIndex) / 2)
        const checkVal = nums[middleIndex]
        if (checkVal === target) {
            return middleIndex
        }
        if (checkVal < target) {
            if (orderType === 'asc') {
                // 从小到大排列，而中间值低于目标，需要看右侧
                return midSearch(middleIndex + 1, endIndex, orderType)
            } else {
                // 反之，看左侧
                return midSearch(startIndex, middleIndex - 1, orderType)
            }
        } else {
            if (orderType === 'asc') {
                // 从小到大排列，而中间值大于目标，需要看左侧
                return midSearch(startIndex, middleIndex - 1, orderType)
            } else {
                // 反之，看左侧
                return midSearch(middleIndex + 1, endIndex, orderType)
            }
        }
    }

    /**
     * 找到反转位置, 反转后会体现为不再是升序排列
     */
    function findReversePlace(startIndex: number, endIndex: number) {
        let startVal = nums[startIndex]
        let lastVal = startVal
        if (endIndex - startIndex < 5) {
            // 5个以内，直接遍历定位到反转位置，定位不到那么最后一位就是反转位置
            let checkIndex = startIndex
            while (checkIndex <= endIndex) {
                let checkVal = nums[checkIndex]
                if (lastVal <= checkVal) {
                    lastVal = checkVal
                    checkIndex++
                    continue
                } else {
                    return checkIndex
                }
            }
            return endIndex
        }
        const middleIndex = Math.floor((startIndex + endIndex) / 2)
        const middleVal = nums[middleIndex]

        if (nums[startIndex] < middleVal) {
            // 左侧是均匀的，检查右侧
            return findReversePlace(middleIndex, endIndex)
        } else {
            // 右侧是均匀的，检查左侧
            return findReversePlace(startIndex, middleIndex)
        }
    }


    const startLegalIndex = findReversePlace(0, nums.length - 1)
    let leftFindIndex = midSearch(0, startLegalIndex - 1, 'asc')
    let rightFindIndex = midSearch(startLegalIndex, nums.length - 1, 'asc')

    return Math.max(leftFindIndex, rightFindIndex)
};

console.log(search([4, 5, 6, 7, 0, 1, 2], 7))
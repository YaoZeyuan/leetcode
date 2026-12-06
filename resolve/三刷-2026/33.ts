function search(nums: number[], target: number): number {
    // 1.  实现二分检索, 支持传递升序/降序标记
    // 2.  通过二分检索，找到反转位置
    // 3.  将数组拆分为升序/降序两部分，分别进行二分检索，找到对应值

    /**
     * 二分检索
     */
    function midSearch(startIndex: number, endIndex: number, orderType: "asc" | "desc" = "desc") {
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


};
function subsets(nums: number[]): number[][] {
    /**
     * 似乎也能通过递归解决
     * 
     * 每一个元素，有可能存在，也可能不存在，所以针对两种情况进行递归处理就可以
     */
    if (nums.length === 0) {
        return [[]]
    }
    let resultList: number[][] = []
    let item = nums.pop()!
    const subResultList = subsets(nums)
    for (let subRes of subResultList) {
        resultList.push(
            [...subRes],
            [item, ...subRes]
        )
    }
    return resultList
};

// console.log(subsets([1, 2, 3]))
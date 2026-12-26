function combine(n: number, k: number): number[][] {
    /**
     * 看起来是多叉树
     * 
     * k对应的是自由度
     * 
     */
    let chooseList: number[] = []
    for (let i = 1; i <= n; i++) {
        chooseList.push(i)
    }
    // 处理特殊情况
    if (k === n) {
        return [chooseList]
    }
    if (k === 0) {
        return []
    }

    /**
     * 递归生成
     * @param optionList  严格按降序排列的数组，可以保证不会生成重复元素
     * @param numCount 
     */
    function generateList(optionList: number[], numCount: number) {
        let resultList: number[][] = []
        if (numCount === 0 || numCount > generateList.length) {
            return []
        }
        // 1 和 长度相等都是没有自由度了
        if (numCount === optionList.length) {
            return [[...optionList]]
        }
        if (numCount === 1) {
            for (let i = 0; i < optionList.length; i++) {
                resultList.push([optionList[i]])
            }
            return resultList
        }
        // 否则, 选择一个，然后将剩余值递归输出
        for (let i = 0; i < (optionList.length - numCount); i++) {
            const baseOption = optionList[i]
            let subList = generateList(optionList.splice(i + 1), k - 1)
            for (let subItem of subList) {
                resultList.push([baseOption, ...subItem])
            }
        }
        return resultList
    }

    let resultList: number[][] = generateList(chooseList, k)
    return resultList
};

console.log(combine(4, 2))
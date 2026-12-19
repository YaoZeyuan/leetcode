function merge(intervals: number[][]): number[][] {
    // 1. 对区间按首位进行排序
    // 2. 从第一个区间开始，检查后续区间起止点是否有在区间内的。若无，加入结果数组。若有，将两个区间合并为一个后重新检查

    let resultList: number[][] = []
    // 首先按首位进行排序
    intervals.sort((a, b) => {
        return a[0] - b[0]
    })
    // 其次，开始逐个检查、合并区间
    let currentCheckIndex = 0
    while (currentCheckIndex < intervals.length) {
        let currentRangeX = intervals[currentCheckIndex][0]
        let currentRangeY = intervals[currentCheckIndex][1]

        if (intervals[currentCheckIndex + 1] === undefined) {
            // 检查完毕
            currentCheckIndex = currentCheckIndex + 1
            continue
        }
        // 否则，正常检查合并
        let nextRangeX = intervals[currentCheckIndex + 1][0]
        let nextRangeY = intervals[currentCheckIndex + 1][1]

        let leftCheck = currentRangeX <= nextRangeX && nextRangeX <= currentRangeY
        let rightCheck = nextRangeX <= currentRangeY && currentRangeY <= nextRangeY
        if (leftCheck || rightCheck) {
            // 可以融合
            intervals[currentCheckIndex][0] = Math.min(intervals[currentCheckIndex][0], intervals[currentCheckIndex + 1][0])
            intervals[currentCheckIndex][1] = Math.max(intervals[currentCheckIndex][1], intervals[currentCheckIndex + 1][1])

            // 移除被合并的数组
            intervals.splice(currentCheckIndex + 1, 1)
        } else {
            // 不能融合，正常前进
            currentCheckIndex = currentCheckIndex + 1
        }
    }
    return intervals
};

console.log(merge([[1, 3], [2, 6], [8, 10], [1, 18]]))
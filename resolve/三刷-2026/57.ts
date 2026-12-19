function insert(intervals: number[][], newInterval: number[]): number[][] {
    // 执行逻辑：
    // 1.  插入newInterval
    // 2.  重新排序、合并

    let resultList = [...intervals]
    resultList.push(newInterval)
    // 排序
    resultList.sort((a, b) => {
        return a[0] - b[0]
    })

    let currentCheckIndex = 0
    while (currentCheckIndex < resultList.length) {
        let currentCheckX = resultList[currentCheckIndex][0]
        let currentCheckY = resultList[currentCheckIndex][1]
        if (resultList[currentCheckIndex + 1] === undefined) {
            // 任务完成
            return resultList
        }
        let nextRangeX = resultList[currentCheckIndex + 1][0]
        let nextRangeY = resultList[currentCheckIndex + 1][1]

        let leftCheck = currentCheckX <= nextRangeX && nextRangeX <= currentCheckY
        let rightCheck = nextRangeX <= currentCheckY && currentCheckY <= nextRangeY
        if (leftCheck || rightCheck) {
            // 融合
            resultList[currentCheckIndex][0] = Math.min(nextRangeX, currentCheckX)
            resultList[currentCheckIndex][1] = Math.max(nextRangeY, currentCheckY)

            resultList.splice(currentCheckIndex + 1, 1)
        } else {
            currentCheckIndex += 1
        }
    }
    return resultList
}

console.log(insert([[1, 3], [2, 6], [8, 10], [13, 18]], [5, 9]))
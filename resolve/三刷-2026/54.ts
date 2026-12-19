function spiralOrder(matrix: number[][]): number[] {
    /**
     * 结论: 模拟4个方向变化, 硬解
     */
    const Y = matrix.length
    const X = matrix[0].length

    // 从0,0出发，抵达边界后就改一下
    let minX = 0
    let minY = 0
    let maxY = Y - 1
    let maxX = X - 1

    let x = 0
    let y = 0

    let jumpCount = 0

    let resultList: number[] = [matrix[0][0]]
    while (resultList.length < X * Y) {
        // 首先先从增加x开始
        switch (jumpCount) {
            case 0:
                // x从左到右递增
                x += 1
                if (x > maxX) {
                    // 抵达边界，转向
                    jumpCount = (jumpCount + 1) % 4
                    // 更新边界
                    minY = minY + 1
                    // 重置被超额调整的x
                    x = maxX
                    continue
                }
                break
            case 1:
                // y从上到下递增
                y += 1
                if (y > maxY) {
                    // 抵达边界，转向
                    jumpCount = (jumpCount + 1) % 4
                    // 更新边界
                    maxX = maxX - 1
                    // 重置被超额调整的x
                    y = maxY
                    continue
                }
                break
            case 2:
                // x从右到左, 递减
                x -= 1
                if (x < minX) {
                    // 抵达边界，转向
                    jumpCount = (jumpCount + 1) % 4
                    // 更新边界
                    maxY = maxY - 1
                    // 重置被超额调整的x
                    x = minX
                    continue
                }
                break
            case 3:
                // y从下到上, 递减
                y -= 1
                if (y < minY) {
                    // 抵达边界，转向
                    jumpCount = (jumpCount + 1) % 4
                    // 更新边界
                    minX = minX + 1
                    // 重置被超额调整的y
                    y = minY
                    continue
                }
                break
        }
        const targetNum = matrix[y][x]
        resultList.push(targetNum)
    }
    return resultList
};

const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
console.log(spiralOrder(matrix))
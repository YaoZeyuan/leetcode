function uniquePathsWithObstacles(obstacleGrid: number[][]): number {
    // 数组填充题-进阶版
    // 相较旧版，增加石头位为0的限制

    // 初始格点为1
    // 每个格点为其上、左两侧格点之和
    // 从左到右，从上到下填充
    const maxY = obstacleGrid.length
    const maxX = obstacleGrid[0].length

    // 按x、y检查
    function isSafe(x: number, y: number) {
        return getByXy(obstacleGrid, x, y) === 0
    }
    // 按x、y取数
    function getByXy(list: number[][], x: number, y: number) {
        return list[y][x]
    }
    function setByXy(value: number, list: number[][], x: number, y: number) {
        return list[y][x] = value
    }



    const martix: number[][] = []
    // 初始化数组
    for (let y = 0; y < maxY; y++) {
        martix[y] = []
        for (let x = 0; x < maxX; x++) {
            martix[y].push(0)
        }
    }
    // 为x=0 和 y = 0这行进行检查
    let yHasBlocked = false
    for (let y = 0; y < maxY; y++) {
        if (yHasBlocked) {
            continue
        } else {
            if (isSafe(0, y)) {
                setByXy(1, martix, 0, y)
            } else {
                yHasBlocked = true
            }
        }
    }
    let xHasBlocked = false
    for (let x = 0; x < maxX; x++) {
        if (xHasBlocked) {
            continue
        } else {
            if (isSafe(x, 0)) {
                setByXy(1, martix, x, 0)
            } else {
                xHasBlocked = true
            }
        }
    }

    // 逐行进行
    for (let y = 1; y < maxY; y++) {
        for (let x = 1; x < maxX; x++) {
            if (isSafe(x, y)) {
                setByXy(martix[y][x - 1] + martix[y - 1][x], martix, x, y)
            } else {
                setByXy(0, martix, x, y)
            }
        }
    }
    return getByXy(martix, maxX - 1, maxY - 1)
};

console.log(uniquePathsWithObstacles([[0, 0]]))
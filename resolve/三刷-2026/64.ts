function minPathSum(grid: number[][]): number {
    // 最小路径和
    // 计算新路径，新路径和为左边和上边较小的一个，加上本身的值
    const maxY = grid.length
    const maxX = grid[0].length

    // 按x、y取数
    function getByXy(list: number[][], x: number, y: number) {
        return list?.[y]?.[x] || 0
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
    // 为x=0 和 y = 0这两行进行检查
    for (let y = 0; y < maxY; y++) {
        const currentValue = getByXy(grid, 0, y)
        const lastValue = getByXy(martix, 0, y - 1)
        setByXy(lastValue + currentValue, martix, 0, y)
    }
    for (let x = 0; x < maxX; x++) {
        const currentValue = getByXy(grid, x, 0)
        const lastValue = getByXy(martix, x - 1, 0)
        setByXy(lastValue + currentValue, martix, x, 0)
    }

    // 逐行进行
    for (let y = 1; y < maxY; y++) {
        for (let x = 1; x < maxX; x++) {
            setByXy(Math.min(
                getByXy(martix, x - 1, y),
                getByXy(martix, x, y - 1)
            ) + getByXy(grid, x, y), martix, x, y)
        }
    }
    return getByXy(martix, maxX - 1, maxY - 1)
};

console.log(minPathSum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]))
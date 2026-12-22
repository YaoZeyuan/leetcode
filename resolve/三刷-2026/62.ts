function uniquePaths(m: number, n: number): number {
    // 数组填充题
    // 初始格点为1
    // 每个格点为其上、左两侧格点之和
    // 从左到右，从上到下填充
    const martix: number[][] = []
    // 初始化数组
    for (let y = 0; y < n; y++) {
        martix[y] = []
        for (let x = 0; x < m; x++) {
            if (x === 0) {
                martix[y].push(1)
                continue
            }
            if (y === 0) {
                martix[y].push(1)
                continue
            }
            martix[y].push(0)
        }
    }
    // 逐行进行
    for (let y = 1; y < n; y++) {
        for (let x = 1; x < m; x++) {
            martix[y][x] = martix[y][x - 1] + martix[y - 1][x]
        }
    }
    return martix[n - 1][m - 1]
};
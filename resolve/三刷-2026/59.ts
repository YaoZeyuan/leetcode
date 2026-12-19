function generateMatrix(n: number): number[][] {
    /**
     * 根据54题经验, 硬解
     */
    if (n === 1) {
        return [[1]]
    }
    // 首先生成数组
    let numList = []
    for (let i = 1; i <= n * n; i++) {
        numList.push(i)
    }
    // 其次,根据x,y值, 进行插入
    // 初始化矩阵
    const matrix: number[][] = []
    for (let i = 0; i < n; i++) {
        matrix.push([])
        for (let j = 0; j < n; j++) {
            matrix[i].push(0)
        }
    }
    // 初始化x,y值
    let x = 0;
    let y = 0;
    let minX = 0;
    let minY = 0;
    let maxX = n - 1;
    let maxY = n - 1;

    let jumpFlag = 0;
    let inputCounter = 1
    matrix[y][x] = numList[0]
    while (inputCounter < numList.length) {
        // 开始填充
        switch (jumpFlag) {
            case 0: {
                // 从左到右增加
                x = x + 1
                if ((x <= maxX)) {
                } else {
                    jumpFlag = (jumpFlag + 1) % 4
                    minY += 1
                    x = maxX
                    continue
                }
            }
                break;
            case 1: {
                // 从上到下增加
                y = y + 1
                if ((y <= maxY)) {
                } else {
                    jumpFlag = (jumpFlag + 1) % 4
                    maxX -= 1
                    y = maxY
                    continue
                }
            }
                break;
            case 2: {
                // 从右到左递减
                x = x - 1
                if ((x >= minX)) {
                } else {
                    jumpFlag = (jumpFlag + 1) % 4
                    maxY -= 1
                    x = minX
                    continue
                }
            }
                break;
            case 3: {
                // 从下到上递减
                y = y - 1
                if ((y >= minY)) {
                } else {
                    jumpFlag = (jumpFlag + 1) % 4
                    minX += 1
                    y = minY
                    continue
                }
            }
                break;
        }
        matrix[y][x] = numList[inputCounter]
        inputCounter++
    }
    return matrix
};

console.log(generateMatrix(3))
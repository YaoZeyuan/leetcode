function searchMatrix(matrix: number[][], target: number): boolean {
    // 本质上是二分搜索

    // 封装一个函数，支持线性读取矩阵
    const maxX = matrix[0].length
    const maxY = matrix.length

    function getPos(pos: number) {
        let x = pos % maxX
        let y = (pos - x) / maxX
        return matrix[y][x]
    }


    // 手写一个
    // 假设从小到大递增
    function midSearch(target: number, x: number, y: number) {
        // 长度小于5，那么直接比较
        if (y - x < 5) {
            for (let i = x; i < y; i++) {
                if (target === getPos(i)) {
                    return true
                }
            }
            return false
        }
        // 否则，递归检测
        const middlePos = Math.floor((x + y) / 2)
        const middleVal = getPos(middlePos)
        if (target === middleVal) {
            return true
        }
        if (target > middleVal) {
            return midSearch(target, middlePos + 1, y)
        } else {
            return midSearch(target, x, middlePos)
        }
    }

    let check = midSearch(target, 0, maxX * maxY)

    return check
};

console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 1))
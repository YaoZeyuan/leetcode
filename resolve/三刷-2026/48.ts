/**
 Do not return anything, modify matrix in-place instead.
 */
function rotate(matrix: number[][]): void {
    /**
     * 关键点: 第i行j列的元素，旋转后会位于第j行&倒数第i列
     */
    // 复制一份
    const nextMartix: number[][] = []
    for (const item of matrix) {
        nextMartix.push([...item])
    }
    // 旋转数组
    for (let i = 0; i < matrix.length; i++) {
        let maxJ = matrix[i].length
        for (let j = 0; j < maxJ; j++) {
            nextMartix[j][matrix.length - i - 1] = matrix[i][j]
        }
    }
    // 再填充回去
    for (let i = 0; i < matrix.length; i++) {
        let maxJ = matrix[i].length
        for (let j = 0; j < maxJ; j++) {
            matrix[i][j] = nextMartix[i][j]  
        }
    }
    return
};
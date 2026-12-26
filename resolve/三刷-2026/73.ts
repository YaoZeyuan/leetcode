/**
 Do not return anything, modify matrix in-place instead.
 */
function setZeroes(matrix: number[][]): void {
    /**
     * 看起来很简单
     * 
     * 先检查哪些行、列需要置零
     * 然后针对这些行、列进行置零
     */
    if (matrix.length === 0) {
        return
    }

    const maxY = matrix.length
    const maxX = matrix[0].length
    function getXY(x: number, y: number) {
        return matrix[y][x]
    }
    function setXY(val: number, x: number, y: number) {
        return matrix[y][x] = val
    }

    function set0ByX(x: number) {
        for (let i = 0; i < maxY; i++) {
            setXY(0, x, i)
        }
    }
    function set0ByY(y: number) {
        for (let i = 0; i < maxX; i++) {
            setXY(0, i, y)
        }
    }

    let hasZeroX: Set<number> = new Set()
    let hasZeroY: Set<number> = new Set()
    for (let x = 0; x < maxX; x++) {
        for (let y = 0; y < maxY; y++) {
            if (getXY(x, y) === 0) {
                hasZeroX.add(x)
                hasZeroY.add(y)
            }
        }
    }
    for (let targetX of hasZeroX) {
        set0ByX(targetX)
    }
    for (let targetY of hasZeroY) {
        set0ByY(targetY)
    }
};
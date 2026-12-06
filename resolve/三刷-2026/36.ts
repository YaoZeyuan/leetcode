function isValidSudoku(board: string[][]): boolean {
    function getRow(index: number) {
        const list = board[index]
        return list.filter(item => item !== '.')
    }
    function getCol(index: number) {
        const list = []
        for (let i = 0; i < 9; i++) {
            list.push(board[i][index])
        }
        return list.filter(item => item !== '.')
    }
    function getBlock(index: number) {
        // 每个块的中心点位置
        const baseIndex = [
            {
                x: 1,
                y: 1,
            },
            {
                x: 4,
                y: 1,
            },
            {
                x: 7,
                y: 1,
            },
            {
                x: 1,
                y: 4,
            },
            {
                x: 4,
                y: 4,
            },
            {
                x: 7,
                y: 4,
            },
            {
                x: 1,
                y: 7,
            },
            {
                x: 4,
                y: 7,
            },
            {
                x: 7,
                y: 7,
            },
        ]

        const list = []
        const baseIndexConfig = baseIndex[index]
        for (const xPrefix of [-1, 0, 1]) {
            for (const yPrefix of [-1, 0, 1]) {
                list.push(board[baseIndexConfig.x + xPrefix][baseIndexConfig.y + yPrefix])
            }
        }
        return list.filter(item => item !== '.')
    }
    function isLegal(nums: string[]) {
        return nums.length === new Set(nums).size
    }

    let isAllLegal = true
    for (let index = 0; index < 9; index++) {
        let isRowLegal = isLegal(getRow(index))
        let isColLegal = isLegal(getCol(index))
        let isBlockLegal = isLegal(getBlock(index))
        isAllLegal = isAllLegal && isRowLegal && isColLegal && isBlockLegal
        if (isAllLegal === false) {
            return false
        }
    }
    return true
};
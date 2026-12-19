function plusOne(digits: number[]): number[] {
    function addOne(pos: number, buf: number) {
        // 进位进到终点
        let nextDigit = digits[pos] + buf
        if (nextDigit >= 10) {
            let nextBuf = Math.floor(nextDigit / 10)
            digits[pos] = nextDigit % 10
            if (pos === 0 && nextBuf > 0) {
                digits.unshift(nextBuf)
                nextBuf = 0
            }
            return {
                nextBuf
            }
        } else {
            digits[pos] = nextDigit

            return {
                nextBuf: 0,
            }
        }

    }
    let buf = 1
    for (let i = digits.length - 1; i >= 0; i--) {
        const result = addOne(i, buf)
        buf = result.nextBuf
    }
    return digits
};

console.log(plusOne([9, 9, 9]))
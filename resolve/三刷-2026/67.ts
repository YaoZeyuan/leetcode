function addBinary(a: string, b: string): string {
    // 解题思路
    // 1. split成数组，反转
    // 2. 从第0位向前加，取a、b、进位值，若没有数视为0，直到所有数组都使用完毕
    // 3. 反转回来
    // 4. 合并成字符串返回

    const aList = a.split("").map(item => parseInt(item))
    const bList = b.split("").map(item => parseInt(item))
    aList.reverse()
    bList.reverse()

    const maxLength = Math.max(a.length, b.length)
    let appendValue = 0
    let resultList = []
    for (let i = 0; i < maxLength; i++) {
        let posA = aList?.[i] ?? 0
        let posB = bList?.[i] ?? 0
        let result = posA + posB + appendValue
        switch (result) {
            case 0:
                resultList.push(0)
                appendValue = 0
                break
            case 1:
                resultList.push(1)
                appendValue = 0
                break
            case 2:
                resultList.push(0)
                appendValue = 1
                break
            case 3:
                resultList.push(1)
                appendValue = 1
                break
        }
    }
    if (appendValue === 1) {
        resultList.push(1)
    }
    resultList.reverse()
    const final = resultList.map(item => `${item}`).join("")
    return final
};

console.log(addBinary("111", "101"))
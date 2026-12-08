function multiply(num1: string, num2: string): string {
    // 1.  检查是否有0值，有则直接返回
    // 2.  将num2拆成字符，使用字符串加法解题
    // 3.  题目很无聊
    if (num1 === '0' || num2 === '0') {
        return '0'
    }
    const bufferList: number[] = []
    let sumValueList: string[] = []
    for (let num2Index = num2.length - 1; num2Index >= 0; num2Index--) {
        // 倒着记录
        const num2CharAtValue = num2[num2Index].charCodeAt(0) - '0'.charCodeAt(0)
        // 看需要补多少0
        const paddingNum2Zero = num2.length - 1 - num2Index

        let num2SumValue = '0'
        for (let num1Index = num1.length - 1; num1Index >= 0; num1Index--) {
            const num1IndexValue = num1[num1Index]
            const paddingNum1Zero = num1.length - 1 - num1Index
            const num1CharAtValue = num1IndexValue.charCodeAt(0) - '0'.charCodeAt(0)
            let baseVal = `${num2CharAtValue * num1CharAtValue}`
            let appendZero = paddingNum2Zero + paddingNum1Zero
            while (appendZero > 0) {
                baseVal = `${baseVal}0`
                appendZero -= 1
            }
            num2SumValue = stringAdd(`${baseVal}`, num2SumValue)
        }
        sumValueList.push(num2SumValue)
    }
    let sumValue = ''
    for (const val of sumValueList) {
        sumValue = stringAdd(`${val}`, sumValue)
    }
    return `${sumValue}`
};

function stringAdd(str1: string, str2: string) {
    const str1ValueList = str1.split("").reverse()
    const str2ValueList = str2.split("").reverse()

    const rawResultList: string[] = []
    let appendValue = 0
    for (let index = 0; index < Math.max(str1ValueList.length, str2ValueList.length); index++) {
        let strChar1 = (str1ValueList[index] ?? '0').charCodeAt(0) - '0'.charCodeAt(0)
        let strChar2 = (str2ValueList[index] ?? '0').charCodeAt(0) - '0'.charCodeAt(0)

        let val = strChar1 + strChar2 + appendValue
        rawResultList.push(`${val % 10}`)
        appendValue = Math.floor(val / 10)
    }
    if (appendValue > 0) {
        rawResultList.push(`${appendValue}`)
    }
    rawResultList.reverse()
    return rawResultList.join("")
}


console.log(multiply("11", "11"))
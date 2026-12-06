function rle(input: string): string {
    const inputList = input.split("")
    let lastVal = ''
    let valCount = 0
    let valueList: string[] = []
    for (const char of inputList) {
        if (char === lastVal) {
            valCount += 1
        } else {
            if (lastVal !== '') {
                valueList.push(`${valCount}${lastVal}`)
            }
            lastVal = char
            valCount = 1
        }
    }
    valueList.push(`${valCount}${lastVal}`)
    return valueList.join("")
}

function countAndSay(n: number): string {
    if (n === 1) {
        return "1"
    }


    return rle(countAndSay(n - 1))
};

console.log(countAndSay(30))
function isValid(s: string): boolean {
    /**
     * 用栈模式解决问题，若过早弹出，则不满足要求
     */
    const left2right: Record<string, string> = {
        "[": "]",
        "(": ")",
        "{": "}",
    }
    const right2left: Record<string, string> = {
        "]": "[",
        ")": "(",
        "}": "{",
    }
    let checkList = []
    for (const char of s) {
        if (left2right[char]) {
            checkList.push(char)
        } else {
            if (checkList.length === 0) {
                // 没有可弹出值，false
                return false
            }
            // 检查是否有匹配项
            const popChar = checkList.pop()!
            // 弹出值和左侧不匹配，false
            if (left2right[popChar] !== char) {
                return false
            }
        }
    }
    const hasRemain = checkList.length > 0
    return hasRemain === false
};

console.log(isValid("([])"))
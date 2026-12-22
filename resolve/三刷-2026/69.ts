function mySqrt(x: number): number {
    // 思路：快速找到上下界，然后在这个范围内，寻找最大的平方和小于x的数
    let leftValue = 0
    let rightValue = x
    // 兼容特殊场景
    if (x === 1) {
        return 1
    }
    while (rightValue > leftValue && (rightValue - leftValue > 1)) {
        let middleValue = Math.floor((leftValue + rightValue) / 2)
        if (middleValue * middleValue === x) {
            return middleValue
        }
        if (middleValue * middleValue > x) {
            // 偏大，右边往回缩
            rightValue = middleValue
        } else {
            // 偏小，左边向前进
            leftValue = middleValue
        }
    }
    return leftValue
};

console.log(mySqrt(1))
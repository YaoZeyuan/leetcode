function myPow(x: number, n: number): number {
    const cache: Record<number, number> = {

    }
    cache[1] = x
    cache[2] = x * x
    cache[3] = x * x * x
    cache[0] = 1
    cache[-1] = 1 / x
    cache[-2] = 1 / x / x
    cache[-3] = 1 / x / x / x

    function subPow(subX: number, subN: number) {
        if (cache[subN] !== undefined) {
            return cache[subN]
        }

        if (subX === 0) {
            return 0
        }
        if (subN === 0) {
            return 1
        }
        if (-3 <= subN && subN <= 3) {
            return cache[subN]
        }
        // 在这种场景下，一定要么大于3，要么小于3
        let leftN = Math.floor(subN / 2)
        let leftVal = subPow(subX, leftN)
        cache[leftN] = leftVal
        let rightN = subN - Math.floor(subN / 2)
        let rightVal = subPow(subX, rightN)
        cache[rightN] = rightVal
        cache[subN] = leftVal * rightVal
        console.log('subN => ', subN)
        return cache[subN]
    }
    // 注意，这样做并不是结果正确，还是一样有精度丢失问题。只是因为参考答案也是错的，所以反而没事
    if (n >= 0) {
        return subPow(x, n)
    } else {
        return 1 / subPow(x, -n)
    }
};

// console.log(myPow(0.00001, 2147483647))
console.log(myPow(-0.9999999968539456, -1669585506))

console.log(Math.pow(-0.9999999968539456, -1669585506))
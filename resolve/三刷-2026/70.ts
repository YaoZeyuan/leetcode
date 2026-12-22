function climbStairs(n: number): number {
    /**
     * 递归求解
     */

    const cache: Record<number, number> = {
        0: 1,
        1: 1,
        2: 2,
        3: 3,
        4: 5
    }
    function getResult(x: number): number {
        if (cache[x]) {
            return cache[x]
        }
        const result = getResult(x - 1) + getResult(x - 2)
        cache[x] = result
        return result
    }

    return getResult(n)
};
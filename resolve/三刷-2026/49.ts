function groupAnagrams(strs: string[]): string[][] {
    /**
     * 本质上是计算字母频率
     **/
    function getKey(str: string) {
        let list = str.split("")
        list.sort()
        return list.join("")
    }

    const map: Record<string, string[]> = {}
    for (const str of strs) {
        const key = getKey(str)
        if (map[key]) {
            map[key].push(str)
        } else {
            map[key] = [str]
        }
    }
    return [...Object.values(map)]
};
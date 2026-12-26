function simplifyPath(path: string): string {
    /**
     * 将path按/进行切分，进行处理
     * 1.  如果元素是空字符串或.，移除
     * 2.  如果元素是..，将其和上一个元素一起移除
     * 完成处理后，检查剩余元素
     * 1.  若等于0，返回 /
     * 2.  若大于1，返回 / + [].join("/")
     */

    const rawItemList: string[] = path.split("/")
    let itemList: string[] = []
    for (let item of rawItemList) {
        if (item === '' || item === '.') {
            continue
        }
        if (item === '..') {
            itemList.pop()
            continue
        }
        itemList.push(item)
    }
    if (itemList.length === 0) {
        return '/'
    }
    return '/' + itemList.join("/")
};
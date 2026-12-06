// 暴力hack
function search(nums: number[], target: number): boolean {
    const set = new Set(nums)
    return set.has(target)
};
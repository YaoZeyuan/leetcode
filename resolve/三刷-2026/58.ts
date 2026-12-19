function lengthOfLastWord(s: string): number {
    const nextS = s.trim()
    const wordList = nextS.split(" ")
    return wordList[wordList.length - 1].length
};
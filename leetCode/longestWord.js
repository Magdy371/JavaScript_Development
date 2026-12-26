function findLongestWordLength(sentence)
{
  const wordsArr = sentence.trim().split(/\s+/);
  let dict = {};
  for(const word of wordsArr)
  {
    dict[word] = word.length;
  }
  const maxLength = Math.max(...Object.values(dict));
  return maxLength;
}
 console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"))

function findLongestWordLength_shortCut(sentence)
{
  if (!sentence.trim()) return 0
  return Math.max(...sentence.trim().split(/\s+/).map(word => word.length));
}
console.log(findLongestWordLength_shortCut("The quick brown fox jumped over the lazy dog"))

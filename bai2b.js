const nested = [1, [2, 3], [4, [5, 6]], 7];

console.log(nested.flat());                      // [1, 2, 3, 4, [5, 6], 7]
console.log(nested.flat(Infinity));              // [1, 2, 3, 4, 5, 6, 7]
console.log(["a", "b"].concat(["c"], ["d", "e"])); // ["a", "b", "c", "d", "e"]
console.log(Array.from("hello"));                // ["h", "e", "l", "l", "o"]
console.log(new Array(5).fill(0));               // [0, 0, 0, 0, 0]
console.log(words.at(-1));                       // "git"
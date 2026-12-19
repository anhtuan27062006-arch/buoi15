const words = ["javascript", "html", "css", "react", "node", "typescript", "git"];

// 1. filter → map → join trong một câu lệnh
const result1 = words
  .filter(w => w.length > 4)
  .map(w => w[0].toUpperCase() + w.slice(1))
  .join(", ");

// 2. Tổng số ký tự
const totalChars = words.reduce((sum, w) => sum + w.length, 0);

// 3. Từ dài nhất (nếu bằng nhau thì giữ từ xuất hiện trước)
const longest = words.reduce((best, w) => (w.length > best.length ? w : best));

console.log(result1);    // "Javascript, React, Typescript"
console.log(totalChars); // 39
console.log(longest);    // "javascript"
Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};

Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

Array.prototype.myFilter = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

Array.prototype.myFind = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) return this[i];
  }
  return undefined;
};

Array.prototype.mySome = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) return true;
  }
  return false;
};

Array.prototype.myEvery = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!callback(this[i], i, this)) return false;
  }
  return true;
};

Array.prototype.myIncludes = function (value) {
  for (let i = 0; i < this.length; i++) {
    // Giống includes gốc: NaN được coi là bằng NaN
    if (this[i] === value || (this[i] !== this[i] && value !== value)) {
      return true;
    }
  }
  return false;
};

Array.prototype.myReduce = function (callback, initialValue) {
  let acc;
  let start;

  if (arguments.length >= 2) {
    // Có initialValue (kể cả khi truyền vào là undefined)
    acc = initialValue;
    start = 0;
  } else {
    // Không có initialValue: lấy phần tử đầu làm giá trị khởi tạo
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[0];
    start = 1;
  }

  for (let i = start; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);
  }
  return acc;
};

// Chạy thử
const nums = [1, 2, 3, 4, 5];

nums.myForEach((n, i) => console.log(`${i}: ${n}`));
console.log(nums.myMap(n => n * 2));             // [2, 4, 6, 8, 10]
console.log(nums.myFilter(n => n % 2 === 0));    // [2, 4]
console.log(nums.myFind(n => n > 3));            // 4
console.log(nums.myFind(n => n > 10));           // undefined
console.log(nums.mySome(n => n > 4));            // true
console.log(nums.myEvery(n => n > 0));           // true
console.log(nums.myIncludes(3));                 // true
console.log(nums.myReduce((acc, n) => acc + n, 0)); // 15
console.log(nums.myReduce((acc, n) => acc * n));    // 120
console.log(nums);                               // [1, 2, 3, 4, 5]
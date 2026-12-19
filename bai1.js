const prices = [120, 45, 300, 80, 15, 250, 60];

// 1. map: tăng 10%
const increased = prices.map(p => (p * 110) / 100);

// 2. filter: giá từ 100 trở lên
const expensive = prices.filter(p => p >= 100);

// 3. reduce: tổng
const total = prices.reduce((sum, p) => sum + p, 0);

// 4. find: giá đầu tiên nhỏ hơn 50
const firstCheap = prices.find(p => p < 50);

// 5. findIndex: vị trí giá đầu tiên lớn hơn 200
const idx = prices.findIndex(p => p > 200);

// 6. some: có giá nào lớn hơn 500 không
const hasOver500 = prices.some(p => p > 500);

// 7. every: tất cả giá lớn hơn 10 không
const allOver10 = prices.every(p => p > 10);

// 8. includes: có giá 80 không
const has80 = prices.includes(80);

// 9. sort: không làm thay đổi mảng gốc
const sorted = [...prices].sort((a, b) => a - b);

// 10. join
const joined = prices.join(" - ");

console.log(increased); // [132, 49.5, 330, 88, 16.5, 275, 66]
console.log(expensive); // [120, 300, 250]
console.log(total);     // 870
console.log(firstCheap);// 45
console.log(idx);       // 2
console.log(hasOver500);// false
console.log(allOver10); // true
console.log(has80);     // true
console.log(sorted);    // [15, 45, 60, 80, 120, 250, 300]
console.log(joined);    // "120 - 45 - 300 - 80 - 15 - 250 - 60"
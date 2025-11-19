let numb = [1, 2, 3, 4, 5];
// let numb = ["1", "2", "3", "4", "5"];
let StringArray = numb.map(num => String(num));
// let StringArray = numb.map(num => Number(num));
console.log(StringArray);

console.log(typeof numb[0]);
console.log(typeof StringArray[0]);
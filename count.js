const arr = ["apple", "banana", "apple", "orange", "banana", "apple"];
const count = {};
arr.forEach(item => {
    if(count[item]) {
        count[item]++; // already counted- increaced by 1
    }else {
        count[item] = 1; // If appears first time - set it to 1
    }
});

console.log(count);
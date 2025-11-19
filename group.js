let arr = [1, 2, 3, 4, 5, 6];
let grouped = arr.reduce((acc, num) => {
    if(num % 2 === 0){
        acc.even.push(num)
    } else {
        acc.odd.push(num)
    }
    return acc;
}, { even: [], odd: []});

console.log(grouped);
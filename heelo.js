const hello = (a) => {
    return console.log("Hello " + {});
};

hello("Human");


function hello(name) {
    console.log(`Hello hero${name} ${name}!`);
}

function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(1, 2, 3, 4, 5)); // 1 
// Q1
var students = [];
console.log(students);

// Q2
var students2 = new Array();
console.log(students2);

// Q3
var fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);

// Q4
var numbers = [10, 20, 30, 40];
console.log(numbers);

// Q5
var bool = [true, false, true];
console.log(bool);

// Q6
var mixed = ["Ali", 20, true];
console.log(mixed);

// Q7
var education = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
console.log("Qualifications:");
console.log(education);

// Q8
var names = ["Ali", "Ahmed", "Sara"];
var marks = [450, 400, 480];

console.log(names[0] + " Score: " + marks[0] + " Percentage: " + (marks[0] / 500 * 100) + "%");
console.log(names[1] + " Score: " + marks[1] + " Percentage: " + (marks[1] / 500 * 100) + "%");
console.log(names[2] + " Score: " + marks[2] + " Percentage: " + (marks[2] / 500 * 100) + "%");

// Q9
var colors = ["Red", "Green", "Blue"];
console.log(colors);

// a
colors.unshift("Yellow");
console.log(colors);

// b
colors.push("Black");
console.log(colors);

// c
colors.unshift("Pink", "Orange");
console.log(colors);

// d
colors.shift();
console.log(colors);

// e
colors.pop();
console.log(colors);

// f
colors.splice(2, 0, "Purple");
console.log(colors);

// g
colors.splice(1, 2);
console.log(colors);

// Q10
var scores = [320, 230, 480, 120];
scores.sort(function(a, b) {
    return a - b;
});
console.log(scores);

// Q11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
console.log(cities);
console.log(selectedCities);

// Q12
var arr = ["This", "is", "my", "cat"];
console.log(arr.join(" "));

// Q13 (FIFO)
var devices = [];
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");

console.log(devices.shift());
console.log(devices.shift());
console.log(devices.shift());

// Q14 (LIFO)
var devices2 = [];
devices2.push("Keyboard");
devices2.push("Mouse");
devices2.push("Printer");

console.log(devices2.pop());
console.log(devices2.pop());
console.log(devices2.pop());

// Q15
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
console.log(phones);
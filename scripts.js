let myStudents = [];

myStudents[0] = "Иванов";
myStudents[1] = "Петров";
myStudents[2] = "Сидоров";

myStudents.push("Кузнецов", "Анкина", "Фёдоров");
myStudents.unshift("Синицин", "Дмитриев", "Щукин");

myStudents.splice(5,1, "Кошкин");
myStudents.push("Зайцев")

console.log(myStudents.length);
console.log(myStudents.sort());

let ClassFiveB = myStudents.join("\n");
console.log(ClassFiveB);

// console.log(myStudents.slice(2,6));


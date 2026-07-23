let students = [
    {name: "Anu", marks: 80},
    {name: "Rahul", marks: 75},
    {name: "Neha", marks: 90},
    {name: "John", marks: 60}
];

students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log(students);
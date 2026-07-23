let students = [
    {name: "Anu", marks: 80},
    {name: "Rahul", marks: 75},
    {name: "Neha", marks: 90}
];

students.push({name: "John", marks: 95});

let highest = students[0];

for (let student of students) {

    if (student.marks > highest.marks) {
        highest = student;
    }

}

console.log(highest);
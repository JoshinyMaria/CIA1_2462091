let students = [
    {name: "Anu", marks: 80},
    {name: "Rahul", marks: 30},
    {name: "Neha", marks: 90},
    {name: "John", marks: 40}
];

for (let student of students) {

    if (student.marks < 50) {
        continue;
    }

    console.log(student.name, student.marks);
}
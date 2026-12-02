const students = [
    {
        id: 101,
        name: "Kunga",
        age: 20,
        course: "Software Engineering",
        score: 90,
        attendance: 95
    },
    {
        id: 102,
        name: "Nimrod",
        age: 22,
        course: "Computer Science",
        score: 80,
        attendance: 90
    },
    {
        id: 103,
        name: "Chris",
        age: 23,
        course: "Software Engineering",
        score: 50,
        attendance: 30
    },
    {
        id: 104,
        name: "Tayebwa",
        age: 30,
        course: "Business Computing",
        score: 40,
        attendance: 20
    },
    {
        id: 105,
        name: "Museveni",
        age: 25,
        course: "Information Technology",
        score: 10,
        attendance: 5,
}
]

const createStudentSummary = (student) => {
    const {name,course,score,attendance} = student;
    return `
            ${name}
            ${course}
            ${score}
            ${attendance}
            `;
};
console.log(createStudentSummary(students[0]));

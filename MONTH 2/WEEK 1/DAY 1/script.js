// Student DATA
const student1 = {
    id: 101,
    name: "David",
    age: 21,
    course: "Software Engineering",
    score: 85,
    attendance: 92
};
const student2 = {
    id:102,
    name: "Derrick",
    age: 35,
    course: "Software Engineering",
    score: 95,
    attendance: 100
};
const student3 = {
    id: 103,
    name: "Lubulwa",
    age: 30,
    course: "Computer Science",
    score: 40,
    attendance: 20
};

const students = [
    student1,
    student2,
    student3
];

//Grading function
const getGrade = (score) => {
    if (score > 80){
        return "A";
    }if (score > 70 && score < 79){
        return "B"
    }if (score > 60 && score < 69){
        return "C"
    }if (score > 50 && score < 59){
        return "D"
    }else(score < 50)
        return "F"
};
//STATUS GENERATOR FUNCTION
const getStatus = (score1,attend) => {
    if (score1 >= 50 && attend >= 75)
        return "PASS";
    else
        return "FAIL";
}

//REPORT GENERATOR FUNCTION
const reportGenerator = (studentSample) => {
    const {name,score,age,course,attendance} = studentSample;
    console.log(
        `==============================
        STUDENT REPORT
==============================
    
    Name: ${name}
    Age: ${age}
    Course: ${course}
    
    score: ${score}
    Grade: ${ getGrade(score)}
    Attendance: ${attendance}%
    Status: ${getStatus(score,attendance)}
    
==============================
                `);
}
reportGenerator(students[0]);

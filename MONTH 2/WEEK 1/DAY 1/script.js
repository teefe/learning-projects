// Student DATA
const student = {
    id: 101,
    name: "David",
    age: 21,
    course: "Software Engineering",
    score: 85,
    attendance: 92
};
//DATA Destructuring
const { name,
        score,
        age,
        course,
        attendance
} = student;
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
//STATUS GENERATOR
const getStatus = (score1,attend) => {
    if (score1 >= 50 && attend >= 75)
        return "PASS";
    else
        return "FAIL";
}

//REPORT GENERATOR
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
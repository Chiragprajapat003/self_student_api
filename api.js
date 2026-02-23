const express = require("express")
const cors = require("cors")

const app = express();

app.use(cors());

const students = [
 {
    id: 1,
    name: "Aarav Sharma",
    branch: "CSE",
    semester: 8,
    cgpa: 9.3
  },
  {
    id: 2,
    name: "Ishita Verma",
    branch: "IT",
    semester: 7,
    cgpa: 8.9
  },
  {
    id: 3,
    name: "Rohan Kulkarni",
    branch: "ECE",
    semester: 6,
    cgpa: 8.4
  },
  {
    id: 4,
    name: "Meera Iyer",
    branch: "CSE",
    semester: 8,
    cgpa: 9.1
  },
  {
    id: 5,
    name: "Kunal Deshmukh",
    branch: "IT",
    semester: 5,
    cgpa: 7.8
  },
  {
    id: 6,
    name: "Ananya Reddy",
    branch: "CSE",
    semester: 6,
    cgpa: 8.7
  },
  {
    id: 7,
    name: "Vikram Patil",
    branch: "ECE",
    semester: 7,
    cgpa: 8.2
  },
  {
    id: 8,
    name: "Priyanka Nair",
    branch: "AI",
    semester: 4,
    cgpa: 8.8
  },
  {
    id: 9,
    name: "Harsh Mehta",
    branch: "Data Science",
    semester: 5,
    cgpa: 8.0
  },
  {
    id: 10,
    name: "Neha Gupta",
    branch: "CSE",
    semester: 6,
    cgpa: 7.9
  }
]

app.get("/students" ,(req,res)=>{
    res.status(200).json(students);
})

app.get("/students/topper" ,(req,res) =>{

let maxcgpa = 0;
let topper = null;

for(let student of students){
    if(student.cgpa > maxcgpa){
        maxcgpa = student.cgpa;
        topper = student;
    }
}

res.status(200).json(topper);
})


app.get("/students/average" , (req,res)=>{

let sum = 0;
if (students.length === 0) {
    return res.status(404).json({ message: "No students found" });
  }
for(let student of students){
    sum += student.cgpa;
}
let avg = sum / students.length;

res.status(200).json({
    averageCgpa : avg.toFixed(2)
});
})


app.get("/students/count" , (req,res) =>{

    let count = 0;

    for(let student of students){
        count+=1;
    }

res.status(200).json({
    totalStudents : count
})

})


// dynamic route --> 

app.get("/students/:id" , (req , res) =>{
    const userId = Number(req.params.id);
    const student = students.find(u => u.id = userId )

    if(!student){
      return   res.status(404).json({ messege : "student id not found"})
    }

    res.status(200).json(student)
})

app.get("/students/branch/:branchName" , (req , res) =>{
    const branch = req.params.branchName;
    const student = students.find(u => u.branchName = branch )

    if(!student){
      return   res.status(404).json({ messege : "student  branch  not found"})
    }

    res.status(200).json(student)
})


app.listen(3000, ()=>{
    console.log("server ported on localhost 3000");
}
)
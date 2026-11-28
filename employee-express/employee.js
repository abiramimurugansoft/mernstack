const express = require('express');

// Create Express application
const app = express();

let employees=[
    {id:1,empname:"Abirami",age:23,department:"IT",designation:"Software Developer",salary:100000},
    {id:2,empname:"Priya",age:25,department:"Finance",designation:"Chartered Accountant",salary:50000},
    {id:3,empname:"Santhosh",age:26,department:"Education",designation:"Intern",salary:10000},
    {id:4,empname:"Shanthanu",age:30,department:"Business",designation:"Business Analyst",salary:60000},
    {id:5,empname:"rajpriyan",age:31,department:"media",designation:"Singer",salary:65000},
    {id:6,empname:"dhoni",age:40,department:"Sports",designation:"Advisor",salary:1000000}
]

app.get('/',(req,res)=>{
    res.send("Welcome to Employee.js");
});

app.get('/employees',(req,res)=>{
    res.json(employees);
});

// app.get('/employees/:id',(req,res)=>{
//     const id = req.query.id;

//     const result = employees.filter(emp=>
//         emp.id.includes(id)
//     );
//     res.json(result);
// })

app.get('/employees/:id',(req,res)=>{
    const id = Number(req.params.id);

    const employee = employees.find(b=>b.id===id);

    if(!employee){
          return res.status(404).send("Employee not found!");
    }
    res.json(employee);
});

app.get('/search',(req,res)=>{

    const{empname,id}=req.query;
    const result = employees.filter(employee=>{

        const idMatch = id
        ? employee.id == Number(id):true;

        const nameMatch = empname
        ? 
        employee.empname.toLowerCase().includes(empname.toLowerCase()):true;
      
        return idMatch && nameMatch;
    });

    res.json(result);

})

// Create server
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const Student = require('./models/Student')

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected Successfully..."))
.catch((err) => console.log("DB Connection Error:", err))

app.get("/", (req, res) => {
    res.send("Welcome To Student Management System")
})
// 1. GET ALL STUDENTS
app.get("/students", async (req, res) =>
{
    try
    {
        const students = await Student.find()

        res.json(students)
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
})
// 2. GET STUDENT BY ID
app.get("/students/:id", async (req,res) =>
{
    try
    {
        const student = await Student.findById(req.params.id)
        if(!student)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(student)
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Student ID"})
    }
})
// 3. INSERT NEW STUDENT
app.post("/newstu",async(req,res) =>
{
    try
    {
        const newStu = new Student(
        {
            name: req.body.name,
            cont: req.body.cont,
            add: req.body.add
        })

        const savedStudent = await newStu.save()

        res.status(201).json(
        {
            message: "Data Insertion Success",
            student: savedStudent
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})
// 4. UPDATE STUDENT
app.put("/updstu/:id", async (req, res) =>
{
    try
    {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                cont: req.body.cont,
                add: req.body.add
            },
            {
                new: true,
                runValidators: true
            }
        )
        if(!updatedStudent)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }
        res.json(
        {
            message: "Record Updated Successfully",
            student: updatedStudent
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})


// 5. DELETE STUDENT
app.delete("/delstu/:id", async (req, res) =>
{
    try
    {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        )

        if(!deletedStudent)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(
        {
            message: "Deletion Successful",
            student: deletedStudent
        })
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Student ID"})
    }
})


// Start Server
app.listen(process.env.PORT || 3500, () =>
{
    console.log("Server is Running On PORT 3500")
})
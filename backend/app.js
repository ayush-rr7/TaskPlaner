
import express from 'express';
import Task from "./models/Task.js";
import cors from 'cors';

const app=express();


  import mongoose from 'mongoose';
  mongoose.connect("mongodb+srv://ayushranjan6976:AyushRanjan@completecoding.g6cwx3l.mongodb.net")
  .then(() => console.log("Connected to MongoDB!"))
  .catch(err => console.error("Connection error:", err));
  

app.use(cors());
app.use(express.json());

app.use(express.urlencoded());


let post = [];


 app.post("/api",async(req,res)=>{
  try{
    console.log("hello");
    const {task}=req.body;
    console.log(task);
    if(!task){
      return res.status(400).json ({message:"Task is required"});
    }
     const newTask = new Task({ task });
    const savedTask = await newTask.save();
    console.log("saved");

    res.status(201).json(savedTask); // 👈 send back to frontend
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
  
app.get("/api",async(req,res)=>{
  try{
    const tasks= await Task.find();
    res.json(tasks);
  }catch(err){
    console.log(err.message);
  }
});

app.delete("/api/:id",async(req,res)=>{
try{
  
  await Task.findByIdAndDelete(req.params.id);
  res.json({message: "Task Deleted"})

}catch(err){
 res.status(500).json({message: err.message});
}
})

app.put("/api/:id",async(req,res)=>{
try{
  console.log("hi");
const updateTask = await Task.findByIdAndUpdate(req.params.id, req.body,{
    new: true
  });
  res.json(updateTask)  

}catch(err){
 res.status(500).json({message: err.message});
}
})


const PORT=3002;
app.listen( PORT, ()=>{
  console.log(`Serve running on address http://localhost:${PORT}`)

});



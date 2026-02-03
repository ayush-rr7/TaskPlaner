
// const mongoose = require('mongoose');
import mongoose from 'mongoose';
// // const {ObjectId} =require('mongodb');
const taskSchema =  mongoose.Schema({
  task:String
  // age: Number,
});

// module.exports= mongoose.model('Task', taskSchema)
 const Task= mongoose.model('Task', taskSchema)
export default Task;
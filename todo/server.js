const express = require('express');
const mongoose = require('mongoose');
const TodoSchema = require('./model');
const app = express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/vamsi")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err));

app.post('/add_title', async (req,res)=>{
    const {title} = req.body;
    const {description} = req.body;
    const {completion} = req.body;
    try{
        const newData = new TodoSchema({title,description,completion});
        await newData.save()
        return res.json({message : "todo list created successfully.."})
    }
    catch(err){
        console.log(err.message);
    }
})
app.put('/update/:id', async (req,res)=>{
    const {title} = req.body;
    const {description} = req.body;
    const {completion} = req.body;
    try{
        await TodoSchema.findByIdAndUpdate(req.params.id,{title,description,completion},{new:true});
        return res.json({message: "todo list  updated successfully.."})
    }
    catch(err){
        console.log(err.message);
    }
})
app.get('/get_all_data',async(req,res)=>{
    try{
        const allData = await TodoSchema.find()
        return res.json(allData)
    }
    catch(err){
        console.log(err.message);
    }
})
app.get('/get_data/:id', async(req,res)=>{
    try{
        const Data = await TodoSchema.findById(req.params.id)
        return res.json(Data)
    }
    catch(err){
        console.log(err.message);
    }
})
app.delete('/delete/:id', async(req,res)=>{
    try{
        await TodoSchema.findByIdAndDelete(req.params.id);
        return res.json({message:"todo data deleted successfully"})
    }
    catch(err){
        console.log(err.message);
    }
})
app.listen(3000,()=>console.log('server running.....okay'))
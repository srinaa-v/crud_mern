const express =require('express');
const mongoose=require('mongoose');
const cors=require('cors');
//create express app
const app=express();
app.use(express.json());
app.use(cors());
//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(()=>console.log("BIT mongodb connected "))
.catch(err=>console.log("connection error",err));

//model+scheme
const Person=mongoose.model(
    "Person",new mongoose.Schema({name: String, age: Number,email:String,department:String,phone:Number,address:String,year:Number}),"students");
// Read Route
app.get("/",async(_req,res)=>{
    try{
        const people =await Person.find().sort({name:1});
        res.json(people);   
    } catch(e){
        res.status(500).json({error:e.error})
    }
});
//create route
app.post("/",async(req,res)=>{
    try{
        const people=await Person.create({
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            department:req.body.department,
            phone:Number(req.body.phone),
            address:req.body.address,
            year:Number(req.body.year)
        });
        res.status(201).json(people);
    }catch{
        res.status(400).json({error:e.message});
    }
});
//update route
app.put("/:id",async(req,res)=>{
    try{
        const updated= await Person.findByIdAndUpdate(
            req.params.id,
            {
                name:req.body.name,
                age:Number(req.body.age),
                email:req.body.email,
                department:req.body.department,
                phone:Number(req.body.phone),
                address:req.body.address,
                year:Number(req.body.year)
            },
            {new: true}// it returns the new updates value
        );
        if(!updated)
            return res.status(400).json({error:"Not found"});
        res.json(updated);
    }catch(e){
        res.status(400).json({error:e.message});
    }
});


app.delete("/:id",async(req,res)=>{
    try{
        const deleted = await Person.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(400).json({error:"Not found"});
        res.json({message:"Deleted Successfully"});
    }catch(e){
        res.status(400).json({error:e.message});
    }
});
//start server
app.listen(4000,()=>console.log("server is running in http://localhost:4000"));
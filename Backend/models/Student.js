const mongoose=require("mongoose")
const studentschema=new mongoose.Schema({
    name:{type:String,required:true},
    cont:{type:String,required:true},
    add:{type:String,required:true}

    })
    const Student=mongoose.model("Student",studentschema)
    module.exports=Student
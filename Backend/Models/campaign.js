const mongoose=require('mongoose')

const campaign=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    clicks:{
        type:Number,
        required:true
    },
    cost:{
        type:Number,
        required:true
    },
    impressions:{
        type:Number,
        required:true,
    }
    
},{timestamps:true})
module.exports=mongoose.model("campaign",campaign)
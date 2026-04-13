const mongoose=require('mongoose')


const User=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },email:{
        type:String,
        required:true,
        unique:true,
    },password:{
        type:String,
        required:true,
        minlength:6
    },profilePic:{
        type:String,
        default:""
    }
},{timestamps:true})

module.exports=mongoose.model('User',User)
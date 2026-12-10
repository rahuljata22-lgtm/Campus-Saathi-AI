const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({ userId:{type:String,required:true,unique:true,index:true}, name:{type:String,required:true}, role:{type:String,enum:['student','faculty','admin'],required:true}, passwordHash:{type:String,required:true}, studentRoll:String },{timestamps:true});
const recordSchema = new mongoose.Schema({ type:{type:String,required:true,index:true}, data:{type:mongoose.Schema.Types.Mixed,required:true} },{timestamps:true});
module.exports={User:mongoose.models.User||mongoose.model('User',userSchema),Record:mongoose.models.Record||mongoose.model('Record',recordSchema)};

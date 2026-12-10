const mongoose=require('mongoose');
let connecting;
async function connectDB(){if(mongoose.connection.readyState===1)return;if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is not configured. Add your MongoDB Atlas connection string in Vercel Environment Variables.');if(!connecting)connecting=mongoose.connect(process.env.MONGODB_URI).catch(e=>{connecting=null;throw e});await connecting;}
module.exports=connectDB;

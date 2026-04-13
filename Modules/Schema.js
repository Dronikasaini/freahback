const mongoose=require('mongoose')
mongoose.connect('mongodb+srv://brassyame305_db_user:yfb493ZC2wzZX0HQ@cluster0.xkrz1re.mongodb.net/fresh')

.then(()=>{
    console.log("bhai mongo string connect hogya");
    
})
.catch((err)=>{
    console.log("bhai mongo string nhi connect ho rha", err);})
const info=new mongoose.Schema({
    firstName: String,
    lastName:  String,
    contact:  String,
    email:  String,
    password:  String,
    role: {
    type: String,
    default: "user" // admin bhi ho sakta hai
  }
})
module.exports= mongoose.model("freshback", info)
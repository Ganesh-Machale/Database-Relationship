const mongoose = require("mongoose");
  const {Schema} = mongoose;

   main()
   .then(()=>{console.log("Connection Successfull")})
   .catch((err)=>{console.log(err);});
        
  async function main(){
     await  mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
  }      
 
  const userSchema = new Schema({
    username: String,
    email: String,
   });
   
    const postSchema = new Schema({
        content: String ,
        likes:Number,
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    });

    const User = mongoose.model("User",userSchema);
    const Post = mongoose.model("Post",postSchema);

     const addData = async () =>{
        let user1 = new User({
            username:"Ganesh machale",
            email:"ganeshmachale2006@gmail.coom"
        });
          
         let post1 = new Post({
            content : "Hello World ",
            likes: 8,
         });
       
          post1.user = user1;
          await user1.save();
          await post1.save();
       }

        addData();
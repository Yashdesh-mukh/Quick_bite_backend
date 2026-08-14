import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://quick-bite:54321@cluster0.mt3ha5c.mongodb.net/').then(()=>console.log("DB Connected"));
  
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
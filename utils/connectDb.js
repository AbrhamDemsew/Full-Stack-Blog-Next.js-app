import mongoose from "mongoose";

let cached = global.mongooseConn;

if(!cached){
    cached = global.mongooseConn = {conn: null, promise: null};
}

async function connectDB(){
 if (!cached.promise) {
   const opts = {
     bufferCommands: false,
     useNewUrlParser: true,
     useUnifiedTopology: true,
   };
   cached.promise = mongoose.connect(process.env.MONGOURL, opts).then((mongoose) => {
     return mongoose;
   });
 }

 cached.conn = await cached.promise;
 console.log("MongoDB Connected Successfully");
 return cached.conn;
}

export default connectDB;
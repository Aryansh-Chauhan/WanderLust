const mongoose = require("mongoose");
const initData = require("./data.js");  //data
const Listing = require("../Models/listing.js"); //schema 
main()
.then(()=>{
    console.log("connection estabilised with db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}

const initDB = async () =>{   //fun to delete old data and save new
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj , owner : "696f6b9bc84f0e9365acb1c2"})) ;
    await Listing.insertMany(initData.data);
    console.log("Data is intialized");
}

initDB();


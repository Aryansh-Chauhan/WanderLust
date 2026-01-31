const mongoose = require("mongoose");
const Schema = mongoose.Schema ;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email : {
        type : String,
        required : true ,
    }
});
console.log(typeof passportLocalMongoose);


userSchema.plugin(passportLocalMongoose);
//generate username,salting,hashing,hashpassword automatically

module.exports = mongoose.model("User" , userSchema);
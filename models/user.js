const mongoose = require('mongoose'); 
const passportLocalMongoose = require('passport-local-mongoose'); //add later 

const userSchema = new mongoose.Schema({ 
email: { 
type: String, 
trim: true, 
required: true 
} ,
role: { type: String, required: true } // new field

}); 
userSchema.plugin(passportLocalMongoose); //add later 
const User = mongoose.model('User', userSchema); 
module.exports = User;
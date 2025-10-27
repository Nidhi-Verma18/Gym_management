const mongoose = require('mongoose'); 
//seeding ke liye model/collection 
const Profile = require('./models/profile'); 
 
const profiles = [ 
    { 
        name:"Vaidang raina", 
        img:'https://www.shutterstock.com/image-photo/gym-fitness-happy-man-selfie-260nw-2453759487.jpg',
        address: "xyz vishal enclave delhi", 
        phone: 893704979
    }, 
    { 
        name:"sahil sharma", 
        img:'https://www.shutterstock.com/image-photo/bodybuilder-pumping-his-biceps-dumbbell-260nw-2471712207.jpg',
        address: "palam vihar 789 gurgaon", 
        phone: 887376547
    }, 
   
    { 
        name:"Nidhi verma", 
        img:'https://media.istockphoto.com/id/1179600486/photo/close-up-photo-of-positive-cheerful-girl-have-free-time-on-vacation-take-selfie-show-thumb-up.jpg?s=612x612&w=0&k=20&c=DaFFermm9eDKKpqtMnNGqUolk0MpbOQOvxK8obnJLZg=',
        address:"123 Greater Kailash", 
        phone:983674892 
    }, 
    { 
        name:"Rohit sharma", 
        img:'https://thefederal.com/h-upload/2024/05/31/450560-rohit-sharma-t20-wc.webp',
        address: "abc colony mumbai", 
        phone:456782949 
    } 
] 
//seeding 
async function seedDB(){ 
    await Profile.insertMany(profiles); 
    console.log("data seeded successfully") 
} 
 
module.exports = seedDB;
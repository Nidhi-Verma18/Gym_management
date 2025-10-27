const mongoose=require('mongoose');

const profileSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    img:{
        type:String
    },
    address:{
        type:String
    },
    phone:{
        type:Number

    },
    author:{  ////added form this to below 
        type:mongoose.Schema.Types.ObjectId, 
        ref:'User' 
    },
    fees: { type: Number, default: 0 },
    monthsPaid: { type: Number, default: 0 },
    status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
    receiptId: { type: String, unique: true }
}

)

let Profile=mongoose.model('Profile',profileSchema);
module.exports=Profile;
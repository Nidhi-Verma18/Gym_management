const express=require('express');
const app=express();
const path=require('path');
const mongoose=require('mongoose');
const seedDB = require('./seed'); //added 
const passportLocalMongoose = require('passport-local-mongoose');
const passport =  require('passport'); //added all 
const LocalStrategy =  require('passport-local'); 
const User = require('./models/user'); 
const methodOverride = require('method-override');
const session = require("express-session");



mongoose.connect('mongodb://127.0.0.1:27017/Gym_app')
.then(()=>{
    console.log("bd connected successfully");
})
.catch((err)=>{
    console.log("bd connected successfully",err);

})

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

//for public folder
app.use(express.static(path.join(__dirname,'public')));

//for req.body
app.use(express.urlencoded({extended:true}));

//for delete
app.use(methodOverride('_method')); // allows ?_method=DELETE or hidden input


//required for session
app.use(session({
    secret: "yourSecretKey",   // replace with a strong secret
    resave: false,
    saveUninitialized: false
}));


//for passport types of middlewares

//these 2 required particulary for session as session required with passport login
app.use(passport.initialize()); //added 
app.use(passport.session());



passport.serializeUser(User.serializeUser()); //added 
passport.deserializeUser(User.deserializeUser()); //added 
passport.use(new LocalStrategy(User.authenticate()));

app.use((req, res, next) => { 
res.locals.currentUser = req.user;      
next(); 
})



// seedDB(); 

// routes
const profileRoutes=require('./routes/profile/profileRoutes');
app.use(profileRoutes);

const authRoutes = require('./routes/auth'); 
app.use(authRoutes); 

const frontpageRouter = require('./routes/frontpage'); // path to your router
app.use(frontpageRouter);


app.listen(8080,()=>{
    console.log("server connected at 8080 port");
})
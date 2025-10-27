const express = require('express'); 
const router = express.Router();
const User = require('../models/user');
const passport = require('passport');  

router.get('/register' , (req,res)=>{ 
res.render('auth/signup'); 
}) 

//actually adding 
router.post('/register' , async(req,res)=>{ 
try{ 
let {email,username,password,role} = req.body; 
const user = new User({email,username,role}); 
const newUser = await User.register(user,password); 
// res.send(newUser); 
req.login(newUser, function(err) {        
//addig below  
if (err) { return next(err); } 
return res.redirect('/profiles'); 
}); 
} 
catch(e){ 

return res.redirect('/profiles'); 
} 
})

//route to get login form 
router.get('/login' , (req,res)=>{ 
    res.render('auth/login'); 
})

//login session
router.post('/login', 
    passport.authenticate('local', {  
       failureRedirect: '/login'  
       
    }), 
    function(req, res) { 
        res.redirect('/profiles');  
    } 
); 

//logout session 
router.get('/logout',(req,res)=>{ 
()=>{ 
req.logout(); 
} 
res.redirect('/login'); 
});

module.exports = router; 
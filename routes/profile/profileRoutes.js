const express =  require('express'); 
// const Profile= require('../models/profile'); 
const Profile = require('../../models/profile');
const router = express.Router(); 


const { isLoggedIn, isGymOwner, isGymMember } = require('../../middleware');




router.get('/profiles' , async(req,res)=>{ 
let profiles = await Profile.find({}); 

res.render('profiles/index' , {profiles,
   isGymOwner

}); 
}) 

router.get('/profiles/new' , isGymOwner,(req,res)=>{ 
    res.render('profiles/new'); 
}) 


// actually adding a product in a DB  
router.post('/profiles' ,isLoggedIn, isGymOwner, async (req,res)=>{ 
let {name,img,address,phone} = req.body; 
// Generate short receipt ID
  const receiptId = "RCP-" + Math.floor(1000 + Math.random() * 9000);

await Profile.create({name,img,address,phone,author:req.user._id,receiptId }); 
res.redirect('/profiles'); 
})



router.get('/profiles/:id' , async(req,res)=>{ 
let {id} = req.params; 
let foundProfile = await Profile.findById(id); 
res.render('profiles/show' , {foundProfile}); 
})

//Payment route
// Show payment form
router.get('/profiles/:id/payment', async (req, res) => {
  try {
    const { id } = req.params;
    const foundProfile = await Profile.findById(id);

    if (!foundProfile) {
      return res.status(404).send("Profile not found");
    }

    res.render('profiles/payment', { foundProfile });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});



// Handle payment submission
router.post('/profiles/:id/payment', isLoggedIn, isGymMember,async (req, res) => {
  try {
    const { id } = req.params;
    const { method, fees, monthsPaid } = req.body;

    let profile = await Profile.findById(id);
    if (!profile) return res.status(404).send("Profile not found");

    // Save details
    profile.status = "Paid"; 
    profile.method = method;
    profile.fees = fees;
    profile.monthsPaid = monthsPaid;
    profile.receiptId = profile.receiptId || `RCPT-${Date.now()}-${id}`;

    await profile.save();

    res.redirect(`/profiles/${id}`); // Redirect to receipt page
  } catch (err) {
    console.error(err);
    res.status(500).send("Error processing payment");
  }
});

//delete a route 
router.delete('/profiles/:id' , isLoggedIn, isGymOwner,async(req,res)=>{ 
    let {id} = req.params; 
    await Profile.findByIdAndDelete(id);
    res.redirect('/profiles'); 
})


// Payment Route (real update in DB)
router.post('/profiles/done', async (req, res) => {

    const { id,fees, monthsPaid } = req.body;

  

    // Update the profile in DB
    const foundProfile = await Profile.findByIdAndUpdate(
      id,
      {
        fees,
        monthsPaid,
        status: "Paid"   // update status here
      },
      { new: true } // returns updated doc
    );

    // Render payment success page
    res.render("profiles/payment_done", { foundProfile });

});








module.exports = router;

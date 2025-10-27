// middleware.js

// check if user is logged in
const isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
   
    return res.redirect("/login");
  }
  next();
};

// check if user is Gym Owner
const isGymOwner = (req, res, next) => {
  if (!req.user || req.user.role !== "Gym Owner") {
   
    return res.redirect("/profiles");
  }
  next();
};

// check if user is Gym Member
const isGymMember = (req, res, next) => {
  if (!req.user || req.user.role !== "Gym Member") {

    return res.redirect("/profiles");
  }
  next();
};

module.exports = { isLoggedIn, isGymOwner, isGymMember };

const express = require('express');
const router = express.Router();

// Route for front page
router.get('/frontpage', (req, res) => {
    res.render('frontpage'); // your frontpage.ejs
});

module.exports = router;

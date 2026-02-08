const router = require('express').Router();
const passport = require('passport');
const { signup, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);

router.get('/google',
  passport.authenticate('google', { scope: ['profile','email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { session:false }),
  (req,res)=> res.send("Google login success")
);

module.exports = router;

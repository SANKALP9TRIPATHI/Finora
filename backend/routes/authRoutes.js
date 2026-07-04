const express = require("express");
const {body} = require("express-validator");
const protect = require(
  "../middleware/authMiddleware"  
);
const{
  registerUser,
  loginUser,
  getMe
} = require("../controllers/authController");
const router = express.Router();

//regsiter route
router.post(
  "/register",
  [
    body("name")
    .notEmpty()
    .withMessage("Name Required"),

    body("email")
    .isEmail()
    .withMessage("Valid email required"),

    body("password")
    .isLength({min:6})
    .withMessage(
      "Password must be atleast 6 characters"
    )
  ],
  registerUser
);

//login route
router.post(
  "/login",
  [
    body("email")
    .isEmail()
    .withMessage("Valid Email Required"),

    body("password")
    .notEmpty()
    .withMessage("Password Required")

  ],
  loginUser
);

router.get(
  "/me",
  protect,
  getMe
);
module.exports = router;
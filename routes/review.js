const express = require("express");
const router = express.Router({ mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../Models/review.js");
const Listing = require("../Models/listing.js");  
const {validateReview , isLoggedIn , isAuthor} = require("../middleware.js");
const reviewController = require("../controllers/review.js");
const review =require("../Models/review.js");


//post review
router.post("/" , isLoggedIn ,validateReview , wrapAsync(reviewController.postReview));

router.delete("/:reviewId" , isLoggedIn, isAuthor , wrapAsync(reviewController.destroyReview));

module.exports = router; 
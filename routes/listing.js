const express = require("express");
const router = express.Router({ mergeParams : true});
const Listing = require("../Models/listing.js");    
const wrapAsync = require("../utils/wrapAsync.js");
const  {isLoggedIn , isOwner ,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })


router
.route("/")
.get(wrapAsync (listingController.index))
.post(
    isLoggedIn ,
    
    upload.single("listing[image]"), 
    validateListing ,
    wrapAsync(listingController.post)
   );


//edit route
router.get("/:id/edit" ,  isLoggedIn ,isOwner , wrapAsync(listingController.renderEdit));

//new route
router.get("/new" , isLoggedIn , listingController.new);

//delete route
router.delete("/:id" , isLoggedIn ,isOwner,wrapAsync(listingController.destroyListing));

//put route after edit
router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"), 
    validateListing ,
    wrapAsync(listingController.postEdit)
 );



//show route
router.get("/:id" , wrapAsync(listingController.show));

module.exports = router;

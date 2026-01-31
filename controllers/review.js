const Listing = require("../Models/listing.js");
const Review = require("../Models/review.js");

module.exports.postReview = async (req , res)=>{
    let currUser = res.locals.currUser ; 
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = currUser._id;
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    console.log("Review is saved");
    res.redirect(`/listing/${listing._id}`);  
};
module.exports.destroyReview = async (req , res) =>{
    let{id , reviewId} = req.params;
    let result = await Listing.findByIdAndUpdate(id, {$pull : {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);
    console.log(result);
    res.redirect(`/listing/${id}`);   
}
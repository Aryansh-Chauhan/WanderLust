const Listing = require("./Models/listing.js")
const {listingSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const {reviewSchema} = require("./schema.js");
const Review = require("./Models/review.js");



module.exports.isLoggedIn = (req , res ,next)=>{
     if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error" , " please login first" );
        return res.redirect("/login");
    }
    next();
}


module.exports.isOwner = async(req,res,next)=>{
     let{id} = req.params;
        let listing = await Listing.findById(id);
        if(!listing.owner._id.equals(res.locals.currUser._id)){
            req.flash("error" , "you do not have the access to edit");
            return res.redirect(`/listing/${id}`);
        }
    next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isAuthor = async(req,res,next)=>{
     let{id ,reviewId} = req.params;
        let review = await Review.findById(reviewId);
        if(!review.author._id.equals(res.locals.currUser._id)){
            req.flash("error" , "you do not have the access to edit");
            return res.redirect(`/listing/${id}`);
        }
        next();
}

module.exports.validateListing = (req, res, next)=>{
        let {error} = listingSchema.validate(req.body);  //error name joi ki default h
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400 , errMsg);
        }
        
        next();
}


module.exports.validateReview = (req , res, next)=>{
    console.log(req.body);
    let {error} = reviewSchema.validate(req.body);  //error name joi ki default h
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        console.log(errMsg);
        throw new ExpressError(400 , errMsg);
    }
    else{
        next();
    }
};

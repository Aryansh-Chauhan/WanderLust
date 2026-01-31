const Listing = require("../Models/listing.js");

module.exports.index = async ( req , res) =>{
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs" , {allListings})  
};
module.exports.show = async (req , res)=>{
   let { id } = req.params;
   const listing = await Listing.findById(id)
        .populate({
            path : "reviews" ,
             populate : 
             {path : "author"},
            })
        .populate("owner");
   if(!listing){
    req.flash("error" , "Listing you requested for does not exits");
    return res.redirect("/listing");
   }
   res.render("./listings/show.ejs" , {listing});
}
module.exports.postEdit = async (req , res)=>{
    let{id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id , {...req.body.listing} , {new : true});
    if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url , filename};
    await listing.save();
    }
    req.flash("success" , "Listing updated");
    res.redirect(`/listing/${id}`);
};
module.exports.post = async (req , res , next) =>{ 
    let url = req.file.path;
    let filename = req.file.filename;
    const newList = new Listing(req.body.listing);
    newList.owner = req.user._id ;
    newList.image = {url , filename};
    await newList.save(); 
    req.flash("success" , "New listing created");
    res.redirect("/listing");   
};
module.exports.destroyListing = async (req , res) =>{
    let{id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listing");
};
module.exports.new = (req , res) =>{ 
    res.render("./listings/new.ejs");
};
module.exports.renderEdit = async(req , res) =>{
    let{id} = req.params ;
    const listing = await Listing.findById(id);
    res.render("./listings/edit.ejs" , {listing});
}; 
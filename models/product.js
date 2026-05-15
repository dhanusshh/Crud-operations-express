var mongoose=require('mongoose');
var productSchema=new mongoose.Schema({
    productName:{type:String,require:true},
    productPrice:{type:Number,require:true},
    productDescription:{type:String,require:true},
    productImage:{type:String,require:true}
})
 
module.exports = mongoose.model("Product", productSchema);

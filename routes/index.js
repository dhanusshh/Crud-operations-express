var express = require('express');
var product = require('../models/product');
var router = express.Router();


router.get("/products",(req,res)=>{
  product.find({})
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err))
})
router.post("/addproduct",(req,res)=>{
  var newproduct = new product(req.body);
  newproduct.save()
  .then((docs)=>res.send({"status":"product added..."}))
  .catch((err)=>console.log(err));
})
router.post("/insertMany",(req,res)=>{
  product.insertMany(req.body)
  .then((docs)=>res.send({"status":"products added..."}))
  .catch((err)=>console.log(err));
})
 router.delete("/deleteProduct/:pid",(req,res)=>{
  var pid=req.params.pid;
  product.deleteOne({_id:pid})
  .then((docs)=>res.send({"status":"product deleted..."}))
  .catch((err)=>console.log(err));
 })
router.get("/lessThan",(req,res)=>{
  var maxprice=Number(req.query.price);
  product.find({productPrice:{$lt:maxprice}})
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
})
router.get("/greaterThan",(req,res)=>{
  var maxprice=Number(req.query.price);
  product.find({productPrice:{$gt:maxprice}})
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
})
router.get("/range",(req,res)=>{  
  var minprice=(req.query.price);
  var maxprice=(req.query.price);
  product.find({productPrice:{$gte:minprice,$lte:maxprice}})
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
})
router.get("/sort",(req,res)=>{
  var orderby=req.query.orderby;
  var order = req.query.order;
  var sortobj={[orderby]:order=="asc"?1:-1};
  product.find().sort(sortobj)
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
})
router.get("/name",(req,res)=>{
  var name = req.query.name;
  product.find({ productName: { $regex: name, $options: "i" } })
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
})
router.get("/paging",(req,res)=>{
  var page = req.query.page;
  var limit = req.query.limit;

  var skip = (page - 1) * limit;
  console.log(page)
  console.log(limit)

  product.find().skip(skip).limit(limit)
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err))
})
module.exports = router;

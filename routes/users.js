var express = require('express');
var router = express.Router();
var User=require("../models/user");
var bcrypt=require('bcrypt')
var jwt=require('jsonwebtoken')


router.post("/registration",(req,res)=>{
  User.findOne({username:req.body.username})
  .then(async(data)=>{

    if(data){
      res.send({"status":"user already existed"})
    }
    else{
      User.create(
        {
          ...req.body,
          password: await bcrypt.hash(req.body.password,10)
        }
      )
      .then(()=>res.send({"status":"user registration successfil"}))
      .catch((err)=>res.send(err))
    }

  })
})
router.post("/login",(req,res)=>{
  User.findOne({username:req.body.username})
  .then(async(data)=>{
    if(data){
      if(await bcrypt.compare(req.body.password, data.password)){

        const jwttoken=jwt.sign({userId:data._id},process.env.SECRET,{expiresIn:'1h'})
        res.send({"status":"login successful","token":jwttoken, "userId":data._id, "role":data.role})
      }
      else{
        res.send({"status":"incorrect username/password"})
      }
    }
    else{
      res.send({"status":"user not found"})
    }
  })
})

module.exports = router;

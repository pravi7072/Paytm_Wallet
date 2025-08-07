import express from 'express';
import db from "@repo/db/client";
const app=express(); 
app.post('/',(req, res) =>{
    const payementInfromation={
        token:req.body.token,
        userId:req.body.userId,
        amount:req.body.amount,
    };
    
})
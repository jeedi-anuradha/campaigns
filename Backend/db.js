const { Database } = require('sqlite3')

const sqlite3=require('sqlite3').verbose()

const db=new sqlite3.Database('./campaigns.db',(err)=>{
    if(err){
        console.log('error while connecting',err.message)
    }
    else{
        console.log('connected sqlite database')
    }
});
module.exports=db


const mongoose = require('mongoose');
const Chat=require("./models/chat.js");

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main()
    .then(()=>{
        console.log("connection successful");
    })
    .catch((err)=>{
        console.log(err);
    })

let allChats=[
    {
        from:"shivam",
        to:"rudhransh",
        msg:"Khane Chal",
        created_at:new Date
    },
    {
        from:"ayush",
        to:"pundhir",
        msg:"Start working on Projects",
        created_at:new Date 
    },
    {
        from:"prashant",
        to:"ramesh",
        msg:"Lets play football",
        created_at:new Date
    }
];

Chat.insertMany(allChats);




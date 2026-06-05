const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const chatSchema = require("./models/chat.js");
const Chat = require("./models/chat.js");
const methodOverride = require('method-override');
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride('_method'))

main()
    .then(()=>{
        console.log("connection with DB is successful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/practice');
}

app.listen(8080, ()=>{
    console.log(`listening on port 8080`);
})

app.get("/", (req, res)=>{
    res.send("home directory is working");
})

app.get("/chats", async (req, res)=>{
    let allChats = await Chat.find({});
    res.render("chats.ejs", {allChats});
})

app.get("/chats/new", (req, res)=>{
    res.render("newChat.ejs");
})

app.post("/chats", (req, res)=>{
    let {from, to, mssg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        mssg: mssg,
        created_at: new Date()
    })
    console.log(newChat);
    newChat.save()
        .then((res)=>console.log(res))  //in place of async await, we can write
        .catch((err)=>console.log(err));// .then() .catch() also (they're the same)
    res.redirect("/chats");
})

app.get("/chats/:id/edit", async (req, res)=>{
    let {id} = req.params;
    console.log(id);
    let chat = await Chat.findById(id);
    res.render("editChat.ejs", {chat});
})

app.put("/chats/:id", async (req, res)=>{
    let {id} = req.params;
    let {mssg: newMssg} = req.body;
    let newChat = await Chat.findByIdAndUpdate(id, {mssg : newMssg}, {runValidators: true, returnDocument: "after"});
    console.log(newChat);
    res.redirect("/chats");
})


app.delete("/chats/:id", async (req, res)=>{
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})

app.use((req, res)=>{
    res.send("invalid route");
})
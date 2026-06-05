const mongoose = require("mongoose");
const chatSchema = require("./models/chat.js");
const Chat = require("./models/chat.js");

main()
    .then(()=>{
        console.log("connection with DB is succesful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/practice');
}

let allChats = [
  { from: "neha", to: "preeti", mssg: "send me notes for the exam", created_at: new Date() },
  { from: "rohit", to: "mohit", mssg: "teach me JS callbacks", created_at: new Date() },
  { from: "amit", to: "sumit", mssg: "all the best!", created_at: new Date() },
  { from: "rahul", to: "kiran", mssg: "are we still on for tomorrow?", created_at: new Date() },
  { from: "priya", to: "anjali", mssg: "can you review my pull request?", created_at: new Date() },
  { from: "vikram", to: "aakash", mssg: "the server is down again", created_at: new Date() },
  { from: "sneha", to: "pooja", mssg: "let's meet at 5 PM", created_at: new Date() },
  { from: "deepak", to: "rahul", mssg: "did you get the email?", created_at: new Date() },
  { from: "kiran", to: "amit", mssg: "I need help with the database schema", created_at: new Date() },
  { from: "anjali", to: "neha", mssg: "congratulations on the new job!", created_at: new Date() },
  { from: "mohit", to: "vikram", mssg: "I fixed the frontend issue", created_at: new Date() },
  { from: "sumit", to: "deepak", mssg: "what is the status of the API?", created_at: new Date() },
  { from: "aakash", to: "sneha", mssg: "please send the design assets", created_at: new Date() },
  { from: "pooja", to: "priya", mssg: "the client approved the layout", created_at: new Date() },
  { from: "neha", to: "rohit", mssg: "do we have a meeting today?", created_at: new Date() },
  { from: "preeti", to: "amit", mssg: "I am running late", created_at: new Date() },
  { from: "rohit", to: "rahul", mssg: "check out this new framework", created_at: new Date() },
  { from: "amit", to: "anjali", mssg: "can we reschedule?", created_at: new Date() },
  { from: "rahul", to: "vikram", mssg: "pushing the code now", created_at: new Date() },
  { from: "priya", to: "sneha", mssg: "thanks for the help", created_at: new Date() },
  { from: "vikram", to: "deepak", mssg: "error on line 42", created_at: new Date() },
  { from: "sneha", to: "kiran", mssg: "lunch is ready", created_at: new Date() },
  { from: "deepak", to: "mohit", mssg: "don't forget the daily standup", created_at: new Date() },
  { from: "kiran", to: "sumit", mssg: "I updated the documentation", created_at: new Date() },
  { from: "anjali", to: "aakash", mssg: "looks good to me", created_at: new Date() },
  { from: "mohit", to: "pooja", mssg: "deploying to production", created_at: new Date() },
  { from: "sumit", to: "neha", mssg: "what are the next steps?", created_at: new Date() },
  { from: "aakash", to: "preeti", mssg: "I will take a look", created_at: new Date() },
  { from: "pooja", to: "rohit", mssg: "tests are passing", created_at: new Date() },
  { from: "neha", to: "amit", mssg: "where is the repository link?", created_at: new Date() },
  { from: "preeti", to: "rahul", mssg: "I am taking the day off", created_at: new Date() },
  { from: "rohit", to: "priya", mssg: "can you test this feature?", created_at: new Date() },
  { from: "amit", to: "vikram", mssg: "I found a typo", created_at: new Date() },
  { from: "rahul", to: "sneha", mssg: "let's discuss this on a call", created_at: new Date() },
  { from: "priya", to: "deepak", mssg: "the query is running slow", created_at: new Date() },
  { from: "vikram", to: "kiran", mssg: "I added an index", created_at: new Date() },
  { from: "sneha", to: "anjali", mssg: "did you check the logs?", created_at: new Date() },
  { from: "deepak", to: "mohit", mssg: "restarting the server", created_at: new Date() },
  { from: "kiran", to: "sumit", mssg: "clear your cache", created_at: new Date() },
  { from: "anjali", to: "aakash", mssg: "it works on my machine", created_at: new Date() },
  { from: "mohit", to: "pooja", mssg: "we need more unit tests", created_at: new Date() },
  { from: "sumit", to: "neha", mssg: "the pipeline failed", created_at: new Date() },
  { from: "aakash", to: "preeti", mssg: "fixing the build", created_at: new Date() },
  { from: "pooja", to: "rohit", mssg: "build successful", created_at: new Date() },
  { from: "neha", to: "amit", mssg: "let's merge the branch", created_at: new Date() },
  { from: "preeti", to: "rahul", mssg: "I am getting a 404 error", created_at: new Date() },
  { from: "rohit", to: "priya", mssg: "the endpoint changed", created_at: new Date() },
  { from: "amit", to: "vikram", mssg: "update the API keys", created_at: new Date() },
  { from: "rahul", to: "sneha", mssg: "ready for release", created_at: new Date() },
  { from: "priya", to: "deepak", mssg: "great job everyone", created_at: new Date() }
];

Chat.insertMany(allChats);
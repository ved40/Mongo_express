const mongoose = require("mongoose");
const Chat = require("./models/chat")

main()
    .then(() => {
        console.log("connection successful")
    })
    .catch((err) => {
        console.log(err)
    });

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "Shikamaru",
        to: "everyone",
        msg: "life's such a drag",
        created_at: new Date()
    },
    {
        from: "rohit",
        to: "mohit",
        msg: "teach me JS callbacks",
        created_at: new Date()
    },
    {
        from: "amit",
        to: "sumit",
        msg: "all the best",
        created_at: new Date(),
    },
    {
        from: "someone",
        to: "no_one",
        msg: "something",
        created_at: new Date()
    },
    {
        from: "tony stark",
        to: "peter",
        msg: "I am Iron man",
        created_at: new Date()
    }
]

Chat.insertMany(allChats)


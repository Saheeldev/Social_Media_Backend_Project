const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    image:String,
    caption:String,
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
})

const postModel = mongooose.model("post", postSchema)

module.exports = postModel;
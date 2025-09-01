import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please add a title"],
            trim: true,
            maxlength: [100, "Title cannot be more than 100 characters"]
        },
        description: {
            type: String,
            required: [true, "Please add a description"],
            trim: true,
            maxlength: [500, "Description cannot be more than 500 characters"]
        },
    },
);

export default mongoose.models.Post || mongoose.model("Post", postSchema);


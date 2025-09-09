import Post from "@/models/Post";
import connectDB
 from "@/utils/connectDb";
import { NextResponse } from "next/server";

// GET - Fetching a Single Post
export async function GET(req, { params }) {
    const { id } = params;
    await connectDB();
    try {
        const post = await Post.findById(id);
        return new NextResponse(JSON.stringify({ post }), { status: 200 });
    } catch (error) {
        return new NextResponse(JSON.stringify({ error: "Error in Fetching Post" }), { status: 500 });
    }
}

// PUT - Updating a Single Post
export async function PUT(req, { params }) {
    const { id } = await params;
    await connectDB();
    const data = await req.json();
    try {
        const post = await Post.findByIdAndUpdate(id, data, { new: true });
        return new NextResponse(JSON.stringify({ post }), { status: 200 });
    } catch (error) {
        return new NextResponse(JSON.stringify({ error: "Error in Updating Post" }), { status: 500 });
    }
}

// DELETE - Deleting a Single Post
export async function DELETE(req, { params }) {
    const { id } = await params;
    await connectDB();
    try {
        await Post.findByIdAndDelete(id);
        return new NextResponse(JSON.stringify({ message: "Post Deleted Successfully" }), { status: 200 });
    } catch (error) {
        return new NextResponse(JSON.stringify({ error: "Error in Deleting Post" }), { status: 500 });
    }
}
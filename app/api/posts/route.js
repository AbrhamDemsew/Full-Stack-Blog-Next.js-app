import Post from "@/models/Post";
import connectDB
 from "@/utils/connectDb";
import { NextResponse } from "next/server";

// POST-Creating Posts

export async function POST(req){
    
    await connectDB();
    const data = await req.json();
    
    try {
        const post = await Post.create(data);
        return new NextResponse(JSON.stringify({post}), {status: 201});
    } catch (error) {
        return new NextResponse(JSON.stringify({error: "Error in Creating Post"}), {status: 500});
     }
}

// Get - Fetching Posts

export async function GET(){
    await connectDB();

    try {
        const posts = await Post.find({});
        return new NextResponse(JSON.stringify({posts}), {status: 200});
    } catch (error) {
        return new NextResponse(JSON.stringify({error: "Error in Fetching Posts"}), {status: 500});
    }
}
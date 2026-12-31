import {NextRequest, NextResponse} from 'next/server'
import connectDB from "@/lib/mongodb";
import {Entry} from "@/database";

export async function GET() {
    try {
        await connectDB();

        const entries = await Event.find().sort({ createdAt: -1 });

        return NextResponse.json({message: "Entries fetches successfully", entries}, {status: 200})
    } catch (error) {
        return NextResponse.json({message: "Entries fetching failed", error: error}, {status: 500})
    }
}
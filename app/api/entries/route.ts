import {NextRequest, NextResponse} from 'next/server'
import connectDB from "@/lib/mongodb";
import {Entry} from "@/database";

export async function GET() {
    try {
        await connectDB();

        const rawEntries = await Entry.collection.find({}).toArray();

        console.log("Database:", Entry.db.name);
        console.log("Collection:", Entry.collection.name);
        console.log("Raw documents:", rawEntries.length);
        console.log("First document:", rawEntries[0]);

        const entries = await Entry.find().sort({ createdAt: -1 });

        return NextResponse.json({
            rawCount: rawEntries.length,
            mongooseCount: entries.length,
            entries
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error }, { status: 500 });
    }
}
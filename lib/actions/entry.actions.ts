'use server';

import connectDB from "@/lib/mongodb";
import {Entry} from "@/database";

export const getEntryByID = async(id: number) => {
    try {
        await connectDB();

    }
}
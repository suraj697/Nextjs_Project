import { connectToDatabase} from "@/lib/db";
import video from "@/models/Vedio";
import { League_Spartan } from "next/font/google";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import type { IVedio } from "@/models/Vedio";

export async function GET() {
    try {
        await connectToDatabase()
        const videos = await video.find({}).sort({ createdAt: -1 }).lean();

        if (!videos || videos.length === 0) {
            return NextResponse.json([], {status: 200});
        }

        return NextResponse.json(videos)

    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch videos" },
            { status: 500 }
        )

}
}

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401}
                
            );
        }

        await connectToDatabase()
        
        const requestBody: IVedio = await request.json();
if (!requestBody.title || !requestBody.description || !requestBody.VideoUrl || !requestBody.thumbnailUrl) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const videoData = {
            ...requestBody,
            controls: requestBody.controls ?? true,
            transformation: {
                height: 1920,
                width: 1080,
                quality: requestBody.transformation?.quality ?? 100
            },
        };
        
        const newVideo = await video.create(videoData);
        return NextResponse.json(newVideo);

    } catch (error) {
        return NextResponse.json(
            { error: "Failed to create video" },
            { status: 500 }
        )
    }
}
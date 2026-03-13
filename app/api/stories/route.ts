import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/stories — public: returns only approved stories
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 9;
    const skip = (page - 1) * limit;

    const [stories, total] = await Promise.all([
        prisma.story.findMany({
            where: { status: "approved" },
            include: { author: { select: { name: true, image: true } } },
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.story.count({ where: { status: "approved" } }),
    ]);

    return NextResponse.json({ stories, total, page, pages: Math.ceil(total / limit) });
}

// POST /api/stories — authenticated users can submit stories (status: pending)
export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, tagline, hashtags, content, photos } = body;

    if (!title || !tagline || !content) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const story = await prisma.story.create({
        data: {
            title,
            tagline,
            hashtags: hashtags || [],
            content,
            photos: photos || [],
            authorId: session.user.id,
            status: "pending",
        },
    });

    return NextResponse.json(story, { status: 201 });
}

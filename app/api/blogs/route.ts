import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/blogs — public: returns all blog posts
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 9;
    const skip = (page - 1) * limit;

    const [blogs, total] = await Promise.all([
        prisma.blog.findMany({
            include: { author: { select: { name: true, image: true } } },
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.blog.count(),
    ]);

    return NextResponse.json({ blogs, total, page, pages: Math.ceil(total / limit) });
}

// POST /api/blogs — admin only
export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { title, content, coverImage, tags } = await req.json();
    if (!title || !content) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const blog = await prisma.blog.create({
        data: {
            title,
            content,
            coverImage: coverImage || null,
            tags: tags || [],
            authorId: session.user.id,
        },
    });

    return NextResponse.json(blog, { status: 201 });
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/stories/[storyId] — returns a single approved story (or any story for admins)
export async function GET(req: Request, { params }: { params: { storyId: string } }) {
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === "admin";

    const story = await prisma.story.findUnique({
        where: { id: params.storyId },
        include: { author: { select: { name: true, image: true } } },
    });

    if (!story) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (story.status !== "approved" && !isAdmin) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(story);
}

// PATCH /api/stories/[storyId] — admin: approve or reject
export async function PATCH(req: Request, { params }: { params: { storyId: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { status } = await req.json();
    if (!["approved", "rejected"].includes(status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const story = await prisma.story.update({
        where: { id: params.storyId },
        data: { status },
    });

    return NextResponse.json(story);
}

// DELETE /api/stories/[storyId] — admin only
export async function DELETE(req: Request, { params }: { params: { storyId: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await prisma.story.delete({ where: { id: params.storyId } });
    return NextResponse.json({ message: "Deleted" });
}

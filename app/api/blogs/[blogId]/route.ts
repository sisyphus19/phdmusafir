import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { blogId: string } }) {
    const blog = await prisma.blog.findUnique({
        where: { id: params.blogId },
        include: { author: { select: { name: true, image: true } } },
    });
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(blog);
}

export async function DELETE(req: Request, { params }: { params: { blogId: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    await prisma.blog.delete({ where: { id: params.blogId } });
    return NextResponse.json({ message: "Deleted" });
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/locations — public
export async function GET() {
    const locations = await prisma.location.findMany({
        orderBy: { name: "asc" },
    });
    return NextResponse.json(locations);
}

// POST /api/locations — admin only
export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { name, coverImage, description } = await req.json();
    if (!name) {
        return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const location = await prisma.location.create({
        data: { name, coverImage: coverImage || null, description: description || null },
    });

    return NextResponse.json(location, { status: 201 });
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/locations/[locationId]/places?category=picnic
export async function GET(req: Request, { params }: { params: { locationId: string } }) {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const places = await prisma.place.findMany({
        where: {
            locationId: params.locationId,
            ...(category ? { category } : {}),
        },
        orderBy: { orderIndex: "asc" },
    });

    return NextResponse.json(places);
}

// POST /api/locations/[locationId]/places — admin only
export async function POST(req: Request, { params }: { params: { locationId: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { name, category, photo, content, orderIndex } = await req.json();
    if (!name || !category || !content) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Get the highest orderIndex in this category to assign next
    const maxOrder = await prisma.place.aggregate({
        where: { locationId: params.locationId, category },
        _max: { orderIndex: true },
    });

    const place = await prisma.place.create({
        data: {
            locationId: params.locationId,
            name,
            category,
            photo: photo || null,
            content,
            orderIndex: orderIndex ?? (maxOrder._max.orderIndex ?? -1) + 1,
        },
    });

    return NextResponse.json(place, { status: 201 });
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

/**
 * POST /api/locations/by-slug/[slug]/places
 * Used by the Add Place form to resolve location slug to ID and save the place.
 */
export async function POST(req: Request, { params }: { params: { slug: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { name, category, photo, content } = await req.json();
    if (!name || !category || !content) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Resolve location by slug
    const locations = await prisma.location.findMany();
    const location = locations.find(
        (l: { id: string; name: string }) => l.name.toLowerCase().replace(/\s+/g, "-") === params.slug
    );
    if (!location) return NextResponse.json({ error: "Location not found" }, { status: 404 });

    const maxOrder = await prisma.place.aggregate({
        where: { locationId: location.id, category },
        _max: { orderIndex: true },
    });

    const place = await prisma.place.create({
        data: {
            locationId: location.id,
            name,
            category,
            photo: photo || null,
            content,
            orderIndex: (maxOrder._max.orderIndex ?? -1) + 1,
        },
    });

    return NextResponse.json(place, { status: 201 });
}

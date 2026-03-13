import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// PATCH /api/locations/[locationId]/places/reorder
// Body: { orderedIds: string[] } — array of place IDs in the new order
export async function PATCH(req: Request, { params }: { params: { locationId: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { orderedIds } = await req.json();
    if (!Array.isArray(orderedIds)) {
        return NextResponse.json({ error: "orderedIds must be an array" }, { status: 400 });
    }

    // Update each place's orderIndex based on its position in the ordered array
    await Promise.all(
        orderedIds.map((id: string, index: number) =>
            prisma.place.update({
                where: { id },
                data: { orderIndex: index },
            })
        )
    );

    return NextResponse.json({ message: "Reordered successfully" });
}

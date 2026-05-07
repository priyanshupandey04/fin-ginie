import { prisma } from "@/lib/prisma";
import { getServerSession, Session } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/authStuff";

export async function GET(req: NextRequest) {
  const session: Session | null = await getServerSession(authOptions as any);

  if (!session || !session.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const planId = req.nextUrl.searchParams.get("planId");

  if (!planId) {
    return NextResponse.json(
      { message: "Plan ID is required" },
      { status: 400 },
    );
  }
  console.log("planId = ", planId);
  try {
    const plan = await prisma.plan.findUnique({
      where: {
        id: parseInt(planId),
      },
      include: {
        versions: true,
      },
    });

    if (!plan) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 });
    }

    console.log("plan = ", plan);
    return NextResponse.json({
        message: "Success",
        plan: plan,
        status: 200,
    });
    
  } catch (err: any) {
    console.error("API Error:", err);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

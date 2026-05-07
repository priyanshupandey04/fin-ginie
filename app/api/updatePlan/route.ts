import { getServerSession, Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { authOptions } from "../auth/[...nextauth]/authStuff";

const planSchema = z.object({
  monthlyInvestment: z.coerce
    .number()
    .min(500, "Min investment is 500")
    .max(100000, "Max investment is 1,00,000"),
  riskScore: z.coerce.number().min(1).max(10),
  goalDescription: z.string().optional(),
  planId: z.coerce.number(),
  income: z.coerce.number().optional(),
  startDate: z.coerce.date().optional(),
});

export async function POST(req: Request) {
  // 2. Check Session
  const session: Session | null = await getServerSession(authOptions as any);

  if (!session || !session.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 3. Parse & Validate Body
  const body = await req.json();
  console.log("body = ", body);
  const parsed = await planSchema.safeParseAsync(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0].message },
      { status: 422 },
    );
  }

  if (body.startDate == null) {
    parsed.data.startDate = undefined;
  }

  console.log("parsed data = ", parsed.data);

  const {
    monthlyInvestment,
    riskScore,
    goalDescription,
    planId,
    income,
    startDate,
  } = parsed.data;

  try {
    let plan = await prisma.plan.findUnique({
      where: {
        id: planId,
      },
      include: {
        versions: true,
      },
    });
    if (!plan) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 });
    }
    console.log("plan = ", plan);
    console.log(
      "startDate = ",
      startDate,
      "plan.endDate = ",
      plan.endDate,
      "compaser = ",
      startDate! > plan.endDate,
    );
    if (plan.endDate < startDate!) {
      console.log("Start date cannot be before end date");
      return NextResponse.json(
        { message: "Start date cannot be before end date" },
        { status: 400 },
      );
    }

    const lastVersion = plan.versions.find(
      (v) => v.id === plan?.lastPlanVersionId,
    );
    console.log(
      ".......................................... startDateLastVersion = ",
      lastVersion,
    );

    if (lastVersion && lastVersion.startDate > startDate!) {
      console.log("Start date cannot be before last version start date");
      return NextResponse.json(
        { message: "Start date cannot be before last version start date" },
        { status: 400 },
      );
    }

    const updateLastVersionEndDate = await prisma.planVersion.update({
      where: {
        id: plan.lastPlanVersionId!,
      },
      data: {
        endDate: new Date(),
      },
    });
    console.log("updateLastVersionEndDate = ", updateLastVersionEndDate);

    const createNewVersion = await prisma.planVersion.create({
      data: {
        startDate: startDate || new Date(),
        endDate: plan.endDate,
        age: updateLastVersionEndDate.age,
        income: income,
        notes: goalDescription,
        monthlyInvestment: monthlyInvestment,
        riskScore: riskScore,
        planId: planId,
      },
      include: {
        plan: true,
      },
    });

    console.log("createNewVersion = ", createNewVersion);

    plan = await prisma.plan.update({
      where: {
        id: planId,
      },
      data: {
        lastPlanVersionId: createNewVersion.id,
      },
      include: {
        versions: true,
      },
    });

    console.log("plan = ", plan);
    return NextResponse.json({
      success: true,
      message: "Plan Updated Successfully",
      planId: createNewVersion.planId,
    });
  } catch (error) {
    console.error("UPDATE PLAN ERROR:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

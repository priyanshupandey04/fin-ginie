import React from "react";
import { getServerSession, Session } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/authStuff";
import ShowPlan from "./showPlan";
type Props = {
  params: Promise<{
    planId: string;
  }>;
};

const page = async ({ params }: Props) => {
  const session: Session | null = await getServerSession(authOptions as any);
  if (!session) redirect("/auth/signin");
  console.log("session = ", session);

  const resolvedParams = await params;

  const planId = resolvedParams.planId;

  return (
    <>
      <ShowPlan planId={parseInt(planId)} />
    </>
  );
};

export default page;

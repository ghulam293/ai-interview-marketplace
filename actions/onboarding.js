"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export const completeOnboarding = async (data) => {
  const user = await currentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { role, title, company, yearsExp, bio, categories } = data;

  if (!role || !["INTERVIEWEE", "INTERVIEWER"].includes(role)) {
    throw new Error("Invalid role");
  }

  if (role === "INTERVIEWER") {
    if (!title || !company || !yearsExp || !bio || !categories?.length) {
      throw new Error("Please fill in all required fields");
    }
  }

  try {
    const updateData = {
      role,
    };

    if (role === "INTERVIEWER") {
      updateData.title = title;
      updateData.company = company;
      updateData.yearsExp = parseInt(yearsExp, 10);
      updateData.bio = bio;
      updateData.categories = Array.isArray(categories) ? categories : [];
    }

    await db.user.update({
      where: { clerkUserId: user.id },
      data: updateData,
    });

    return { success: true };
  } catch (error) {
    console.error("Onboarding error:", error);
    throw new Error("Something went wrong. Please try again.");
  }
};

"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

const ADMIN_EMAIL = "itshussain302@gmail.com";

const checkAdminAccess = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  const dbUser = await db.user.findUnique({
    where: { clerkUserId: user.id },
  });

  if (!dbUser || dbUser.email !== ADMIN_EMAIL) {
    throw new Error("Admin access denied");
  }

  return dbUser;
};

export const getAdminStats = async () => {
  await checkAdminAccess();

  try {
    const [totalUsers, interviewers, interviewees, totalBookings, totalPayouts, transactions] = 
      await Promise.all([
        db.user.count(),
        db.user.count({ where: { role: "INTERVIEWER" } }),
        db.user.count({ where: { role: "INTERVIEWEE" } }),
        db.booking.count({ where: { status: "COMPLETED" } }),
        db.payout.findMany({
          select: {
            netAmount: true,
            credits: true,
          },
        }),
        db.creditTransaction.findMany({
          select: {
            amount: true,
            type: true,
          },
        }),
      ]);

    const totalPayoutAmount = totalPayouts.reduce((sum, p) => sum + p.netAmount, 0);
    const totalCreditsEarned = transactions
      .filter((t) => t.type === "BOOKING_EARNING")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalUsers,
      totalInterviewers: interviewers,
      totalInterviewees: interviewees,
      completedBookings: totalBookings,
      totalPayoutAmount,
      totalCreditsEarned,
    };
  } catch (error) {
    console.error("Admin stats error:", error);
    throw error;
  }
};

export const getAdminEarnings = async () => {
  await checkAdminAccess();

  try {
    const transactions = await db.creditTransaction.findMany({
      where: {
        type: "BOOKING_EARNING",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            creditRate: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 100,
    });

    const payouts = await db.payout.findMany({
      include: {
        interviewer: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });

    return {
      recentTransactions: transactions,
      recentPayouts: payouts,
    };
  } catch (error) {
    console.error("Admin earnings error:", error);
    throw error;
  }
};

export const getInterviewersList = async () => {
  await checkAdminAccess();

  try {
    const interviewers = await db.user.findMany({
      where: { role: "INTERVIEWER" },
      select: {
        id: true,
        name: true,
        email: true,
        creditBalance: true,
        creditRate: true,
        title: true,
        company: true,
        createdAt: true,
        bookingsAsInterviewer: {
          where: { status: "COMPLETED" },
          select: { creditsCharged: true },
        },
        transactions: {
          where: { type: "BOOKING_EARNING" },
          select: { amount: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return interviewers.map((interviewer) => ({
      ...interviewer,
      totalEarned: interviewer.transactions.reduce((sum, t) => sum + t.amount, 0),
      completedBookings: interviewer.bookingsAsInterviewer.length,
    }));
  } catch (error) {
    console.error("Get interviewers list error:", error);
    throw error;
  }
};

export const approvePayout = async (payoutId, adminNote = "") => {
  await checkAdminAccess();

  try {
    const payout = await db.payout.update({
      where: { id: payoutId },
      data: {
        status: "PROCESSED",
        adminNote,
        processedAt: new Date(),
        processedBy: "admin",
      },
      include: {
        interviewer: {
          select: { name: true, email: true },
        },
      },
    });

    return payout;
  } catch (error) {
    console.error("Approve payout error:", error);
    throw error;
  }
};

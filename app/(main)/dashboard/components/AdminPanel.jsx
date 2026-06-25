"use client";

import { Card } from "@/components/ui/card";
import { Users, Wallet, TrendingUp, CheckCircle } from "lucide-react";

const StatsSection = ({ stats }) => {
  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-400",
    },
    {
      title: "Interviewers",
      value: stats.totalInterviewers,
      icon: Users,
      color: "text-purple-400",
    },
    {
      title: "Completed Bookings",
      value: stats.completedBookings,
      icon: CheckCircle,
      color: "text-green-400",
    },
    {
      title: "Total Credits Earned",
      value: stats.totalCreditsEarned,
      icon: TrendingUp,
      color: "text-amber-400",
    },
    {
      title: "Total Payouts",
      value: `$${stats.totalPayoutAmount.toFixed(2)}`,
      icon: Wallet,
      color: "text-emerald-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.title}
            className="bg-[#0f0f11] border border-white/10 p-6 hover:border-amber-400/50 transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-stone-600 mb-2">{stat.title}</p>
                <p className="text-2xl font-bold text-white">
                  {typeof stat.value === "number"
                    ? stat.value.toLocaleString()
                    : stat.value}
                </p>
              </div>
              <Icon size={24} className={stat.color} />
            </div>
          </Card>
        );
      })}
    </div>
  );
};

const EarningsSection = ({ earnings }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Recent Transactions */}
      <Card className="bg-[#0f0f11] border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Earnings
        </h3>
        <div className="space-y-4">
          {earnings.recentTransactions.slice(0, 10).map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5"
            >
              <div>
                <p className="text-sm font-medium text-white">
                  {t.user.name}
                </p>
                <p className="text-xs text-stone-600">{t.user.email}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-amber-400">
                  +{t.amount} credits
                </p>
                <p className="text-xs text-stone-600">
                  {new Date(t.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
          {earnings.recentTransactions.length === 0 && (
            <p className="text-stone-600 text-center py-6">No earnings yet</p>
          )}
        </div>
      </Card>

      {/* Recent Payouts */}
      <Card className="bg-[#0f0f11] border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Payouts
        </h3>
        <div className="space-y-4">
          {earnings.recentPayouts.slice(0, 10).map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5"
            >
              <div>
                <p className="text-sm font-medium text-white">
                  {p.interviewer.name}
                </p>
                <p className="text-xs text-stone-600 capitalize">{p.status}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-emerald-400">
                  ${p.netAmount.toFixed(2)}
                </p>
                <p className="text-xs text-stone-600">
                  {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
          {earnings.recentPayouts.length === 0 && (
            <p className="text-stone-600 text-center py-6">No payouts yet</p>
          )}
        </div>
      </Card>
    </div>
  );
};

const InterviewersSection = ({ interviewers }) => {
  return (
    <Card className="bg-[#0f0f11] border border-white/10 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        All Interviewers ({interviewers.length})
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-xs font-semibold text-stone-600">
                Name
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-stone-600">
                Email
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-stone-600">
                Completed
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-stone-600">
                Total Earned
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-stone-600">
                Balance
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-stone-600">
                Rate
              </th>
            </tr>
          </thead>
          <tbody>
            {interviewers.map((interviewer) => (
              <tr
                key={interviewer.id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-3 px-4 text-sm text-white">
                  {interviewer.name}
                </td>
                <td className="py-3 px-4 text-sm text-stone-400">
                  {interviewer.email}
                </td>
                <td className="py-3 px-4 text-sm text-right text-white">
                  {interviewer.completedBookings}
                </td>
                <td className="py-3 px-4 text-sm text-right font-semibold text-amber-400">
                  {interviewer.totalEarned} credits
                </td>
                <td className="py-3 px-4 text-sm text-right font-semibold text-emerald-400">
                  {interviewer.creditBalance}
                </td>
                <td className="py-3 px-4 text-sm text-right text-stone-400">
                  {interviewer.creditRate}x
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {interviewers.length === 0 && (
          <p className="text-stone-600 text-center py-8">No interviewers found</p>
        )}
      </div>
    </Card>
  );
};

export default {
  StatsSection,
  EarningsSection,
  InterviewersSection,
};

"use client";

import React, { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Expense } from "@/types/expense";
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from "date-fns";

interface ExpenseChartsProps {
  expenses: Expense[];
}

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884D8",
  "#82CA9D",
  "#FFC658",
  "#FF7C7C",
];

export const ExpenseCharts: React.FC<ExpenseChartsProps> = ({ expenses }) => {
  const [selectedMonthRange, setSelectedMonthRange] = useState(6);

  const monthlyData = useMemo(() => {
    if (expenses.length === 0) return [];

    const now = new Date();
    const startDate = startOfMonth(subMonths(now, selectedMonthRange - 1));
    const endDate = endOfMonth(now);
    const months = eachMonthOfInterval({ start: startDate, end: endDate });

    return months.map((month) => {
      const monthExpenses = expenses.filter((exp) => {
        const expDate = new Date(exp.date);
        return (
          expDate >= startOfMonth(month) && expDate <= endOfMonth(month)
        );
      });

      const total = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

      return {
        month: format(month, "MMM yyyy"),
        total: parseFloat(total.toFixed(2)),
        count: monthExpenses.length,
      };
    });
  }, [expenses, selectedMonthRange]);

  const categoryData = useMemo(() => {
    const categoryMap = new Map<string, number>();

    expenses.forEach((exp) => {
      const current = categoryMap.get(exp.category) || 0;
      categoryMap.set(exp.category, current + exp.amount);
    });

    return Array.from(categoryMap.entries())
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
      }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  const totalSpending = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const monthlyAverage =
    monthlyData.length > 0
      ? monthlyData.reduce((sum, m) => sum + m.total, 0) / monthlyData.length
      : 0;

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-lg">
          No expenses to display. Create some expenses to see charts!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-blue-600 mb-1">
            Total Spending
          </h3>
          <p className="text-3xl font-bold text-blue-900">
            ${totalSpending.toFixed(2)}
          </p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-green-600 mb-1">
            Monthly Average
          </h3>
          <p className="text-3xl font-bold text-green-900">
            ${monthlyAverage.toFixed(2)}
          </p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-purple-600 mb-1">
            Total Expenses
          </h3>
          <p className="text-3xl font-bold text-purple-900">
            {expenses.length}
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">
            Monthly Spending Trend
          </h3>
          <select
            value={selectedMonthRange}
            onChange={(e) => setSelectedMonthRange(Number(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value={3}>Last 3 months</option>
            <option value={6}>Last 6 months</option>
            <option value={12}>Last 12 months</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#0088FE"
              strokeWidth={2}
              name="Total Spending"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Spending by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Category Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Bar dataKey="value" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

"use client";

import { CheckCircle, Clock, XCircle, Ban, ShoppingBag } from "lucide-react";

interface OrderTimelineProps {
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  deliveryDate: string;
}

export default function OrderTimeline({ status, createdAt, deliveryDate }: OrderTimelineProps) {
  const isTerminalNegative = status === "rejected" || status === "cancelled";

  const steps = [
    {
      label: "Order Placed",
      description: `Placed on ${new Date(createdAt).toLocaleDateString()}`,
      completed: true,
      icon: ShoppingBag,
      color: "bg-green-500 text-white",
    },
    {
      label: "Awaiting Vendor Review",
      description: status === "pending" ? "Waiting for restaurant confirmation" : "Reviewed by restaurant",
      completed: true,
      active: status === "pending",
      icon: Clock,
      color: status === "pending" ? "bg-yellow-500 text-white" : "bg-green-500 text-white",
    },
    {
      label:
        status === "accepted"
          ? "Order Accepted"
          : status === "rejected"
          ? "Order Rejected"
          : status === "cancelled"
          ? "Order Cancelled"
          : "Confirmation",
      description:
        status === "accepted"
          ? `Scheduled for delivery on ${new Date(deliveryDate).toLocaleDateString()}`
          : status === "rejected"
          ? "The restaurant could not fulfill this order"
          : status === "cancelled"
          ? "Cancelled by customer"
          : "Pending confirmation",
      completed: status !== "pending",
      icon: status === "accepted" ? CheckCircle : status === "rejected" ? XCircle : status === "cancelled" ? Ban : CheckCircle,
      color:
        status === "accepted"
          ? "bg-green-500 text-white"
          : isTerminalNegative
          ? "bg-red-500 text-white"
          : "bg-stone-200 dark:bg-stone-700 text-stone-400",
    },
  ];

  return (
    <div className="py-4">
      <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-6">Order Status Timeline</h3>
      <div className="space-y-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;
          return (
            <div key={step.label} className="relative flex items-start gap-4">
              {!isLast && (
                <div
                  className={`absolute left-5 top-10 w-0.5 h-10 ${
                    step.completed && steps[index + 1].completed
                      ? "bg-green-400"
                      : "bg-stone-200 dark:bg-stone-700"
                  }`}
                />
              )}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${step.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-stone-900 dark:text-white text-sm">{step.label}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

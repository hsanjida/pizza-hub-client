"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Store } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Order } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";
import OrderTimeline from "@/components/orders/OrderTimeline";

function OrderDetailsContent() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/orders/${params.id}`)
      .then(({ data }) => {
        if (data.success) setOrder(data.order);
      })
      .catch(() => toast.error("Failed to load order details"))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin h-10 w-10 border-4 border-red-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20">
        <p className="text-stone-500 mb-4">Order not found</p>
        <Link href="/dashboard/customer/orders" className="text-red-600 font-medium">← Back to Orders</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <Link href="/dashboard/customer/orders" className="inline-flex items-center text-sm text-stone-500 hover:text-red-600 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to My Orders
      </Link>

      <div className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700 p-6 space-y-6">
        <div className="flex items-center gap-4 border-b border-stone-100 dark:border-stone-700 pb-6">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-700 flex-shrink-0">
            {order.itemId?.images?.[0] ? (
              <img src={order.itemId.images[0]} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="flex items-center justify-center h-full text-3xl">🍕</span>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 dark:text-white">{order.itemId?.itemName}</h1>
            <p className="text-red-600 font-bold text-lg">{formatPrice(order.itemId?.price || 0)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
            <Store className="h-4 w-4 text-red-500" />
            <span>Vendor: {order.vendorId?.businessName || order.vendorId?.name}</span>
          </div>
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
            <Calendar className="h-4 w-4 text-red-500" />
            <span>Delivery Date: {formatDate(order.deliveryDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300 md:col-span-2">
            <MapPin className="h-4 w-4 text-red-500" />
            <span>Address: {order.deliveryAddress}</span>
          </div>
          {order.message && (
            <div className="md:col-span-2 p-3 bg-stone-50 dark:bg-stone-700/50 rounded-lg text-stone-600 dark:text-stone-300">
              Note: {order.message}
            </div>
          )}
        </div>

        <div className="border-t border-stone-100 dark:border-stone-700 pt-4">
          <OrderTimeline status={order.status} createdAt={order.createdAt} deliveryDate={order.deliveryDate} />
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin h-10 w-10 border-4 border-red-600 border-t-transparent rounded-full" />
      </div>
    }>
      <OrderDetailsContent />
    </Suspense>
  );
}

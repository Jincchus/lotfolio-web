'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function PendingOrdersPage() {
  const [orders, setOrders] = useState<unknown[]>([]);

  useEffect(() => {
    const poll = () => api.get<unknown[]>('/orders/pending').then(setOrders).catch(() => {});
    poll();
    const id = setInterval(poll, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold">미체결 주문</h1>
      <pre className="mt-4 text-sm">{JSON.stringify(orders, null, 2)}</pre>
    </main>
  );
}

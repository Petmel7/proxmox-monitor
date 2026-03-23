'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function RefreshButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleRefresh() {
    setLoading(true);
    router.refresh();
    // router.refresh() is fire-and-forget; reset after a short delay
    setTimeout(() => setLoading(false), 800);
  }

  return (
    <button
      onClick={handleRefresh}
      disabled={loading}
      className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {loading ? 'Refreshing…' : 'Refresh'}
    </button>
  );
}

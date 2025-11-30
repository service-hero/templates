'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Dynamically import the report content to avoid SSR issues with Recharts
const ReportContent = dynamic(() => import('./ReportContent'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
    </div>
  ),
});

// Import data if provided (written by the sandbox action)
let reportData: Record<string, unknown> = {};
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  reportData = require('./data.json');
} catch {
  // No data file provided - use empty object
}

export default function Report() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <ReportContent data={reportData} />
    </Suspense>
  );
}


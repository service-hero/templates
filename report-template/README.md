# Report Template

This is a Next.js template for AI-generated reports rendered in Vercel Sandbox.

## Overview

This template provides:
- Next.js 14 with App Router
- Recharts for data visualization
- Tailwind CSS for styling
- Print-friendly CSS for PDF export

## How It Works

1. The Vercel Sandbox clones this repository
2. The sandbox action writes the AI-generated React component to `src/components/ReportContent.tsx`
3. Report data is written to `src/components/data.json`
4. The dev server starts and provides a live preview URL
5. After approval, a screenshot is captured for permanent storage

## File Structure

```
src/
├── app/
│   ├── globals.css     # Global styles with print support
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main page (renders Report)
└── components/
    ├── Report.tsx      # Wrapper with dynamic import
    ├── ReportContent.tsx  # AI-generated component (overwritten)
    └── data.json       # Report data (overwritten)
```

## Writing Report Components

Report components should:
- Be a default export function
- Accept a `data` prop
- Use Recharts for charts
- Use Tailwind CSS for styling

### Available Recharts Components

- `BarChart`, `LineChart`, `AreaChart`, `PieChart`
- `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `Legend`
- `ResponsiveContainer` for responsive charts

### Example

```tsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportContent({ data }) {
  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data.chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the report.

## Print / PDF Export

The template includes print-friendly CSS:
- `print-avoid-break` - Prevent page breaks inside element
- `print-page-break` - Force page break before element
- `print-hidden` - Hide element in print view


'use client';
import { useEffect, useState } from 'react';

// Reusable Stat Card Component
const StatCard = ({ targetValue, label }: { targetValue: number; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000; // 1 second animation
    const increment = targetValue / (duration / 16); // 60fps approx

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        setCount(targetValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [targetValue]);

  return (
    <div className="bg-white border  rounded-xs p-8 flex flex-col items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-transform hover:scale-[1.02] duration-300">
      <span className="text-4xl font-bold text-[#244939] dark:text-emerald-700 mb-2">{count}</span>
      <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">
        {label}
      </span>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { value: 10, label: 'Total Friends' },
    { value: 3, label: 'On Track' },
    { value: 6, label: 'Need Attention' },
    { value: 12, label: 'Interactions This Month' },
  ];

  return (
    <section className="w-full py-12 bg-transparent">
      <div className="max-w-5xl mx-auto px-6">
        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} targetValue={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

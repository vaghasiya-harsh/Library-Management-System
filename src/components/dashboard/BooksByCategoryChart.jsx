import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { ChevronDown, Layers, Sparkles } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// Distinctive color palettes matching BookCard & Lumina theme
const CATEGORY_PALETTE = {
  Fiction: {
    color: "#a855f7",
    bar: "from-purple-500 to-indigo-500",
    dot: "bg-purple-500",
    pillBg: "bg-purple-50 dark:bg-purple-950/40",
    text: "text-purple-700 dark:text-purple-300",
  },
  "Computer Science": {
    color: "#06b6d4",
    bar: "from-cyan-500 to-blue-500",
    dot: "bg-cyan-500",
    pillBg: "bg-cyan-50 dark:bg-cyan-950/40",
    text: "text-cyan-700 dark:text-cyan-300",
  },
  Technology: {
    color: "#3b82f6",
    bar: "from-blue-500 to-indigo-500",
    dot: "bg-blue-500",
    pillBg: "bg-blue-50 dark:bg-blue-950/40",
    text: "text-blue-700 dark:text-blue-300",
  },
  Science: {
    color: "#10b981",
    bar: "from-emerald-500 to-teal-500",
    dot: "bg-emerald-500",
    pillBg: "bg-emerald-50 dark:bg-emerald-950/40",
    text: "text-emerald-700 dark:text-emerald-300",
  },
  Philosophy: {
    color: "#f59e0b",
    bar: "from-amber-500 to-orange-500",
    dot: "bg-amber-500",
    pillBg: "bg-amber-50 dark:bg-amber-950/40",
    text: "text-amber-700 dark:text-amber-300",
  },
  History: {
    color: "#f97316",
    bar: "from-orange-500 to-amber-500",
    dot: "bg-orange-500",
    pillBg: "bg-orange-50 dark:bg-orange-950/40",
    text: "text-orange-700 dark:text-orange-300",
  },
  Biography: {
    color: "#f43f5e",
    bar: "from-rose-500 to-pink-500",
    dot: "bg-rose-500",
    pillBg: "bg-rose-50 dark:bg-rose-950/40",
    text: "text-rose-700 dark:text-rose-300",
  },
  Business: {
    color: "#6366f1",
    bar: "from-indigo-500 to-purple-500",
    dot: "bg-indigo-500",
    pillBg: "bg-indigo-50 dark:bg-indigo-950/40",
    text: "text-indigo-700 dark:text-indigo-300",
  },
  Psychology: {
    color: "#d946ef",
    bar: "from-fuchsia-500 to-rose-500",
    dot: "bg-fuchsia-500",
    pillBg: "bg-fuchsia-50 dark:bg-fuchsia-950/40",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
  },
  "Self Help": {
    color: "#14b8a6",
    bar: "from-teal-500 to-cyan-500",
    dot: "bg-teal-500",
    pillBg: "bg-teal-50 dark:bg-teal-950/40",
    text: "text-teal-700 dark:text-teal-300",
  },
};

const DEFAULT_PALETTE = {
  color: "#6366f1",
  bar: "from-indigo-500 to-cyan-500",
  dot: "bg-indigo-500",
  pillBg: "bg-slate-50 dark:bg-slate-800/40",
  text: "text-slate-700 dark:text-slate-300",
};

// Compact format for X-axis labels to prevent any collisions or overlapping on mobile/laptop
const formatXAxisLabel = (value) => {
  const shortMap = {
    "Computer Science": "Comp Sci",
    Philosophy: "Philo",
    Psychology: "Psych",
    Technology: "Tech",
    Biography: "Bio",
    "Self Help": "Self Help",
  };
  if (shortMap[value]) return shortMap[value];
  if (value && value.length > 8) return `${value.slice(0, 7)}…`;
  return value || "";
};

const CustomTooltip = ({ active, payload, totalBooks }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    const categoryName = item.payload.category;
    const count = item.value;
    const percentage = totalBooks > 0 ? Math.round((count / totalBooks) * 100) : 0;
    const palette = CATEGORY_PALETTE[categoryName] || DEFAULT_PALETTE;

    return (
      <div className="rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 animate-in fade-in-50 duration-150">
        <div className="flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${palette.dot}`} />
          <p className="text-xs font-extrabold text-slate-900 dark:text-white">
            {categoryName}
          </p>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {count} {count === 1 ? "book" : "books"}
          </span>
          <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-black text-indigo-700 dark:bg-indigo-950/70 dark:text-cyan-300 border border-indigo-100 dark:border-indigo-900/40">
            {percentage}% of catalog
          </span>
        </div>
      </div>
    );
  }
  return null;
};

const BooksByCategoryChart = ({ books = [] }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [showAll, setShowAll] = useState(false);

  const totalBooks = books.length;

  const categoryData = useMemo(() => {
    const groups = books.reduce((acc, book) => {
      const category = book.category || "Uncategorized";
      if (!acc[category]) {
        acc[category] = { category, count: 0 };
      }
      acc[category].count += 1;
      return acc;
    }, {});

    return Object.values(groups)
      .map((item) => ({
        ...item,
        percentage: totalBooks > 0 ? Math.round((item.count / totalBooks) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [books, totalBooks]);

  const maxCount = useMemo(() => {
    return categoryData.length > 0 ? Math.max(...categoryData.map((c) => c.count)) : 1;
  }, [categoryData]);

  const topCategory = categoryData[0];
  const displayedCategories = showAll ? categoryData : categoryData.slice(0, 6);

  return (
    <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 transition-all">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
            <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white font-display">
              Books by Category
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Genre volume & collection distribution
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/50">
          {categoryData.length} Genres
        </span>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 35 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={isDark ? "#1e293b" : "#f1f5f9"}
            />
            <XAxis
              dataKey="category"
              tickFormatter={formatXAxisLabel}
              tick={{ fontSize: 10, fill: isDark ? "#94a3b8" : "#64748b", fontWeight: 600 }}
              angle={-25}
              textAnchor="end"
              interval={0}
              height={45}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }}
            />
            <Tooltip content={<CustomTooltip totalBooks={totalBooks} />} />
            <Bar
              dataKey="count"
              name="Book Titles"
              radius={[6, 6, 0, 0]}
            >
              {categoryData.map((entry) => {
                const palette = CATEGORY_PALETTE[entry.category] || DEFAULT_PALETTE;
                return <Cell key={entry.category} fill={palette.color} fillOpacity={0.85} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Modern Responsive Category Overview Footer */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-spin-slow" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Category Breakdown Overview
            </h3>
          </div>

          {topCategory && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
              <span className="text-slate-400">Leading:</span>
              <strong className="text-indigo-600 dark:text-cyan-300 font-extrabold">{topCategory.category}</strong>
              <span className="text-[10px] font-bold opacity-80">({topCategory.count} books • {topCategory.percentage}%)</span>
            </div>
          )}
        </div>

        {/* Responsive Grid of Category Overview Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {displayedCategories.map((item) => {
            const palette = CATEGORY_PALETTE[item.category] || DEFAULT_PALETTE;
            return (
              <div
                key={item.category}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 transition-all duration-200 hover:border-indigo-300 hover:bg-white hover:shadow-2xs dark:border-slate-800/80 dark:bg-slate-800/40 dark:hover:border-cyan-500/40 dark:hover:bg-slate-800/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${palette.dot} shadow-2xs`} />
                    <span
                      className="truncate text-xs font-bold text-slate-800 dark:text-slate-200"
                      title={item.category}
                    >
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {item.count}
                    </span>
                    <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-600 shadow-2xs border border-slate-200/70 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300">
                      {item.percentage}%
                    </span>
                  </div>
                </div>

                {/* Micro Share Progress Bar */}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${palette.bar} transition-all duration-500`}
                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle between top 6 and all categories if more than 6 */}
        {categoryData.length > 6 && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-cyan-400 dark:hover:text-cyan-300 transition py-1.5 px-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800/80 active:scale-95"
            >
              <span>
                {showAll
                  ? "Collapse to Top 6 Genres"
                  : `Overview All ${categoryData.length} Genres (+${categoryData.length - 6} more)`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BooksByCategoryChart;

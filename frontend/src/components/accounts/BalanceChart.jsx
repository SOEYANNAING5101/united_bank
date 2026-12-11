import {
  ResponsiveContainer,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Area,
  Tooltip,
} from "recharts";
import { money } from "@/lib/dealDisplay";
import { shortDay } from "@/lib/dates";

const ChartToolTip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  if (p.balance === null) return null;
  return (
    <div className="bg-slate-800 text-white rounded-md px-3 py-2 ">
      <p className="font-semibold text-xs">{shortDay(p.date)}</p>
      <p className="text-xs">
        Balance {money(p.balance)} . net {p.net >= 0 ? "+" : "-"}{" "}
        {money(Math.abs(p.net))}
      </p>
    </div>
  );
};
const BalanceChart = ({ data }) => {
  const lastDay = data[data.length - 1]?.date.slice(8, 10);
  const tickDays = ["01", "05", "10", "15", "20", "25", lastDay];
  const ticks = data
    .map((p) => p.date)
    .filter((d) => tickDays.includes(d.slice(8, 10)));
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          
        >
          <CartesianGrid
            vertical={false}
            stroke="#f3f4f6"
            strokeDasharray="3 4"
          />
          <XAxis
            dataKey="date"
            ticks={ticks}
            interval={0}
            tickFormatter={(d) => Number(d.slice(8, 10))}
            axisLine={{ stroke: "#e5e7eb" }}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            padding={{ left: 8, right: 8 }}
          />
          <YAxis
            orientation="right"
            axisLine={false}
            tickLine={false}
            width={56}
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            tickFormatter={(v) => `$${v.toLocaleString()}`}
          />
          <Tooltip
            content={<ChartToolTip />}
            cursor={{ stroke: "#93c5fd", strokeDasharray: "3 3" }}
          />
          <Area
            type="linear"
            dataKey="balance"
            strokeWidth={2}
            fill="#eff6ff"
            stroke="#1d4ed8"
            activeDot={{
              r: 5,
              fill: "#fff",
              stroke: "#1d4ed8",
              strokeWidth: 2.5,
            }}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
export default BalanceChart;


import { generateYAxis } from '../../lib/utils';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { lusitana } from '../fonts';
import type { Revenue } from '../../lib/definitions';

export default function RevenueChart({
  revenue,
}: {
  revenue: Revenue[];
}) {
  const chartHeight = 350;

  if (!revenue || revenue.length === 0) {
    return (
      <div className="w-full md:col-span-4">
        <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
          Recent Revenue
        </h2>
        <p>No revenue data available.</p>
      </div>
    );
  }

  const { yAxisLabels, topLabel } = generateYAxis(revenue);

  return (
    <div className="w-full md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Recent Revenue
      </h2>

      <div className="rounded-xl bg-gray-50 p-4">
        <div className="grid grid-cols-12 items-end gap-2 rounded-md bg-white p-4 md:gap-4">
          <div
            className="hidden flex-col justify-between text-sm text-gray-400 sm:flex"
            style={{ height: `${chartHeight}px` }}
          >
            {yAxisLabels.map((label) => (
              <p key={label}>{label}</p>
            ))}
          </div>

          {revenue.map((month) => (
            <div
              key={month.month}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-full rounded-md bg-blue-300"
                style={{
                  height: `${
                    topLabel > 0
                      ? (chartHeight / topLabel) * month.revenue
                      : 0
                  }px`,
                }}
              />
              <p className="-rotate-90 text-sm text-gray-500 sm:rotate-0">
                {month.month}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-6 text-sm text-gray-500">
          <CalendarIcon className="h-5 w-5" />
          <span>Last 12 months</span>
        </div>
      </div>
    </div>
  );
}

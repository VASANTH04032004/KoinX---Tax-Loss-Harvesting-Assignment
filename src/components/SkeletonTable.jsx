export default function SkeletonTable() {
  return (
    <div className="space-y-4">
      {/* Table Title Skeleton */}
      <div className="flex items-center justify-between">
        <div className="skeleton h-6 w-24"></div>
      </div>

      {/* Table Container */}
      <div className="bg-[#0f1623] border border-[#1e2a3a] rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr className="bg-[#0a0f1a] border-b border-[#1e2a3a] h-11">
                <th className="pl-[18px] w-12 text-left">
                  <div className="skeleton w-[18px] h-[18px] rounded"></div>
                </th>
                <th className="px-4 text-left">
                  <div className="skeleton h-3 w-16"></div>
                </th>
                <th className="px-4 text-left">
                  <div className="skeleton h-3 w-28"></div>
                </th>
                <th className="px-4 text-right">
                  <div className="skeleton h-3 w-20 ml-auto"></div>
                </th>
                <th className="px-4 text-right">
                  <div className="skeleton h-3 w-20 ml-auto"></div>
                </th>
                <th className="px-4 text-right">
                  <div className="skeleton h-3 w-20 ml-auto"></div>
                </th>
                <th className="px-6 text-right">
                  <div className="skeleton h-3 w-24 ml-auto"></div>
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr 
                  key={i}
                  className="border-b border-[#1e2a3a] last:border-b-0"
                  style={{ height: '64px' }}
                >
                  {/* 1. Checkbox */}
                  <td className="pl-[18px] w-12 text-left">
                    <div className="skeleton w-[18px] h-[18px] rounded mx-auto"></div>
                  </td>

                  {/* 2. Asset */}
                  <td className="px-4 text-left">
                    <div className="flex items-center gap-3">
                      <div className="skeleton w-9 h-9 rounded-full flex-shrink-0"></div>
                      <div>
                        <div className="skeleton h-4 w-12 mb-1"></div>
                        <div className="skeleton h-3 w-20"></div>
                      </div>
                    </div>
                  </td>

                  {/* 3. Holdings / Avg Buy Price */}
                  <td className="px-4 text-left">
                    <div className="skeleton h-3.5 w-24 mb-1"></div>
                    <div className="skeleton h-3 w-16"></div>
                  </td>

                  {/* 4. Current Price */}
                  <td className="px-4 text-right">
                    <div className="skeleton h-3.5 w-16 ml-auto"></div>
                  </td>

                  {/* 5. Short-Term Gain */}
                  <td className="px-4 text-right">
                    <div className="skeleton h-3.5 w-20 ml-auto mb-1"></div>
                    <div className="skeleton h-3 w-16 ml-auto"></div>
                  </td>

                  {/* 6. Long-Term Gain */}
                  <td className="px-4 text-right">
                    <div className="skeleton h-3.5 w-16 ml-auto mb-1"></div>
                    <div className="skeleton h-3 w-16 ml-auto"></div>
                  </td>

                  {/* 7. Amount to Sell */}
                  <td className="px-6 text-right">
                    <div className="skeleton h-4 w-16 ml-auto"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

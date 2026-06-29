export default function SkeletonCard() {
  return (
    <div 
      className="rounded-xl p-6 w-full md:w-[48%] flex-1 flex flex-col justify-between" 
      style={{ background: '#0f1623', border: '1px solid #1e2a3a' }}
    >
      <div>
        {/* Title skeleton */}
        <div className="skeleton h-5 w-32 mb-6"></div>
        
        {/* Column headers skeleton */}
        <div className="grid grid-cols-3 gap-4 text-right mb-4">
          <div></div>
          <div className="skeleton h-3.5 w-16 ml-auto"></div>
          <div className="skeleton h-3.5 w-16 ml-auto"></div>
        </div>

        {/* Row 1: Profits */}
        <div className="grid grid-cols-3 gap-4 py-3 border-b border-t border-[#1e2a3a] mt-2">
          <div className="skeleton h-4 w-16"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
        </div>

        {/* Row 2: Losses */}
        <div className="grid grid-cols-3 gap-4 py-3 border-b border-[#1e2a3a]">
          <div className="skeleton h-4 w-16"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
        </div>

        {/* Row 3: Net Capital Gains */}
        <div className="grid grid-cols-3 gap-4 py-3">
          <div className="skeleton h-4 w-28"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
          <div className="skeleton h-4 w-20 ml-auto"></div>
        </div>
      </div>

      {/* Realised section */}
      <div className="mt-4 pt-4 border-t border-[#1e2a3a]">
        <div className="flex items-center justify-between">
          <div className="skeleton h-4.5 w-40"></div>
          <div className="skeleton h-7 w-28 rounded"></div>
        </div>
      </div>
    </div>
  );
}

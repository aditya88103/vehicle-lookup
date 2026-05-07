const SkeletonLoader = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto animate-pulse">
      {/* Number Plate Skeleton */}
      <div className="mb-6">
        <div className="h-16 bg-gray-200 rounded-lg animate-shimmer"></div>
      </div>

      {/* Details Skeleton */}
      <div className="space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-5 h-5 bg-gray-200 rounded"></div>
            <div className="flex-1">
              <div className="h-3 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Status Badges Skeleton */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-8 w-32 bg-gray-200 rounded-full"></div>
        ))}
      </div>

      {/* Action Buttons Skeleton */}
      <div className="mt-6 flex gap-3">
        <div className="h-10 flex-1 bg-gray-200 rounded-lg"></div>
        <div className="h-10 flex-1 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};

export default SkeletonLoader;

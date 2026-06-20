import React from 'react';

const Skeleton = ({ className = "" }) => {
  return (
    <div className={`relative overflow-hidden bg-gray-200 rounded-lg ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
    </div>
  );
};

export const RestaurantCardSkeleton = () => (
  <div className="bg-white rounded-[15px] overflow-hidden border border-gray-100 shadow-sm">
    <div className="m-2 rounded-xl overflow-hidden">
      <Skeleton className="h-[200px] w-full" />
    </div>
    <div className="p-4 pt-1">
      <div className="flex justify-between mb-2">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-6 w-12 rounded-md" />
      </div>
      <Skeleton className="h-4 w-1/2 mb-4" />
      <div className="pt-3 border-t border-dashed border-gray-100 flex justify-between">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-3 w-1/4" />
      </div>
    </div>
  </div>
);

export const MenuSkeleton = () => (
  <div className="space-y-6">
    {[1, 2, 3, 4].map(i => (
      <div key={i} className="flex justify-between gap-6 p-4 border-b border-gray-100 animate-pulse">
        <div className="flex-1 space-y-3">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="h-24 w-24 rounded-xl" />
      </div>
    ))}
  </div>
);

export const OrderSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
      <Skeleton className="h-8 w-24 rounded-full" />
    </div>
    <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-10 w-32 rounded-lg" />
    </div>
  </div>
);

export default Skeleton;

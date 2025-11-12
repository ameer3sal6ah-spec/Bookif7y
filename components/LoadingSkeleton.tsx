import React from 'react';

const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gray-200 h-48 w-full animate-pulse"></div>
                <div className="p-4">
                    <div className="bg-gray-200 h-6 w-3/4 rounded animate-pulse mb-2"></div>
                    <div className="bg-gray-200 h-4 w-1/2 rounded animate-pulse"></div>
                    <div className="bg-gray-200 h-8 w-1/4 rounded animate-pulse mt-4 ml-auto"></div>
                </div>
            </div>
        ))}
    </div>
);

export default LoadingSkeleton;

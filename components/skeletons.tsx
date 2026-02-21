'use client'

export function SectionSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse ${className}`}>
      <div className="bg-[#F8F5F0] min-h-[400px] md:min-h-[600px]">
        <div className="mx-auto px-6 lg:px-[60px] py-20">
          <div className="h-8 bg-gray-200/50 rounded w-48 mb-6" />
          <div className="h-12 bg-gray-200/50 rounded w-96 max-w-full mb-8" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-200/50 rounded w-full max-w-2xl" />
            <div className="h-4 bg-gray-200/50 rounded w-3/4 max-w-xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function MapSkeleton() {
  return (
    <div className="animate-pulse py-20 md:py-28 mb-20">
      <div className="mx-auto px-6 lg:px-[60px]">
        <div className="h-12 bg-gray-200/50 rounded w-64 mb-12" />
        <div className="w-full max-w-[800px] mx-auto aspect-square bg-gray-200/50 rounded-lg" />
      </div>
    </div>
  )
}

export function FAQSkeleton() {
  return (
    <div className="animate-pulse py-20 md:py-32 bg-white">
      <div className="max-w-[800px] mx-auto px-6 lg:px-[60px]">
        <div className="text-center mb-12">
          <div className="h-4 bg-gray-200/50 rounded w-32 mx-auto mb-4" />
          <div className="h-10 bg-gray-200/50 rounded w-64 mx-auto" />
        </div>
        <div className="space-y-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-6">
              <div className="h-4 bg-gray-200/50 rounded w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CTASkeleton() {
  return (
    <div className="animate-pulse relative min-h-[85vh] bg-gray-300" />
  )
}

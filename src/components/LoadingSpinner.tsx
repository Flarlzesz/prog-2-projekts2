interface LoadingSpinnerProps {
  message?: string
}

export default function LoadingSpinner({ message = 'Ielādē...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="relative w-16 h-16">
        <div className="w-16 h-16 border-4 border-red-200 rounded-full"></div>
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>
      <p className="text-gray-500 font-medium animate-pulse">{message}</p>
    </div>
  )
}

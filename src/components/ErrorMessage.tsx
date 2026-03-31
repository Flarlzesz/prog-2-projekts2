interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="text-6xl">⚠️</div>
      <h3 className="text-xl font-bold text-gray-700">Kļūda</h3>
      <p className="text-gray-500 text-center max-w-sm">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-6 py-2 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-colors"
        >
          Mēģināt vēlreiz
        </button>
      )}
    </div>
  )
}

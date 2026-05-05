import { Loader2 } from 'lucide-react'

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      <p className="mt-3 text-sm text-slate-500 font-medium">{message}</p>
    </div>
  )
}

export default LoadingSpinner
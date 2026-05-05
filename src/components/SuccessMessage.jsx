import { CheckCircle, X } from 'lucide-react'

function SuccessMessage({ message, onClose }) {
  if (!message) return null

  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-start gap-3 animate-fade-in">
      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium text-emerald-800">Success</p>
        <p className="text-sm text-emerald-600 mt-0.5">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-emerald-400 hover:text-emerald-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

export default SuccessMessage
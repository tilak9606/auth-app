import { User, Mail, Shield, Calendar, Clock, RefreshCw, Hash } from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function Dashboard({ user, onRefresh, loading }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const stats = [
    { label: 'Username', value: user?.username || 'N/A', icon: User },
    { label: 'Email', value: user?.email || 'N/A', icon: Mail },
    { label: 'Role', value: user?.role || 'N/A', icon: Shield },
    { label: 'User ID', value: user?._id || user?.id || 'N/A', icon: Hash },
    { label: 'Account Created', value: formatDate(user?.createdAt), icon: Calendar },
    { label: 'Last Updated', value: formatDate(user?.updatedAt), icon: Clock },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-sm text-slate-500 mt-1">Your account details and information</p>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading profile..." />
      ) : (
        <div className="grid gap-4">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{user?.username || 'User'}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 mt-1">
                  {user?.role || 'USER'}
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <stat.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5 break-all">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Raw API Response Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Raw API Response</h3>
            <pre className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto text-xs leading-relaxed">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
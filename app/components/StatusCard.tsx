import type { LucideIcon } from 'lucide-react';

interface StatusCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  variant?: 'green' | 'blue' | 'amber' | 'red' | 'purple';
}

const VARIANTS = {
  green:  { bg: 'bg-green-50',  border: 'border-green-100', icon: 'bg-green-100 text-green-700',  val: 'text-green-700' },
  blue:   { bg: 'bg-blue-50',   border: 'border-blue-100',  icon: 'bg-blue-100 text-blue-700',    val: 'text-blue-700'  },
  amber:  { bg: 'bg-amber-50',  border: 'border-amber-100', icon: 'bg-amber-100 text-amber-700',  val: 'text-amber-700' },
  red:    { bg: 'bg-red-50',    border: 'border-red-100',   icon: 'bg-red-100 text-red-700',      val: 'text-red-700'   },
  purple: { bg: 'bg-purple-50', border: 'border-purple-100',icon: 'bg-purple-100 text-purple-700',val: 'text-purple-700'},
};

export default function StatusCard({ icon: Icon, label, value, sub, variant = 'blue' }: StatusCardProps) {
  const v = VARIANTS[variant];
  return (
    <div className={`${v.bg} ${v.border} border rounded-xl p-4 flex items-start gap-3`}>
      <div className={`${v.icon} p-2 rounded-lg flex-shrink-0`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className={`${v.val} font-bold text-sm mt-0.5 truncate`}>{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

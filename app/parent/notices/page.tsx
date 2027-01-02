'use client';

import { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { getNotifications } from '../../lib/db/notifications';
import type { AdminNotification } from '../../lib/types';

const BORDER: Record<string, string> = {
  Urgent: 'border-l-4 border-red-500',
  High:   'border-l-4 border-amber-500',
  Normal: 'border-l-4 border-blue-500',
};

const BADGE: Record<string, string> = {
  Urgent: 'bg-red-100 text-red-700',
  High:   'bg-amber-100 text-amber-700',
  Normal: 'bg-blue-100 text-blue-700',
};

export default function NoticesPage() {
  const [notices, setNotices] = useState<AdminNotification[]>([]);

  useEffect(() => {
    getNotifications().then(all =>
      setNotices(all.filter(n => n.audience === 'ALL_PARENTS' || n.audience === 'BOTH'))
    );
  }, []);

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <Megaphone className="w-5 h-5 text-blue-700" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800">Notices & Circulars</h1>
          <p className="text-xs text-slate-400">School announcements for parents</p>
        </div>
      </div>

      {notices.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Megaphone className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No notices at the moment.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map(n => (
            <div key={n.id}
              className={`bg-white rounded-xl p-4 shadow-sm ${BORDER[n.priority]}`}>
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <p className="font-semibold text-slate-800 text-sm">{n.title}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${BADGE[n.priority]}`}>
                  {n.priority}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{n.message}</p>
              <p className="text-xs text-slate-400 mt-2">{n.sentAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

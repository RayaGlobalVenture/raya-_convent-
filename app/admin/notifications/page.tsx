'use client';

import { useState, useEffect } from 'react';
import { Bell, Send, CheckCircle, Smartphone, MessageSquare, AlertTriangle } from 'lucide-react';
import { getNotifications, saveNotification } from '../../lib/db/notifications';
import { useSchool } from '../../context/SchoolContext';
import type { AdminNotification, NotificationAudience, NotificationPriority } from '../../lib/types';

const AUDIENCE_LABELS: Record<NotificationAudience, string> = {
  ALL_PARENTS:    'All Parents',
  ALL_TEACHERS:   'All Teachers',
  BOTH:           'Both',
  SPECIFIC_CLASS: 'Specific Class',
};

const PRIORITY_STYLES: Record<NotificationPriority, string> = {
  Normal: 'bg-slate-100 text-slate-700',
  High:   'bg-amber-100 text-amber-700',
  Urgent: 'bg-red-100 text-red-700',
};

const PRIORITY_BORDER: Record<NotificationPriority, string> = {
  Normal: 'border-l-blue-400',
  High:   'border-l-amber-500',
  Urgent: 'border-l-red-500',
};

const AUDIENCE_STYLES: Record<NotificationAudience, string> = {
  ALL_PARENTS:    'bg-blue-100 text-blue-700',
  ALL_TEACHERS:   'bg-purple-100 text-purple-700',
  BOTH:           'bg-teal-100 text-teal-700',
  SPECIFIC_CLASS: 'bg-amber-100 text-amber-700',
};

export default function NotificationsPage() {
  const { school } = useSchool();
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [audience, setAudience] = useState<NotificationAudience>('ALL_PARENTS');
  const [targetClass, setTargetClass] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState<NotificationPriority>('Normal');
  const [toast, setToast] = useState(false);

  useEffect(() => {
    getNotifications(school.id).then(setNotifications);
  }, [school.id]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  function handleSend() {
    if (!title.trim() || !message.trim()) return;
    const now = new Date();
    const sentAt =
      now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
      ', ' +
      now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const newNotif: AdminNotification = {
      id: `notif-${Date.now()}`,
      title: title.trim(),
      message: message.trim(),
      audience,
      targetClass: audience === 'SPECIFIC_CLASS' ? targetClass : undefined,
      priority,
      sentAt,
      status: 'Sent',
    };
    setNotifications(prev => [newNotif, ...prev]);
    saveNotification(newNotif, school.id);
    setTitle('');
    setMessage('');
    setPriority('Normal');
    setAudience('ALL_PARENTS');
    setTargetClass('');
    setToast(true);
  }

  // KPI derived values
  const toParents  = notifications.filter(n => n.audience === 'ALL_PARENTS' || n.audience === 'BOTH').length;
  const urgentCount = notifications.filter(n => n.priority === 'Urgent').length;

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Notifications &amp; Circulars</h1>
        <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · Sister Mary</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-slate-700">{notifications.length}</p>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center justify-center gap-1">
            <MessageSquare className="w-3 h-3" /> Total Sent
          </p>
        </div>
        <div className="bg-white border border-blue-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-700">{toParents}</p>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center justify-center gap-1">
            <Bell className="w-3 h-3 text-blue-500" /> Sent to Parents
          </p>
        </div>
        <div className="bg-white border border-red-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-red-600">{urgentCount}</p>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center justify-center gap-1">
            <AlertTriangle className="w-3 h-3 text-red-500" /> Urgent Alerts
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        {/* Left: Create Form */}
        <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 h-fit">
          <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-600" /> Create New Notification
          </h2>

          {/* Audience chips */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Target Audience</p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(AUDIENCE_LABELS) as NotificationAudience[]).map(a => (
                <button key={a} onClick={() => setAudience(a)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium border transition ${
                    audience === a
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}>
                  {AUDIENCE_LABELS[a]}
                </button>
              ))}
            </div>
          </div>

          {/* Class input if Specific Class */}
          {audience === 'SPECIFIC_CLASS' && (
            <input
              value={targetClass}
              onChange={e => setTargetClass(e.target.value)}
              placeholder="e.g. Class 1-A"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          )}

          {/* Title */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Title</p>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Fee Due Reminder"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Message */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Message</p>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={4}
              placeholder="Type your message here..."
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
            />
          </div>

          {/* Priority */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Priority</p>
            <select
              value={priority}
              onChange={e => setPriority(e.target.value as NotificationPriority)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
            >
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

          <button
            onClick={handleSend}
            disabled={!title.trim() || !message.trim()}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-semibold rounded-lg transition"
          >
            <Send className="w-4 h-4" /> Send Notification
          </button>

          {/* Parent App Preview */}
          {(title || message) && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
              <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <Smartphone className="w-3 h-3" /> Parent App Preview
              </p>
              <div className="bg-white rounded-lg p-2.5 border border-slate-100 shadow-sm space-y-0.5">
                <p className="text-xs font-bold text-slate-800 truncate">{title || 'Notification title…'}</p>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{message || 'Message preview…'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Sent History */}
        <div className="md:col-span-3 space-y-3">
          <h2 className="text-sm font-bold text-slate-700">Sent History</h2>
          {notifications.map(n => (
            <div key={n.id}
              className={`bg-white border border-slate-200 border-l-4 ${PRIORITY_BORDER[n.priority]} rounded-xl p-4 space-y-2`}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-slate-800">{n.title}</p>
                <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full flex-shrink-0">
                  <CheckCircle className="w-3 h-3" /> Sent
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{n.message}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${AUDIENCE_STYLES[n.audience]}`}>
                  {AUDIENCE_LABELS[n.audience]}{n.targetClass ? ` · ${n.targetClass}` : ''}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_STYLES[n.priority]}`}>
                  {n.priority}
                </span>
                <span className="text-xs text-slate-400 ml-auto">{n.sentAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg z-50">
          <CheckCircle className="w-4 h-4" /> Notification sent successfully!
        </div>
      )}
    </div>
  );
}

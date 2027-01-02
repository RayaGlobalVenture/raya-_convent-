'use client';

import { X, Bus, Clock, Phone, User } from 'lucide-react';
import { BUS_ROUTE_DETAIL } from '../lib/dummyData';

interface BusRouteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const b = BUS_ROUTE_DETAIL;

export default function BusRouteModal({ isOpen, onClose }: BusRouteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden">

        {/* Header */}
        <div className="bg-amber-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bus className="w-5 h-5 text-amber-100" />
            <span className="font-bold text-sm">Bus Route Details</span>
          </div>
          <button onClick={onClose} className="text-amber-200 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">

          {/* Live status */}
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
            <p className="text-sm font-semibold text-green-800">Bus is 10 mins away</p>
          </div>

          {/* Route & Stop */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 text-sm">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Route & Stop</p>
            <div className="flex justify-between">
              <span className="text-slate-500">Route</span>
              <span className="font-semibold text-slate-800">{b.routeNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Stop</span>
              <span className="font-semibold text-slate-800">{b.stopName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Bus No.</span>
              <span className="font-semibold text-slate-800">{b.busNo}</span>
            </div>
          </div>

          {/* Timings */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2 text-sm">
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Timings
            </p>
            <div className="flex justify-between">
              <span className="text-slate-500">Morning Pickup</span>
              <span className="font-semibold text-slate-800">{b.pickupTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Afternoon Drop</span>
              <span className="font-semibold text-slate-800">{b.dropTime}</span>
            </div>
          </div>

          {/* Driver & Conductor */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-3 text-sm">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> Staff
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Driver</p>
                <p className="font-semibold text-slate-800">{b.driverName}</p>
              </div>
              <a href={`tel:${b.driverPhone}`}
                className="flex items-center gap-1.5 text-xs text-blue-700 font-medium bg-blue-50 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition">
                <Phone className="w-3 h-3" /> {b.driverPhone}
              </a>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <div>
                <p className="text-xs text-slate-400">Conductor</p>
                <p className="font-semibold text-slate-800">{b.conductorName}</p>
              </div>
              <a href={`tel:${b.conductorPhone}`}
                className="flex items-center gap-1.5 text-xs text-blue-700 font-medium bg-blue-50 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition">
                <Phone className="w-3 h-3" /> {b.conductorPhone}
              </a>
            </div>
          </div>

          <button onClick={onClose}
            className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 rounded-xl transition text-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

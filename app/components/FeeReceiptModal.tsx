'use client';

import { X, Printer, Download, CheckCircle } from 'lucide-react';
import { FEE_RECEIPT_DETAILS } from '../lib/dummyData';

interface FeeReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const r = FEE_RECEIPT_DETAILS;

export default function FeeReceiptModal({ isOpen, onClose }: FeeReceiptModalProps) {
  if (!isOpen) return null;

  function handlePrint() {
    window.print();
  }

  return (
    <>
      {/* Print styles — hides everything except the receipt card */}
      <style>{`
        @media print {
          body > * { display: none !important; }
          .fee-receipt-printable { display: block !important; position: fixed !important; inset: 0 !important; z-index: 9999 !important; background: white !important; padding: 32px !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto no-print" onClick={onClose} />

      {/* Receipt card */}
      <div className="fee-receipt-printable fixed inset-0 flex items-start justify-center z-50 p-4 pointer-events-none overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md my-8 pointer-events-auto" onClick={e => e.stopPropagation()}>

          {/* Modal header bar */}
          <div className="bg-green-800 text-white px-5 py-3 flex items-center justify-between rounded-t-2xl no-print">
            <span className="font-bold text-sm">Fee Receipt</span>
            <button onClick={onClose} className="text-green-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* School Letterhead */}
          <div className="border-b-2 border-green-800 px-6 pt-6 pb-4 text-center">
            <div className="w-14 h-14 bg-green-800 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-2xl font-serif font-bold">S</span>
            </div>
            <h1 className="text-lg font-bold text-green-900 leading-tight">St. Mary&apos;s Convent &amp; Primary School</h1>
            <p className="text-xs text-slate-500 mt-0.5">Sector 12, Dwarka, New Delhi – 110 075</p>
            <p className="text-xs text-slate-500">Ph: 011-2345-6789 &nbsp;|&nbsp; CBSE Aff. No. 2730154</p>
          </div>

          <div className="px-6 py-5 space-y-5">

            {/* Receipt title + meta */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-green-800 uppercase tracking-widest">Fee Receipt</p>
                <p className="text-xs text-slate-500 mt-0.5">Receipt No: <span className="font-semibold text-slate-700">{r.receiptNo}</span></p>
                <p className="text-xs text-slate-500">Date: <span className="font-semibold text-slate-700">{r.paidDate}</span></p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  <CheckCircle className="w-3.5 h-3.5" /> PAID
                </span>
                <p className="text-xs text-slate-400 mt-1">{r.academicYear}</p>
              </div>
            </div>

            {/* Student details */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Student</span>
                <span className="font-semibold text-slate-800">{r.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Class</span>
                <span className="font-semibold text-slate-800">{r.className} &nbsp;|&nbsp; Roll No. {r.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Admission No.</span>
                <span className="font-semibold text-slate-800">{r.admissionNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Parent / Guardian</span>
                <span className="font-semibold text-slate-800">{r.parentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Term</span>
                <span className="font-semibold text-slate-800">{r.term}</span>
              </div>
            </div>

            {/* Fee breakdown table */}
            <div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th className="text-left pb-1.5 text-slate-500 font-semibold">Description</th>
                    <th className="text-right pb-1.5 text-slate-500 font-semibold">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {r.items.map((item, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="py-1.5 text-slate-700">{item.label}</td>
                      <td className="py-1.5 text-right text-slate-700">
                        ₹{item.amount.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-300 bg-green-50">
                    <td className="pt-2 font-bold text-green-900">Total Paid</td>
                    <td className="pt-2 text-right font-bold text-green-900 text-sm">
                      ₹{r.total.toLocaleString('en-IN')}
                    </td>
                  </tr>
                </tfoot>
              </table>
              <p className="text-xs text-slate-400 mt-1.5">Payment Mode: <span className="text-slate-600 font-medium">{r.paymentMode}</span></p>
            </div>

            {/* Accountant approval */}
            <div className="border-t border-dashed border-slate-300 pt-4 flex items-end justify-between">
              <div>
                <p className="text-xs text-slate-500 mb-0.5">Approved by</p>
                <p className="text-sm font-bold text-slate-800">{r.approvedBy}</p>
                <p className="text-xs text-slate-500">{r.approverRole}</p>
                <p className="text-xs text-slate-500">St. Mary&apos;s Convent</p>
              </div>
              {/* Stamp placeholder */}
              <div className="w-20 h-20 border-2 border-dashed border-green-700 rounded-full flex flex-col items-center justify-center text-center opacity-60">
                <span className="text-green-800 text-[8px] font-bold leading-tight">SCHOOL</span>
                <span className="text-green-800 text-[8px] font-bold leading-tight">STAMP</span>
              </div>
            </div>

            {/* Footer note */}
            <p className="text-center text-[10px] text-slate-400 border-t border-slate-100 pt-3">
              This is a computer-generated receipt. No signature required.
            </p>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3 no-print">
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl transition text-sm"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 bg-green-800 hover:bg-green-700 text-white font-semibold py-2.5 rounded-xl transition text-sm"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

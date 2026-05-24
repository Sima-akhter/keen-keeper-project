/* eslint-disable @next/next/no-img-element */
import { friendsData } from '@/data/friends';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Bell, Archive, Trash2, Phone, MessageSquare, Video, ArrowLeft } from 'lucide-react';

export default async function FriendDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const friend = friendsData.find((f) => f.id === parseInt(id));

  if (!friend) return notFound();

  return (
    <div className="min-h-screen bg-[#F4F7F9] p-4 md:p-12 font-sans text-[#2D4F3E]">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-6 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to List</span>
        </Link>

        <div className="flex flex-col md:flex-row gap-6">
          {/* LEFT COLUMN */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            {/* Profile Card */}
            <div className="bg-white rounded-xs p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-inner"
                />
              </div>
              <h1 className="text-xl font-bold mb-3 text-[#1e293b]">{friend.name}</h1>

              <div className="flex flex-col gap-2 mb-4">
                {/* Status Pill */}
                <span className="bg-[#FF5252] text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  {friend.status}
                </span>
                {/* Category/Tag Pill */}
                <span className="bg-[#D1FAE5] text-[#065F46] text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  {friend.tags[0] || 'FRIEND'}
                </span>
              </div>

              <p className="italic text-slate-500 text-sm mb-1 leading-relaxed">
                &ldquo;{friend.bio}&rdquo;
              </p>
              <p className="text-slate-400 text-xs mt-2 font-medium">
                Preferred: {friend.email.includes('@') ? 'email' : friend.email}
              </p>
            </div>

            {/* Sidebar Actions */}
            <div className="flex flex-col gap-2">
              <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-100 rounded-xs shadow-sm hover:bg-gray-50 transition-colors text-slate-700 font-semibold text-sm">
                <Bell size={18} className="text-slate-800" /> Snooze 2 Weeks
              </button>
              <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-100 rounded-xs shadow-sm hover:bg-gray-50 transition-colors text-slate-700 font-semibold text-sm">
                <Archive size={18} className="text-slate-800" /> Archive
              </button>
              <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-100 rounded-xs shadow-sm hover:bg-red-50 transition-colors text-[#FF5252] font-semibold text-sm">
                <Trash2 size={18} /> Delete
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-full md:w-2/3 flex flex-col gap-6">
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xs border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-[#2D4F3E] mb-1">
                  {friend.days_since_contact}
                </span>
                <span className="text-gray-400 text-sm font-medium">Days Since Contact</span>
              </div>
              <div className="bg-white p-6 rounded-xs border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-[#2D4F3E] mb-1">{friend.goal}</span>
                <span className="text-gray-400 text-sm font-medium">Goal (Days)</span>
              </div>
              <div className="bg-white p-6 rounded-xs border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-[#2D4F3E] mb-1">
                  {friend.next_due_date}
                </span>
                <span className="text-gray-400 text-sm font-medium">Next Due</span>
              </div>
            </div>

            {/* Relationship Goal Section (Matches Image) */}
            <div className="bg-white rounded-xs p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-bold text-[#2D4F3E]">Relationship Goal</h2>
                <button className="text-[11px] font-bold px-4 py-1.5 border border-gray-200 rounded-xs hover:bg-gray-50 text-slate-600 transition-colors">
                  Edit
                </button>
              </div>
              <p className="text-slate-500 text-sm">
                Connect every <span className="font-bold text-slate-800">{friend.goal} days</span>
              </p>
            </div>

            {/* Quick Check-In Section */}
            <div className="bg-white rounded-xs p-8 shadow-sm border border-gray-100">
              <h2 className="text-base font-bold text-[#2D4F3E] mb-6">Quick Check-In</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button className="flex flex-col items-center justify-center gap-3 bg-[#F8FAFC] border border-gray-100 rounded-xs p-6 hover:bg-slate-100 transition-all group">
                  <Phone
                    size={28}
                    className="text-slate-800 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-slate-700 font-semibold text-sm">Call</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-3 bg-[#F8FAFC] border border-gray-100 rounded-xs p-6 hover:bg-slate-100 transition-all group">
                  <MessageSquare
                    size={28}
                    className="text-slate-800 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-slate-700 font-semibold text-sm">Text</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-3 bg-[#F8FAFC] border border-gray-100 rounded-xs p-6 hover:bg-slate-100 transition-all group">
                  <Video
                    size={28}
                    className="text-slate-800 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-slate-700 font-semibold text-sm">Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

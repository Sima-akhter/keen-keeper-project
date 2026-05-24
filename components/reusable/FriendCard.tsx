/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'; // Import Link
import { Friend } from '@/data/friends';

const FriendCard = ({ friend }: { friend: Friend }) => {
  const statusStyles = {
    overdue: 'bg-[#ef4444] text-white',
    'almost-due': 'bg-[#f59e0b] text-white',
    'on-track': 'bg-[#244939] text-white',
  };

  const statusLabels = {
    overdue: 'Overdue',
    'almost-due': 'Almost Due',
    'on-track': 'On-Track',
  };

  return (
    // Wrap the card in a Link component pointing to /friends/[id]
    <Link href={`/friends/${friend.id}`} className="block h-full">
      <div className="bg-white rounded-xs p-8 flex flex-col items-center shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-zinc-200 transition-all hover:scale-[1.02] hover:shadow-md duration-300 h-full cursor-pointer">
        {/* Profile Image */}
        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-zinc-100 ">
          <img src={friend.picture} alt={friend.name} className="w-full h-full object-cover" />
        </div>

        {/* Name and Time */}
        <h3 className="text-xl font-bold text-zinc-800 tracking-tight">{friend.name}</h3>
        <p className="text-xs text-zinc-400 mt-1 mb-3">{friend.days_since_contact}d ago</p>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-3">
          {(friend.tags || []).map((tag) => (
            <span
              key={tag}
              className="px-3 py-0.5 bg-[#dcfce7] text-[#166534] text-[10px] font-bold rounded-full tracking-wide uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Status Badge */}
        <div
          className={`px-4 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-sm ${
            statusStyles[friend.status] || 'bg-gray-500 text-white'
          }`}
        >
          {statusLabels[friend.status] || 'Unknown'}
        </div>
      </div>
    </Link>
  );
};

export default FriendCard;

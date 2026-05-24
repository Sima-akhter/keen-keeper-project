'use client';
import { friendsData } from '@/data/friends';
import FriendCard from '../reusable/FriendCard';

const FriendsSection = () => {
  return (
    <section className="w-full py-16 bg-transparent">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-white mb-10 text-left">
          Your Friends
        </h2>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {friendsData.map((friend) => (
            <FriendCard key={friend.id} friend={friend} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FriendsSection;

import { Plus } from 'lucide-react';

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center bg-white py-20 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1e293b] mb-4">
          Friends to keep close in your life
        </h1>

        {/* Subheading - constrained width to match the screenshot layout */}
        <p className="text-[#64748b] text-base md:text-lg max-w-125 mx-auto mb-10 leading-relaxed dark:text-zinc-400">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships
          that matter most.
        </p>

        {/* Call to Action Button */}
        <button className="inline-flex items-center justify-center gap-2 bg-[#244939] text-white px-6 py-3 rounded-xs font-medium text-sm transition-all hover:bg-[#1b382b] active:scale-95 shadow-sm">
          <Plus size={18} strokeWidth={2.5} />
          Add a Friend
        </button>
      </div>
    </section>
  );
};

export default Hero;

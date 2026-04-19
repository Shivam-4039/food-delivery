import React from 'react';

function Dining() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <section className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Dining Out</h1>
        <p className="text-on-surface-variant font-medium text-lg">View the city's favourite dining venues</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Dining Card */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Elegant restaurant interior with warm lighting, set tables, and a sophisticated urban atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBldBGv7H84uol4U2yKgf3x4HL3v3YdEWvyJ5QxxC2ZcpAJwV-qGpdjVr1ec0KGWR8QofsTYSGt7XUb2RCqksnnhhWy0XWRQEZkYwTx9MS99om19QJ1ENc89lLQ2IG5Nd8l7LLSSNTNCYNM5-Z8ZvRXkOBd0LrFad4mJ-R2oLAKBwKUHf0yS6JTgRoq4iAhiAu3ekeN46tuJSYx2pv_KHN1cz2Nf9_9egg5dfSfwOkRL9EagYesO1UXJkYoa3VHnqIsr04qNinskIQ"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">The Golden Spoon</h2>
            <p className="text-white/80 text-sm">Fine Dining • 4.8 ⭐ • $$$$</p>
          </div>
        </div>

        {/* More dining restaurants */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Cozy Italian restaurant" src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Bella Vista</h2>
            <p className="text-white/80 text-sm">Italian • 4.6 ⭐ • $$$</p>
          </div>
        </div>

        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Modern Asian fusion restaurant" src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Fusion House</h2>
            <p className="text-white/80 text-sm">Asian Fusion • 4.4 ⭐ • $$$</p>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="mb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight mb-2">Collections</h2>
            <p className="text-on-surface-variant font-medium">Explore curated lists of top restaurants, cafes, and bars</p>
          </div>
          <a className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all" href="#">
            All collections <span className="material-symbols-outlined text-sm" data-icon="arrow_forward_ios">arrow_forward_ios</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="relative h-[320px] rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Romantic dinner setting" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">15 Places</p>
              <h3 className="font-bold text-lg leading-tight">Romantic Dining</h3>
            </div>
          </div>

          <div className="relative h-[320px] rounded-xl overflow-hidden group mt-8">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Luxury fine dining" src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">10 Places</p>
              <h3 className="font-bold text-lg leading-tight">Fine Dining Experience</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dining;
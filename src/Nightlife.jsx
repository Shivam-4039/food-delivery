import React from 'react';

function Nightlife() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <section className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Nightlife & Clubs</h1>
        <p className="text-on-surface-variant font-medium text-lg">Explore the city's top nightlife outlets</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Nightlife Card */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Modern neon-lit bar counter with artisanal cocktails and vibrant nightlife energy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTl8p8n3Z9wp_SSdvd6nOPj8kJKd0jdjARDHEF-mt4BPy-Xe5xNvKK_gYkzi8fDtmxCAX8oGx26_I0AWPuOKf_e_enkoi_lIhDVC0Z2-t6gHBfXUUl0lX-TCnz2dbZXqbUjK2IylBiV1NNe6VO1DJP1kOrZLF6n3swre6-4_QFo-ifFbxk2PJ3Kt_emSWJofUtQLNSiYMSGr_GIGEBLvDMAdzOcT0aqwJINPEsGBlqvXujKEXvwWVmllL_iksHx4pbIUmhfcdQrl0"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Club Pulse</h2>
            <p className="text-white/80 text-sm">Nightclub • 4.3 ⭐ • Open till 3AM</p>
          </div>
        </div>

        {/* More nightlife venues */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Speakeasy style bar" src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">The Hidden Bar</h2>
            <p className="text-white/80 text-sm">Cocktail Bar • 4.7 ⭐ • 8PM - 2AM</p>
          </div>
        </div>

        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Live music venue" src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Rhythm & Blues</h2>
            <p className="text-white/80 text-sm">Live Music • 4.5 ⭐ • 7PM - 1AM</p>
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
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Cocktail making" src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">20 Places</p>
              <h3 className="font-bold text-lg leading-tight">Craft Cocktails</h3>
            </div>
          </div>

          <div className="relative h-[320px] rounded-xl overflow-hidden group mt-8">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="DJ mixing music" src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">12 Places</p>
              <h3 className="font-bold text-lg leading-tight">Electronic Music Venues</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Nightlife;
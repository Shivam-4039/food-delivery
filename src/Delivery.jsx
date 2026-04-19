import React from 'react';

function Delivery() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <section className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Order Online</h1>
        <p className="text-on-surface-variant font-medium text-lg">Stay home and order to your doorstep</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Delivery Card */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Close-up of a fresh pepperoni pizza with melting cheese and vibrant basil leaves, professional food photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZZUfgd_RbZexksFglRdU3UeSiKrwXhvXk8p0rA1RzV-0L7l_7WaPHSyiUqJ-FReqbQ4UsrfMJH36vmhAFM1tKJbiH0Ps3jNGo_MY3XS9_LapuCWj0aBR93m2pNS0w5IySSWAjYaMMQYnr98AdWxErUpykn7_dx8bYmUYT_tPlk2BgUXEtJ8B0wvm9BPauvSBZOj4X4uLQ7kCdDbeB-MVwVth15DNPLbYumkMElwquSS9tyE_yfL_DBJH4WlfnnTZqns3epypjOV0"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Pizza Palace</h2>
            <p className="text-white/80 text-sm">Italian • 4.2 ⭐ • 30-40 mins</p>
          </div>
        </div>

        {/* More delivery restaurants */}
        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Fresh sushi rolls with various fillings" src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Sushi Express</h2>
            <p className="text-white/80 text-sm">Japanese • 4.5 ⭐ • 25-35 mins</p>
          </div>
        </div>

        <div className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Delicious burger with fries" src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Burger Joint</h2>
            <p className="text-white/80 text-sm">American • 4.1 ⭐ • 20-30 mins</p>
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
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="A diverse spread of healthy mediterranean food" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYbVHCZKJalsZTOH_XstWs1GiGbxfzKVllOPV57fZu2sghP-MMLkK7ekYF3rl70OLa1FrT3rLIoVz0vVV8gh-f81d0u5cUT0M-qXtjUXdm5kgRzO3ij_NSOHKTsWNundA7j1t5o9mdXbMUHswuIRpgyVENYjo1i02gjh05i9_m-DhMJiMafcfswMcWEaEDY__lXiLd4db6lC6wTarBkjzGBur9RWxVy_wSQ_ievBef_wJknt4YvpEQT3bYISSIMk0TWR7zNX3f-x0"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">12 Places</p>
              <h3 className="font-bold text-lg leading-tight">Authentic Korean Delights</h3>
            </div>
          </div>

          <div className="relative h-[320px] rounded-xl overflow-hidden group mt-8">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="A gourmet wood-fired pizza" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQc7A922aPCSxS5K_dKt8bSigGFl0hqbfZ6rYM41HZn7RGPqPKtqyKWp_aN1lUbjbcacWIhmzCsZ7iPqADSzNLhZDL3D01pv-0vjScMlhNlZi50igvNugPkJjlyHUyCn_tGckVnzmLenDK9KfAigKuCCBEXy9jaoSxkPQi4ayki0VdcN-LpILb2Ll-BP1_9f3FIa_w2DVPTTNYj6968b7bLXH4ecvBc6Q77H-m7AltlN8ASKH34BJCqtcoblSMQ-WO83JVK4Xx6jo"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">08 Places</p>
              <h3 className="font-bold text-lg leading-tight">Artisanal Pizzas</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Delivery;
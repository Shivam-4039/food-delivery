import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Delivery Card */}
        <Link to="/delivery" className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Close-up of a fresh pepperoni pizza with melting cheese and vibrant basil leaves, professional food photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZZUfgd_RbZexksFglRdU3UeSiKrwXhvXk8p0rA1RzV-0L7l_7WaPHSyiUqJ-FReqbQ4UsrfMJH36vmhAFM1tKJbiH0Ps3jNGo_MY3XS9_LapuCWj0aBR93m2pNS0w5IySSWAjYaMMQYnr98AdWxErUpykn7_dx8bYmUYT_tPlk2BgUXEtJ8B0wvm9BPauvSBZOj4X4uLQ7kCdDbeB-MVwVth15DNPLbYumkMElwquSS9tyE_yfL_DBJH4WlfnnTZqns3epypjOV0"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Order Online</h2>
            <p className="text-white/80 text-sm">Stay home and order to your doorstep</p>
          </div>
        </Link>

        {/* Dining Card */}
        <Link to="/dining" className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Elegant restaurant interior with warm lighting, set tables, and a sophisticated urban atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBldBGv7H84uol4U2yKgf3x4HL3v3YdEWvyJ5QxxC2ZcpAJwV-qGpdjVr1ec0KGWR8QofsTYSGt7XUb2RCqksnnhhWy0XWRQEZkYwTx9MS99om19QJ1ENc89lLQ2IG5Nd8l7LLSSNTNCYNM5-Z8ZvRXkOBd0LrFad4mJ-R2oLAKBwKUHf0yS6JTgRoq4iAhiAu3ekeN46tuJSYx2pv_KHN1cz2Nf9_9egg5dfSfwOkRL9EagYesO1UXJkYoa3VHnqIsr04qNinskIQ"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Dining Out</h2>
            <p className="text-white/80 text-sm">View the city's favourite dining venues</p>
          </div>
        </Link>

        {/* Nightlife Card */}
        <Link to="/nightlife" className="group relative overflow-hidden h-[240px] rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent z-10"></div>
          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Modern neon-lit bar counter with artisanal cocktails and vibrant nightlife energy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTl8p8n3Z9wp_SSdvd6nOPj8kJKd0jdjARDHEF-mt4BPy-Xe5xNvKK_gYkzi8fDtmxCAX8oGx26_I0AWPuOKf_e_enkoi_lIhDVC0Z2-t6gHBfXUUl0lX-TCnz2dbZXqbUjK2IylBiV1NNe6VO1DJP1kOrZLF6n3swre6-4_QFo-ifFbxk2PJ3Kt_emSWJofUtQLNSiYMSGr_GIGEBLvDMAdzOcT0aqwJINPEsGBlqvXujKEXvwWVmllL_iksHx4pbIUmhfcdQrl0"/>
          <div className="absolute bottom-0 left-0 p-6 z-20">
            <h2 className="text-2xl font-bold text-white mb-1">Nightlife &amp; Clubs</h2>
            <p className="text-white/80 text-sm">Explore the city's top nightlife outlets</p>
          </div>
        </Link>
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

          <div className="relative h-[320px] rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Cozy boutique cafe interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyTO_Pk9SKYBTheY1LOgq79m7UT4bCaNZUiuhSVy_bFpuia8UUMbV5UOxGDI8MmDTd3zN3rDKlD3haaGP69N3ebNCubyX9ZW-ae_38jGBnlxevt5pLdV8VvoucqEsNMbOhZHDdwk0rY1YjG-WEexxY3yHXleP1FQza3e-SsvEDKhrQSnbL6isKMqSGJiAFZ7eFFKDNSGiQQsPEBXtzXiCA_O5XNR5xwmb395MsNRhC5XEXAAKHb8_9XErsx6Mi35s4EXijBbc_N0c"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">15 Places</p>
              <h3 className="font-bold text-lg leading-tight">Insta-worthy Cafes</h3>
            </div>
          </div>

          <div className="relative h-[320px] rounded-xl overflow-hidden group mt-8">
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Sizzling street food stall" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzPUe2JIJvNDEC4ATHX7MPzF_pKcgrt4ZYD0zkw4r_qBrdHiDua1ExvJ9QPh9m6KcdG7dKOLn47iIKsn-uwxonPCAwq8HLGG8VoZ9KBqcz3YMhH29j2ohOyuleTUm1Xz5pWevrw5bIw_NK9_rKouBjjGkZLN-3ux_J7Bi_CJirQXkqUn97_IG5hoXYBgc_AVGICeJvDq7KeALjCw6l-Ll7_lFDXxVmxZ4qTov5i8QnUKL3jLv22vK-2IYW-MLIgKKF4bsKKx2AyxI"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 p-4 text-white">
              <p className="text-xs uppercase tracking-widest font-bold text-primary-container mb-1">20 Places</p>
              <h3 className="font-bold text-lg leading-tight">Late Night Street Food</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Top Rated Restaurants Section */}
      <section className="mb-24 bg-surface-container-low -mx-6 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-10">Top Rated Near You</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Restaurant Card 1 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(76,33,44,0.04)] hover:shadow-[0_12px_48px_rgba(76,33,44,0.08)] transition-all">
              <div className="relative h-56">
                <img className="w-full h-full object-cover" alt="Interior of a luxury sushi restaurant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl-uHMlzbv-kbT87F5IOOu10jkp8UxIUlfYgaPusr_oLGrBWBPSTdbRWsFkvMHNsS_G9W-7pJcGisISx-isxp_SHBUIwZmTOC_mmbbPWcrWF0RcJDw2Zv7Cccg1IAuAOwuB6ZgRS7Md6EsiLTaBsd3I92qgp9D8hYYPKIiSyS30AGyq2GseHM50PjYr7SqEsSh2XxHh8-nSkE3kOB0Agg6TdIWuvgCniByHG_MXwRNFKmTjPlShT73qSyHmqrg1ZIC6AyITmjUQIA"/>
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">Promoted</div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold font-headline">The Gilded Fork</h3>
                  <div className="bg-tertiary-container text-on-tertiary-container px-2 py-1 rounded-lg flex items-center gap-1 font-bold">
                    4.8 <span className="material-symbols-outlined text-[14px]" data-icon="star" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant mb-4">
                  <span className="text-sm font-medium">French, Continental</span>
                  <span className="text-sm font-medium">₹2,500 for two</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg" data-icon="timer">timer</span>
                    <span className="text-sm font-bold">35-40 min</span>
                  </div>
                  <button className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary-dim transition-colors text-sm">Add</button>
                </div>
              </div>
            </div>

            {/* Restaurant Card 2 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(76,33,44,0.04)] hover:shadow-[0_12px_48px_rgba(76,33,44,0.08)] transition-all">
              <div className="relative h-56">
                <img className="w-full h-full object-cover" alt="Exquisite platter of fresh nigiri sushi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBAFccvSdDCsdruvYvpvAcDK2iZHW6DcgzcEaiJZ6EptT5NNOmzQiGdpRgrNfaT2Mz0bgdnsj8e8Edl04iBwVwSGT92vYd3xdDTxqsxPcYD8sV4eUl2Ree8XUOLm2_ND8RowqLJQAnodMe55oZ0iO_Zoss4spDZahRdlr9ORa5qD52wzpHNnhWU7qcsUzLlWKnTqIeG58uqSCHh-XIn5_SODg-vIElQere0gQ4lt4dv9UWsLm0utIShjQ1_Y-z2bzayX6B0d7O-qg"/>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold font-headline">Yuzu Kitchen</h3>
                  <div className="bg-tertiary-container text-on-tertiary-container px-2 py-1 rounded-lg flex items-center gap-1 font-bold">
                    4.5 <span className="material-symbols-outlined text-[14px]" data-icon="star" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant mb-4">
                  <span className="text-sm font-medium">Japanese, Asian</span>
                  <span className="text-sm font-medium">₹1,800 for two</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg" data-icon="timer">timer</span>
                    <span className="text-sm font-bold">20-25 min</span>
                  </div>
                  <button className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary-dim transition-colors text-sm">Add</button>
                </div>
              </div>
            </div>

            {/* Restaurant Card 3 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(76,33,44,0.04)] hover:shadow-[0_12px_48px_rgba(76,33,44,0.08)] transition-all">
              <div className="relative h-56">
                <img className="w-full h-full object-cover" alt="Neapolitan pizza being pulled from oven" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_tFUTYnFkETF0Z7vasKrEPO069AEQrJzNU7My9qCHX7Mlk2CNB-gQZGzYOMq4Pwwdow8blam031C8IqH_r3jEENRyQ-Fd0S2eBArcZUn-7nOzFz91gI3JSRFOk94ElWP-JEQ0ziwnRcl7wOhWxVuK7_WiYBBRpXZON8DqeMOvqu45BfK3FbCsqFLsJh97gNAQXW2ZfzMIrcBwm7OhjRcfxY95RbK1xZrTl-Ejjb7dddNOFvEiFDR7oUJ7Ff_PB_BZHo0xef4_w-s"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-primary text-xs font-black px-3 py-1 rounded-full uppercase">50% OFF</div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold font-headline">Rustic Crust</h3>
                  <div className="bg-tertiary-container text-on-tertiary-container px-2 py-1 rounded-lg flex items-center gap-1 font-bold">
                    4.2 <span className="material-symbols-outlined text-[14px]" data-icon="star" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant mb-4">
                  <span className="text-sm font-medium">Italian, Pizza</span>
                  <span className="text-sm font-medium">₹1,200 for two</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg" data-icon="timer">timer</span>
                    <span className="text-sm font-bold">45-50 min</span>
                  </div>
                  <button className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary-dim transition-colors text-sm">Add</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
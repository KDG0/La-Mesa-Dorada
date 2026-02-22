import ChatWidget from "@/components/ChatWidget";

const menuItems = [
  {
    category: "Starters",
    items: [
      {
        name: "Ceviche Clásico",
        description: "Citrus-cured fish with ají amarillo, red onion & cilantro",
        price: "$16",
      },
      {
        name: "Empanadas",
        description: "Beef, chicken, or spinach & cheese with chimichurri",
        price: "$12",
      },
      {
        name: "Elote Asado",
        description: "Grilled street corn with cotija, lime crema & chili powder",
        price: "$9",
      },
    ],
  },
  {
    category: "Mains",
    items: [
      {
        name: "Lomo Saltado",
        description: "Stir-fried beef tenderloin with tomatoes, onions & crispy fries",
        price: "$28",
      },
      {
        name: "Pollo a la Brasa",
        description: "Rotisserie chicken in ají panca & spices with green sauce",
        price: "$22",
      },
      {
        name: "Tacos de Carnitas",
        description: "Slow-braised pork with pickled onion, salsa verde & tortillas",
        price: "$18",
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        name: "Tres Leches Cake",
        description: "Three-milk sponge cake with whipped cream & cinnamon",
        price: "$12",
      },
      {
        name: "Churros con Chocolate",
        description: "Freshly fried churros with warm dark chocolate sauce",
        price: "$10",
      },
      {
        name: "Flan de Coco",
        description: "Coconut custard with caramel sauce",
        price: "$11",
      },
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/30 via-stone-950 to-stone-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-brand-400 font-medium tracking-widest uppercase text-sm mb-4">
            Modern Latin Kitchen & Bar
          </p>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
            La Mesa{" "}
            <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
              Dorada
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-stone-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Bold flavors rooted in tradition, reimagined for the modern palate.
            Join us for an unforgettable dining experience in the heart of downtown.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#reservations"
              className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm tracking-wide"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="border border-stone-700 hover:border-brand-600 text-stone-300 hover:text-brand-400 font-semibold px-8 py-3.5 rounded-full transition-colors text-sm tracking-wide"
            >
              Explore the Menu
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 z-10">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-stone-600 animate-bounce"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Where Tradition Meets{" "}
            <span className="text-brand-400">Innovation</span>
          </h2>
          <p className="text-stone-400 text-lg leading-relaxed max-w-2xl mx-auto">
            At La Mesa Dorada, every dish tells a story. Our chefs draw from the
            rich culinary traditions of Latin America — from Peru&apos;s coastal
            ceviches to Mexico&apos;s smoky carnitas — crafting each plate with
            locally sourced ingredients and time-honored techniques.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 px-6 bg-stone-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-medium tracking-widest uppercase text-sm mb-3">
              Our Selection
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Menu Highlights</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {menuItems.map((section) => (
              <div key={section.category}>
                <h3 className="text-brand-400 font-semibold text-lg mb-6 tracking-wide">
                  {section.category}
                </h3>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      className="group bg-stone-900/80 border border-stone-800 rounded-xl p-5 hover:border-brand-700/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-stone-100 group-hover:text-brand-400 transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-brand-500 font-semibold text-sm ml-4 shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-stone-500 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
          {/* Hours Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-brand-600/20 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-brand-400"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Hours</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-400">Tuesday – Sunday</span>
                <span className="text-stone-200 font-medium">11 AM – 10 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Monday</span>
                <span className="text-red-400 font-medium">Closed</span>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-brand-600/20 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-brand-400"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Location</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-stone-200 font-medium">123 Main Street</p>
              <p className="text-stone-400">Downtown</p>
              <p className="text-stone-500 mt-3">Free parking available in the rear lot</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reservations CTA */}
      <section id="reservations" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-b from-stone-900 to-stone-900/50 border border-stone-800 rounded-3xl p-10 sm:p-14">
            <p className="text-brand-400 font-medium tracking-widest uppercase text-sm mb-3">
              Join Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Reserve Your Table
            </h2>
            <p className="text-stone-400 mb-8 max-w-md mx-auto leading-relaxed">
              Whether it&apos;s an intimate dinner or a celebration with friends,
              we&apos;d love to welcome you. Call us or use our chat assistant to
              get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:5551234567"
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm tracking-wide inline-flex items-center justify-center gap-2"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (555) 123-4567
              </a>
              <span className="text-stone-600 self-center text-sm">or</span>
              <p className="text-stone-400 text-sm self-center">
                Use the chat widget in the corner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-brand-500 font-bold text-lg">La Mesa Dorada</span>
          </div>
          <p className="text-stone-600 text-sm">
            &copy; {new Date().getFullYear()} La Mesa Dorada. All rights reserved.
          </p>
          <div className="flex gap-6 text-stone-500 text-sm">
            <a href="#menu" className="hover:text-brand-400 transition-colors">
              Menu
            </a>
            <a href="#reservations" className="hover:text-brand-400 transition-colors">
              Reservations
            </a>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </main>
  );
}

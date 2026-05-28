import Link from "next/link";
import { ArrowLeft, Phone, Smartphone } from "lucide-react";
import { menuCategories } from "@/data/menu";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="bg-dark-black border-b border-zinc-800 sticky top-0 z-50 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="flex items-center text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="mr-2 w-5 h-5" /> Terug
          </Link>
          <h1 className="text-xl font-black uppercase italic tracking-tighter">
            Marcouch <span className="text-primary-red">Menu</span>
          </h1>
          <div className="w-12 md:hidden" /> {/* Spacer */}
          <a href="tel:+31611433146" className="hidden md:flex bg-primary-red text-white px-4 py-2 rounded-full font-bold text-sm items-center">
            <Phone className="mr-2 w-4 h-4" /> Bel Nu
          </a>
        </div>
      </header>

      {/* Categories Nav */}
      <nav className="bg-black py-4 sticky top-[60px] z-40 border-b border-zinc-900 overflow-x-auto no-scrollbar">
        <div className="container mx-auto px-4 flex space-x-6 whitespace-nowrap">
          {menuCategories.map((category) => (
            <a 
              key={category.id} 
              href={`#${category.id}`}
              className="text-sm font-bold uppercase tracking-widest hover:text-primary-red transition-colors"
            >
              {category.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {menuCategories.map((category) => (
          <section key={category.id} id={category.id} className="mb-16 scroll-mt-32">
            <h2 className="text-3xl font-black uppercase italic mb-8 flex items-center">
              <span className="w-8 h-1 bg-primary-red mr-4" />
              {category.name}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item) => (
                <div key={item.id} className="bg-dark-black p-6 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors flex justify-between items-start group">
                  <div className="flex-1 mr-4">
                    <h3 className="text-xl font-bold mb-1 group-hover:text-primary-red transition-colors">{item.name}</h3>
                    <p className="text-zinc-500 text-sm">{item.description}</p>
                  </div>
                  <div className="text-lg font-black text-primary-red whitespace-nowrap">
                    € {item.price}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Floating Order Button (Mobile) */}
      <div className="fixed bottom-6 left-6 right-6 z-50 md:hidden">
        <a
          href="https://www.thuisbezorgd.nl"
          className="bg-green-600 text-white w-full py-4 rounded-full font-black text-lg flex items-center justify-center shadow-2xl"
        >
          <Smartphone className="mr-2 w-5 h-5" /> Bestellen Thuisbezorgd
        </a>
      </div>
    </main>
  );
}

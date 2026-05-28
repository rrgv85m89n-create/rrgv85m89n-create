import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock, Star, ArrowRight, Smartphone } from "lucide-react";
import { menuCategories } from "@/data/menu";

export default function Home() {
  const popularItems = menuCategories.flatMap(cat => cat.items).filter(item => item.popular);

  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kapsalon.png"
            alt="Snackbar Marcouch Hero"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="inline-block bg-primary-red text-white px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-widest uppercase animate-pulse">
            Nu Geopend
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter uppercase italic">
            Echt <span className="text-primary-red">Lekker</span> Eten
          </h1>
          <p className="text-xl md:text-3xl mb-10 text-primary-yellow font-bold drop-shadow-lg">
            Verse kapsalon, sappige burgers en de beste snacks van Amsterdam Noord.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.thuisbezorgd.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-primary-red hover:bg-red-700 text-white px-10 py-5 rounded-full font-black text-xl flex items-center justify-center transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(211,47,47,0.5)]"
            >
              BESTELLEN <ArrowRight className="ml-2 w-6 h-6" />
            </a>
            <a
              href="tel:+31611433146"
              className="w-full sm:w-auto bg-white text-black hover:bg-gray-200 px-10 py-5 rounded-full font-black text-xl flex items-center justify-center transition-all transform hover:scale-105"
            >
              <Phone className="mr-2 w-6 h-6" /> BELLEN
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto border-2 border-white hover:bg-white hover:text-black text-white px-10 py-5 rounded-full font-black text-xl flex items-center justify-center transition-all transform hover:scale-105"
            >
              ROUTE
            </Link>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="bg-dark-black border-y border-zinc-800 py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center justify-center space-x-4">
            <div className="bg-primary-red/10 p-3 rounded-full">
              <MapPin className="w-6 h-6 text-primary-red" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 uppercase font-bold tracking-wider">Locatie</p>
              <p className="font-bold text-gray-light">Kamperfoelieweg 90, Amsterdam</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4 border-y md:border-y-0 md:border-x border-zinc-800 py-6 md:py-0">
            <div className="bg-primary-red/10 p-3 rounded-full">
              <Clock className="w-6 h-6 text-primary-red" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 uppercase font-bold tracking-wider">Openingstijden</p>
              <p className="font-bold text-gray-light">Dagelijks: 12:00 - 22:00+</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4">
            <div className="bg-primary-red/10 p-3 rounded-full">
              <Star className="w-6 h-6 text-primary-yellow fill-primary-yellow" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 uppercase font-bold tracking-wider">Google Rating</p>
              <p className="font-bold text-lg text-gray-light">4.3 / 5 sterren</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-red/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-red/5 rounded-full blur-3xl -ml-32 -mb-32" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase italic">Populaire Gerechten</h2>
            <div className="h-1.5 w-24 bg-primary-red mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {popularItems.map((item) => (
              <div key={item.id} className="group bg-dark-black rounded-3xl overflow-hidden border border-zinc-800 hover:border-primary-red transition-all duration-300 hover:shadow-[0_10px_40px_rgba(211,47,47,0.15)] transform hover:-translate-y-2">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-black uppercase italic leading-tight">{item.name}</h3>
                    <div className="bg-primary-red text-white px-3 py-1 rounded-lg font-black">
                      €{item.price}
                    </div>
                  </div>
                  <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{item.description}</p>
                  <Link 
                    href="/menu"
                    className="w-full bg-zinc-800 group-hover:bg-primary-red text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center"
                  >
                    Bekijk Menu
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Section */}
      <section className="py-24 bg-primary-red relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <Smartphone className="w-20 h-20 mx-auto mb-8 text-white animate-bounce" />
          <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase italic leading-none">Honger?<br/>Wij bezorgen!</h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-medium opacity-90">
            Geen zin om te koken? Bestel direct via Thuisbezorgd of bel ons. Wij zorgen dat het eten gloeiend heet bij je aankomt.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://www.thuisbezorgd.nl"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-12 py-6 rounded-full font-black text-2xl flex items-center justify-center transition-all shadow-2xl"
            >
              Thuisbezorgd
            </a>
            <a
              href="tel:+31611433146"
              className="w-full sm:w-auto bg-white text-black hover:bg-gray-100 px-12 py-6 rounded-full font-black text-2xl flex items-center justify-center transition-all shadow-2xl"
            >
              Bel: 06 11433146
            </a>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-black py-12 border-t border-zinc-900">
        <div className="container mx-auto px-4 text-center">
          <div className="logo text-2xl font-black uppercase italic mb-6">SNACKBAR <span className="text-primary-red">MARCOUCH</span></div>
          <p className="text-zinc-500 font-bold mb-4 uppercase tracking-widest">© 2026 Snackbar Marcouch Amsterdam</p>
          <p className="text-zinc-600 text-sm">Kamperfoelieweg 90, 1032 HR Amsterdam | Tel: 06 11433146</p>
        </div>
      </footer>
    </main>
  );
}

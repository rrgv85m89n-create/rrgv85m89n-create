import Link from "next/link";
import { ArrowLeft, Star, Quote } from "lucide-react";

export default function ReviewsPage() {
  const reviews = [
    { name: "Ahmed B.", stars: 5, text: "De beste kapsalon van Amsterdam-West! Altijd vers en de knoflooksaus is geweldig." },
    { name: "Sarah de Vries", stars: 5, text: "Vriendelijk personeel en de Marcouch Burger is echt een aanrader. Ik kom hier zeker terug." },
    { name: "Mike T.", stars: 4, text: "Snel geleverd via Thuisbezorgd, eten was nog goed warm. Top service!" }
  ];

  return (
    <main className="min-h-screen bg-black text-white font-sans py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-zinc-400 hover:text-white mb-12 transition-colors">
          <ArrowLeft className="mr-2 w-5 h-5" /> Terug naar Home
        </Link>
        <h1 className="text-5xl font-black uppercase italic mb-12">Wat onze <span className="text-primary-red">klanten</span> zeggen</h1>
        
        <div className="bg-dark-black p-8 rounded-3xl mb-16 border border-zinc-800 text-center">
          <p className="text-zinc-500 uppercase font-bold tracking-widest mb-2">Google Score</p>
          <div className="text-6xl font-black text-primary-yellow mb-4 tracking-tighter">4.3 / 5</div>
          <div className="flex justify-center space-x-1 mb-4 text-primary-yellow">
            <Star className="w-8 h-8 fill-current" />
            <Star className="w-8 h-8 fill-current" />
            <Star className="w-8 h-8 fill-current" />
            <Star className="w-8 h-8 fill-current" />
            <Star className="w-8 h-8 text-zinc-700" />
          </div>
          <p className="text-zinc-400 font-medium tracking-wide italic">Gemiddelde score: 4.3 / 5 sterren (gebaseerd op 136 reviews)</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-dark-black p-10 rounded-3xl border border-zinc-800 relative transform transition-all hover:border-primary-red duration-300">
              <Quote className="absolute top-8 right-10 w-12 h-12 text-primary-red opacity-10" />
              <div className="flex space-x-1 mb-6 text-primary-yellow">
                {[...Array(5)].map((_, j) => (
                   <Star key={j} className={`w-5 h-5 ${j < r.stars ? 'fill-current' : 'text-zinc-800'}`} />
                ))}
              </div>
              <p className="text-2xl font-medium mb-8 text-gray-light leading-relaxed">
                &quot;{r.text}&quot;
              </p>
              <p className="font-black uppercase tracking-widest text-primary-red flex items-center">
                <span className="w-10 h-[2px] bg-primary-red mr-4"></span>
                {r.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

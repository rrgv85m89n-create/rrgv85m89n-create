import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link href="/" className="inline-flex items-center text-zinc-400 hover:text-white mb-12 transition-colors">
          <ArrowLeft className="mr-2 w-5 h-5" /> Terug naar Home
        </Link>
        <h1 className="text-5xl font-black uppercase italic mb-8 italic text-center md:text-left">Over <span className="text-primary-red">Marcouch</span></h1>
        
        <div className="prose prose-invert prose-red max-w-none text-zinc-300 text-lg leading-relaxed font-medium">
          <p className="mb-6">
            Snackbar Marcouch is al meer dan 10 jaar een begrip aan de Kamperfoelieweg in Amsterdam Noord. Wat begon als een kleine familiezaak is uitgegroeid tot dé plek voor de lekkerste kapsalon en burgers in de buurt.
          </p>
          
          <div className="relative h-64 md:h-96 w-full mb-8 rounded-3xl overflow-hidden border border-zinc-800">
             <Image 
               src="/images/kapsalon.png" 
               alt="Snackbar Marcouch Interieur" 
               fill 
               className="object-cover"
             />
          </div>

          <p className="mb-6">
            Onze filosofie is simpel: verse ingrediënten, royale porties en een glimlach bij elke bestelling. Of je nu komt voor een snelle hap na het werk, of een uitgebreide maaltijd voor het hele gezin, bij ons ben je aan het juiste adres.
          </p>
          
          <h3 className="text-2xl font-black text-white uppercase italic mb-4">Onze Kwaliteit</h3>
          <p>
            Wij werken dagelijks met verse groenten en vlees van hoge kwaliteit. Onze sauzen worden volgens eigen receptuur bereid, en dat proef je! Kom langs op de Kamperfoelieweg en proef het zelf.
          </p>
        </div>
      </div>
    </main>
  );
}

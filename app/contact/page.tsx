import Link from "next/link";
import { ArrowLeft, Phone, MapPin, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link href="/" className="inline-flex items-center text-zinc-400 hover:text-white mb-12 transition-colors">
          <ArrowLeft className="mr-2 w-5 h-5" /> Terug naar Home
        </Link>
        <h1 className="text-5xl font-black uppercase italic mb-12">Neem <span className="text-primary-red">Contact</span> Op</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-6">
                <div className="bg-primary-red p-4 rounded-2xl">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 uppercase tracking-tight">Telefoon</h3>
                  <a href="tel:+31611433146" className="text-2xl font-black text-primary-red hover:underline">06 11433146</a>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="bg-primary-red p-4 rounded-2xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 uppercase tracking-tight">Adres</h3>
                  <p className="text-gray-light text-lg font-medium">Kamperfoelieweg 90<br/>1032 HR Amsterdam</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="bg-primary-red p-4 rounded-2xl">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 uppercase tracking-tight">Email</h3>
                  <p className="text-gray-light text-lg font-medium">info@snackbarmarcouch.nl</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-black p-8 rounded-3xl border border-zinc-800">
               <h3 className="text-2xl font-black mb-6 uppercase italic">Openingstijden</h3>
               <ul className="space-y-2 text-gray-light font-medium">
                  <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Maandag - Woensdag:</span> <span>12:00 - 22:00</span></li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Donderdag:</span> <span>12:00 - 23:00</span></li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Vrijdag:</span> <span>12:00 - 00:00</span></li>
                  <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Zaterdag:</span> <span>13:00 - 00:00</span></li>
                  <li className="flex justify-between"><span>Zondag:</span> <span>13:00 - 22:00</span></li>
               </ul>
            </div>
          </div>

          <div className="h-[600px] bg-dark-black rounded-3xl overflow-hidden border border-zinc-800 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2434.343203875323!2d4.908332177114626!3d52.40051267203112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c6090772242171%3A0xc3c5f49d28e7f18a!2sKamperfoelieweg%2090%2C%201032%20HR%20Amsterdam!5e0!3m2!1snl!2snl!4v1716912345678!5m2!1snl!2snl" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale invert opacity-80"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
}

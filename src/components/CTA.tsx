import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="bg-[#F59E0B] py-20 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Ready for your Sri Lankan Adventure?
        </h2>
        <p className="text-white/90 text-lg mb-8">
          Let's plan your dream vacation today.
        </p>
        <Link to="/plan-trip" className="inline-block bg-white text-[#F59E0B] font-bold py-3 px-8 rounded-full hover:bg-slate-50 transition-colors shadow-sm">
          Start Planning Now
        </Link>
      </div>
    </section>
  );
}

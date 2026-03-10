import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import sigiriyaImage from '../assets/sigiriya.png';

const destinations = [
  {
    id: 1,
    name: "Sigiriya",
    region: "Cultural Triangle",
    image: sigiriyaImage,
    description: "Home to the ancient rock fortress, an architectural marvel and UNESCO World Heritage site."
  },
  {
    id: 2,
    name: "Kandy",
    region: "Central Province",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0SQF8zJYhMgdd_gkZGmeBbZJwOzyfax1aIgpxFXOp9CFBeoJUU1Y2sbi2Ph36m-2ltkcVadFUuXe3VtYG6-35KLnowL3Nwv3iNXQGOEQiBjScUfcUCJ_fDk5ItM7Bnluq5SXB1ufOLoumEIYQwGwogNOCMxbzZkAtjLg5yZHMlmbAaSymCqpnjFB4Imu-B9bbhEdcgsso3TgvW99ZnRPbhRGYPH_csJ7WLf5N_A=w1280",
    description: "The cultural capital of Sri Lanka, famous for the Temple of the Sacred Tooth Relic."
  },
  {
    id: 3,
    name: "Ella",
    region: "Hill Country",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0STG84ecSst559WNB1gerIPBbm-UW70Id1bDGwUUulOEc692Osla3QZ_xH9voni8pqEjTC0PZZ71wUVfMH2EZpd70wmh0LGP1hsNZPhul186h7lIPGIyah3If_WKP40U55qP19P_b2_Rm_PBdvq3k5eXoOo8Ddq4yWzwiVOER04a7VWtWmlxphdGTQIBWz5XP89xGBfpAqLc1VNapQav_NT9BXVXjHPkidhlLBc=w1280",
    description: "A charming mountain village known for its stunning views, tea plantations, and the Nine Arch Bridge."
  },
  {
    id: 4,
    name: "Galle",
    region: "South Coast",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0ST_bcBtidGoZ4Dxl5FxekPvOsGkdYa67-g5gHs-vAuy-SGzWBFYEOvKsV5Ly9AJ0IY1i7vNQ7Cw40-L_xPqTjy7io2iDFbfUwgU84rtfh4hJ_gM9F9XmEu0QRU8o2vroPpzKgi9jV41CIcVHQvTsDtp08rgHjEL57XwNQPY2Xp_QGcbjNjSNKZdGwEwFkqZf340UG1-Io0jCJN2VD0wT5bifYoHGIrO-KRBaMg=w1280",
    description: "A historic city featuring a well-preserved 17th-century Dutch fort and beautiful beaches."
  },
  {
    id: 5,
    name: "Yala",
    region: "Deep South",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0ST8RhN_4snjwJQma6Tydu_ixrxOrgNAnneIyc8LObpLS78Z0CihNrWLuXXj6jEJaaDGzsXRN8uAzo-nWSmV3r6b0EiIULveUT6K-s7lEsvRxS0n0S0vSgTkrsRzAFy91F3T_llVXgHts2u-atxjEuThXlS1QOlBeWxP1JcX73AngBu51UFsTUoDGyKeJS2jd56jv3Zb_7nN0sdxt1nh5FwWfK-JHMFQABIP=w1280",
    description: "Sri Lanka's most famous national park, offering the best chance to spot wild leopards."
  },
  {
    id: 6,
    name: "Nuwara Eliya",
    region: "Hill Country",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0SSXi8Ef4vyUI-UlqJSDxhsgKDbyZSyGeqz0csODPhZVuNWTDU0c2abBxM8kwQrb17X58HoYaIT2zWxx--SKUpSuLW8BsazbhzqqXYqGqsu_qStBLnPjnpGHnG2buxCikObfPeLKNlqMvMtuFRrBRlmtC_-AASoa9Q_QDOqnTrZuj0foBAkCT4D7t52fUt78P_z-LRwcdveYOHolSewF6ZdhF8fLa7mS8ElJyF8=w1280",
    description: "Often called 'Little England', known for its cool climate, colonial architecture, and tea estates."
  },
  {
    id: 7,
    name: "Colombo",
    region: "Western Province",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0SQkMUXysz3dJIItVpc0sam-NUSsPdCV_cESdij8no6yyAbJWa5XcfAXaLz-c6m7TFQydJtP-ER8DXW18AH2uw7emMwRy4YsYb49B4bEmOxrhmDs3S0UxG5iOU1wc9O2J4EdbdKKWEdTOhqLVhAQB6KtQJsTlBDHeItEM7AgEGFdJ0belj2rXa-0JYOj99xKDq395kuB7mbimN-H60ohDyr70Yy_Cid67M8ulf0=w1280",
    description: "The bustling commercial capital, blending colonial heritage with modern skyscrapers and vibrant street food."
  },
  {
    id: 8,
    name: "Mirissa",
    region: "South Coast",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0STzY8n2jvlv0U6pnbGg2OFt9EuwTL_luuNtq_5nv9fLrDX3dIgvOZdj5A2IqnMCPx5Z8lQmVp7xdAdMGsQGzNF6tmjL-_G1Tp-8BYSUtHFsWq34DLWGcARc6dvonUH4T-vWZ0p_zQD3aS_QR0CttdJGGWWT-rqIsx3qyqKpBlQeIWHvv2yEGlc13vt_heE3J7xnixEV-zA9kP_DzgClxuR8aS6VhuM3_2R1=w1280",
    description: "A tropical paradise famous for its crescent-shaped beach, surfing spots, and spectacular whale watching."
  },
  {
    id: 9,
    name: "Polonnaruwa",
    region: "Cultural Triangle",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0SQzUwrOWwaXjGzvw4s_qvZFQCrAUJ4grmpG_3dxTpAxhbwuQ08LUhwSWlCeHnCoYlIEbf0nAgIDHgp1MH6yw5Ki7A3VwhkBAIzw_ZvzPqdJ-0E4PUjepRRkv0CZSA9wJBieuqucaC9f_57Divt5hYXh6SP7xyT0riwhjZAipGIy1gYgb19AB_r3MwaCqIamzhZOZbYz97d7L7pVeW84bHRH1LmHZ0C_q_NrnYE=w1280",
    description: "An ancient royal city filled with well-preserved ruins of palaces, bathing pools, and magnificent Buddha statues."
  },
  {
    id: 10,
    name: "Trincomalee",
    region: "East Coast",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0SSQ0RYheSwEhAELJbJVv0gCYA5h3ziIdXLTN1an5wDxWrU-tzoNnNvQeetjp-wdZ0RJWJ9W7lPWlwj3GBAC_FsxjKKLTL5MOMYbJx19NbOdlskoj4CNNS7aucczVbl_BuGUXCelLQjokBd1umRpTL1Fp9edxMI-LzvC54XV5kzcsKRbpIH41lf2abzdUXwUAGfuAgPK3bJRMX9ZadsgIncaovlFE_SSyXXxxLk=w1280",
    description: "Home to pristine white-sand beaches, Pigeon Island's coral reefs, and the historic Koneswaram Temple."
  },
  {
    id: 11,
    name: "Udawalawe",
    region: "Sabaragamuwa",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0ST_GQhoXM7kfXQK_UbGRrjYEVkc3ZXr2Igt20HnbQfR_MeXB5Alt9G5_tSIHgW0iFAt8rjyj6KMKkWg8zz1OSFaDzTXDdMLGoUXFZiIDzIU-jtrnkVf_RzF8xWtzs1EawKaCCKVSA7lXGgggI5_tBCbLL0VvvAOCtVgtrLpsPDjwiDxjIW-if6TXnr2AyhOiH4qXsGcbhmkUibbnWYWytYS4DJmWx0c2j1Movs=w1280",
    description: "One of the best places in the world to see large herds of wild elephants in their natural habitat."
  },
  {
    id: 12,
    name: "Anuradhapura",
    region: "Cultural Triangle",
    image: "https://lh3.googleusercontent.com/sitesv/APaQ0STZn9e3G-5z0SEbCD0EY7sX7cGniNoVlmmON8YaPRdMNH_dSxroLEcg9RzqpjL7WmhTsZYGPFQF17MJP_d-klqtWSWZ8p44VRRsdymf0P8rb5K53-TawYhrLKPflCcnOQOyoKf-fv60fgBIRqD2pnEL-GOIsvMMCHDA3kdELzslskJgTTw9wKEpnuPin73tt9IVwFytQp4Ro_fqrqAv6OTEWhiqqNW4Wvwy=w1280",
    description: "The first ancient capital of Sri Lanka, featuring massive dagobas (stupas) and the sacred Sri Maha Bodhi tree."
  }
];

export default function Destinations() {
  return (
    <main className="pt-20 bg-slate-50 min-h-screen">
      <SEO 
        title="Top Destinations in Sri Lanka | Sanju Tours" 
        description="Discover the diverse landscapes, rich history, and vibrant culture of Sri Lanka's most beautiful locations including Sigiriya, Kandy, Ella, and Yala."
      />
      {/* Header */}
      <section 
        className="relative text-white py-32 px-4 bg-cover bg-center"
        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/sitesv/APaQ0STmld8kd7H6DRpIBYs_mCyHrwYf5_A-domUjXa65lSpyBLdfOHJb6uevbXewoYuSAbE-eZtLTOuryIVbvzCONj5TAaWl2OIU8072bS2CAiOulCwGX2QllW9Ij4Li7ErOU_HmnsLTwRXn2wjwVLHXXhZcGvTzqbEd9J7GmQv3uvaadbhmAm48Ux-n3S9eyKfunVOCeEPP2Jn1GTlDNz187pPm-rCBVfAz-MJeN8=w1280')` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Explore Destinations
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Discover the diverse landscapes, rich history, and vibrant culture of Sri Lanka's most beautiful locations.
          </motion.p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{destination.name}</h3>
                  <div className="flex items-center text-white/90">
                    <MapPin size={14} className="mr-1 text-accent-400" />
                    {destination.region}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-600 leading-relaxed">
                  {destination.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

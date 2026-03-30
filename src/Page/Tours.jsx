import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  TbArrowRight, TbSmartHome, TbTent, TbBriefcase, 
  TbPhone, TbMail, TbMapPin, TbCompass, TbAnchor, TbWorld 
} from "react-icons/tb";
import { FaInstagram, FaWhatsapp, FaPinterest } from "react-icons/fa6";

import img from '../assets/imtr.jpeg';
import bc from '../assets/bc.jpeg';
import pt from '../assets/pt.jpg';
import sg from '../assets/sg.jpg';
import sm from '../assets/sm.jpg'
import ccn from '../assets/ccn.jpg';

function ToursHeader() {
  const { t, i18n } = useTranslation();

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  // Función para manejar el contacto por WhatsApp
  const handleWhatsApp = (titulo) => {
    const telefono = "18290000000"; // Tu número real sin espacios ni +
    const mensaje = encodeURIComponent(`¡Hola! Me interesa obtener más información sobre el tour: ${titulo}`);
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
  };

  const paquetes = [
    {
      id: 1,
      tag: t('p1.tag'),
      titulo: t('p1.titulo'),
      subtitulo: t('p1.sub'),
      duracion: "10D / 9N",
      desc: t('p1.desc'),
      img: pt,
      // Validación de seguridad para el .map()
      features: Array.isArray(t('p1.feat', { returnObjects: true })) ? t('p1.feat', { returnObjects: true }) : [],
      itinerario: t('p1.itinerario', { defaultValue: "Próximamente disponible..." })
    },
    {
      id: 2,
      tag: t('p2.tag'),
      titulo: t('p2.titulo'),
      subtitulo: t('p2.sub'),
      duracion: "12D / 11N",
      desc: t('p2.desc'),
      img: sg,
      features: Array.isArray(t('p2.feat', { returnObjects: true })) ? t('p2.feat', { returnObjects: true }) : [],
      itinerario: t('p2.itinerario', { defaultValue: "Próximamente disponible..." })
    },
    {
      id: 3,
      tag: t('p3.tag'),
      titulo: t('p3.titulo'),
      subtitulo: t('p3.sub'),
      duracion: "11D / 10N",
      desc: t('p3.desc'),
      img: ccn,
      features: Array.isArray(t('p3.feat', { returnObjects: true })) ? t('p3.feat', { returnObjects: true }) : [],
      itinerario: t('p3.itinerario', { defaultValue: "Próximamente disponible..." })
    },
    {
      id: 4,
      tag: t('p4.tag'),
      titulo: t('p4.titulo'),
      subtitulo: t('p4.sub'),
      duracion: "10D / 9N",
      desc: t('p4.desc'),
      img: sm,
      features: Array.isArray(t('p4.feat', { returnObjects: true })) ? t('p4.feat', { returnObjects: true }) : [],
      itinerario: t('p4.itinerario', { defaultValue: "Próximamente disponible..." })
    }
  ];

  return (
    <div className="bg-white font-sans text-slate-900 antialiased selection:bg-indigo-100">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img src={img} alt="Tropika" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => window.scrollTo({top:0, behavior:'smooth'})} />
          
          <div className="hidden lg:flex items-center gap-10">
            {['inicio', 'paquetes', 'nosotros', 'contacto'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item)}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-indigo-600 transition-colors"
              >
                {t(`nav.${item}`)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-4 border-r border-slate-200 pr-6 mr-2">
              <button onClick={() => i18n.changeLanguage('en')} className={`text-[10px] font-black hover:text-indigo-600 transition-colors ${i18n.language === 'en' ? 'text-indigo-600' : ''}`}>EN</button>
              <button onClick={() => i18n.changeLanguage('es')} className={`text-[10px] font-black hover:text-indigo-600 transition-colors ${i18n.language === 'es' ? 'text-indigo-600' : ''}`}>ES</button>
            </div>
            <button 
              onClick={() => scrollTo('contacto')}
              className="bg-slate-900 text-white px-7 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              {t('nav.reservar')}
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bc} className="w-full h-full object-cover" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-indigo-600 font-bold text-[10px] uppercase tracking-[0.3em] mb-6">
              <span className="w-8 h-[1px] bg-indigo-600"></span>
              {t('hero.tag')}
            </span>
            <h1 className="text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter mb-8 italic">
              {t('hero.title1')} <br />
              <span className="font-black not-italic text-slate-900">{t('hero.title2')}</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-md">
              {t('hero.desc1')} <span className="font-bold text-slate-900 underline decoration-indigo-500 underline-offset-4">Tropika</span> {t('hero.desc2')}
            </p>
            
            <div className="flex flex-wrap gap-4 items-center">
              <button onClick={() => scrollTo('paquetes')} className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-3 group shadow-2xl shadow-indigo-100">
                {t('hero.btn')} <TbArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- NOSOTROS SECTION --- */}
      <section id="nosotros" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img src={bc} className="rounded-[2rem] h-80 w-full object-cover mt-12 shadow-2xl" alt="Travel 1" />
                <img src={img} className="rounded-[2rem] h-80 w-full object-cover shadow-2xl" alt="Travel 2" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 hidden md:block">
                <TbCompass size={40} className="text-indigo-600" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h6 className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] mb-6">{t('nosotros.tag')}</h6>
              <h2 className="text-5xl font-black tracking-tighter mb-8 uppercase leading-[0.9]">{t('nosotros.title')} <br/> somos <span className="text-slate-400">{t('nosotros.subtitle')}</span></h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">{t('nosotros.desc')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0"><TbAnchor /></div>
                  <p className="text-sm font-bold text-slate-700 uppercase tracking-tight">{t('nosotros.feat1')}</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0"><TbWorld /></div>
                  <p className="text-sm font-bold text-slate-700 uppercase tracking-tight">{t('nosotros.feat2')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- GRID DE PAQUETES --- */}
      <section className="max-w-7xl mx-auto py-32 px-6" id="paquetes">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h2 className="text-5xl font-black tracking-tighter mb-4 uppercase leading-none">{t('paquetes_sec.title')} <br/> <span className="text-indigo-600 italic font-light">{t('paquetes_sec.subtitle')}</span></h2>
          </div>
          <div className="hidden md:block h-[1px] bg-slate-100 flex-1 mx-20 mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {paquetes.map((pkg, idx) => (
            <motion.div 
              key={pkg.id}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative h-[450px] rounded-[3rem] overflow-hidden mb-8 shadow-2xl shadow-slate-200/50">
                <img src={pkg.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" alt={pkg.titulo} />
                <div className="absolute top-8 left-8">
                  <span className="bg-white/95 backdrop-blur px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">
                    {pkg.tag}
                  </span>
                </div>
                <div className="absolute bottom-8 right-8">
                  <div className="bg-indigo-600 text-white w-20 h-20 rounded-full flex items-center justify-center font-bold text-[10px] flex-col shadow-xl">
                    <span className="leading-none">{pkg.duracion}</span>
                  </div>
                </div>
              </div>

              <div className="px-4">
                <h3 className="text-3xl font-black mb-2 group-hover:text-indigo-600 transition-colors uppercase tracking-tighter">
                  {pkg.titulo}
                </h3>
                <h4 className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-4">
                  {pkg.subtitulo}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
                  {pkg.desc}
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  {pkg.features.map((f, i) => (
                    <span key={i} className="text-[10px] font-bold text-slate-400 uppercase border-b border-slate-100 pb-1 italic">
                      # {f}
                    </span>
                  ))}
                </div>

                {/* BOTONES DE ACCIÓN */}
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => alert(`Itinerario: ${pkg.itinerario}`)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b-2 border-slate-100 hover:border-indigo-600 pb-2 transition-all"
                  >
                    Ver Itinerario <TbCompass size={16} className="text-indigo-600" />
                  </button>
                  
                  <button 
                    onClick={() => handleWhatsApp(pkg.titulo)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] bg-green-50 text-green-700 px-4 py-2 rounded-lg hover:bg-green-600 hover:text-white transition-all shadow-sm"
                  >
                    Contactar <FaWhatsapp size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- INFO / TRUST SECTION --- */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col mb-16 relative">
             <h2 className="text-[10vw] lg:text-[7vw] font-black leading-[0.8] tracking-tighter uppercase italic text-slate-100 absolute left-0 -top-10 select-none -z-10">
               {t('bento.trust')}
             </h2>
             <div className="pl-4 border-l-4 border-indigo-600 mt-10">
                <h6 className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                  {t('bento.tag')}
                </h6>
                <p className="text-2xl font-light text-slate-500 max-w-sm">
                  {t('bento.desc1')} <span className="text-slate-900 font-bold">{t('bento.desc2')}</span> {t('bento.desc3')}
                </p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="md:col-span-8 bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden flex flex-col justify-end min-h-[400px]"
            >
              <div className="absolute top-12 right-12 text-indigo-400 opacity-20">
                <TbSmartHome size={120} />
              </div>
              <div className="relative z-10">
                <span className="text-indigo-400 font-black text-xs uppercase tracking-widest mb-4 block">{t('bento.b1_tag')}</span>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 leading-none">{t('bento.b1_title')}</h3>
                <p className="text-slate-400 text-sm max-w-md leading-relaxed">{t('bento.b1_desc')}</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="md:col-span-4 bg-indigo-600 rounded-[3rem] p-10 text-white flex flex-col justify-between"
            >
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                <TbTent size={24} />
              </div>
              <div>
                <span className="text-white/60 font-black text-[10px] uppercase tracking-widest mb-2 block">{t('bento.b2_tag')}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-tight">{t('bento.b2_title')}</h3>
                <button onClick={() => scrollTo('contacto')} className="text-[10px] font-black uppercase tracking-widest bg-white text-indigo-600 px-6 py-3 rounded-full hover:bg-slate-900 hover:text-white transition-all">
                  {t('bento.b2_btn')}
                </button>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="md:col-span-5 bg-slate-50 rounded-[3rem] p-10 border border-slate-100 flex items-center gap-8"
            >
              <div className="shrink-0 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl shadow-slate-200/50 text-indigo-600">
                <TbBriefcase size={32} />
              </div>
              <div>
                <h4 className="font-black uppercase tracking-tighter text-lg leading-tight mb-2 text-slate-900">{t('bento.b3_title')}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{t('bento.b3_desc')}</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="md:col-span-7 bg-indigo-50 rounded-[3rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-indigo-100"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-indigo-50 bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-center md:text-right">
                <p className="text-indigo-900 font-black text-xl tracking-tighter uppercase leading-none">{t('bento.b4_travelers')}</p>
                <p className="text-indigo-600/60 text-[10px] font-bold uppercase tracking-widest mt-1">{t('bento.b4_trust')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contacto" className="bg-white pt-32 pb-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-20 mb-24">
            <div className="max-w-xs">
              <img src={img} className="h-10 mb-8" alt="Tropika Logo" />
              <p className="text-slate-500 text-sm leading-relaxed">{t('footer.desc')}</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <div>
                <h6 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8">{t('footer.contact')}</h6>
                <div className="space-y-4 text-sm text-slate-500">
                  <p className="flex items-center gap-3"><TbPhone className="text-indigo-500" /> +1 (829) 000-0000</p>
                  <p className="flex items-center gap-3"><TbMail className="text-indigo-500" /> hola@tropika.com</p>
                </div>
              </div>
              <div>
                <h6 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8">{t('footer.social')}</h6>
                <div className="flex gap-4">
                  <FaInstagram size={20} className="text-slate-300 hover:text-indigo-600 transition-colors cursor-pointer" />
                  <FaWhatsapp size={20} className="text-slate-300 hover:text-indigo-600 transition-colors cursor-pointer" />
                  <FaPinterest size={20} className="text-slate-300 hover:text-indigo-600 transition-colors cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-50 gap-6">
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest italic">
              © 2026 Tropika Travel. Design for World Explorers.
            </p>
            <div className="flex gap-10 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="hover:text-indigo-600 cursor-pointer">{t('footer.privacy')}</span>
              <span className="hover:text-indigo-600 cursor-pointer">{t('footer.terms')}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ToursHeader;
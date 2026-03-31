import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Search, 
  ShoppingBag, 
  ChevronRight, 
  Zap, 
  Camera, 
  Cpu, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS, FEATURES } from './constants';
import { Product } from './types';

const ProductModal = ({ product, onClose }: { product: Product; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="glass-card max-w-4xl w-full rounded-[40px] overflow-hidden relative flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all"
        >
          <X size={20} />
        </button>

        <div className="md:w-1/2 aspect-square md:aspect-auto relative overflow-hidden bg-oppo-dark">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {product.isNew && (
            <span className="absolute top-8 left-8 bg-oppo-green text-black text-xs font-black px-3 py-1 rounded-full uppercase">
              Yeni
            </span>
          )}
        </div>

        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-4">{product.name}</h2>
          <p className="text-oppo-green text-xl font-bold mb-8">{product.price}</p>
          
          <div className="mb-10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Teknik Özellikler</h3>
            <ul className="space-y-4">
              {product.specs?.map((spec, i) => (
                <li key={i} className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-oppo-green" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 py-4 bg-oppo-green text-black font-bold rounded-full hover:bg-emerald-400 transition-all">
              Sepete Ekle
            </button>
            <button className="flex-1 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all">
              Hemen Al
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-oppo-black/80 backdrop-blur-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="/" className="text-2xl font-bold tracking-tighter text-oppo-green">
            OPPO
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-oppo-green transition-colors">Akıllı Telefonlar</a>
            <a href="#" className="hover:text-oppo-green transition-colors">Ses</a>
            <a href="#" className="hover:text-oppo-green transition-colors">Giyilebilir</a>
            <a href="#" className="hover:text-oppo-green transition-colors">ColorOS</a>
            <a href="#" className="hover:text-oppo-green transition-colors">Destek</a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-gray-300 hover:text-oppo-green transition-colors">
            <Search size={20} />
          </button>
          <button className="text-gray-300 hover:text-oppo-green transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 bg-oppo-green text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          <button 
            className="md:hidden text-gray-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-oppo-dark border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-lg font-medium">
              <a href="#" className="hover:text-oppo-green">Akıllı Telefonlar</a>
              <a href="#" className="hover:text-oppo-green">Ses</a>
              <a href="#" className="hover:text-oppo-green">Giyilebilir</a>
              <a href="#" className="hover:text-oppo-green">ColorOS</a>
              <a href="#" className="hover:text-oppo-green">Destek</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-60 scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-pool-at-night-41151-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* AI Scanning Overlay Effect */}
        <motion.div 
          initial={{ top: '-100%' }}
          animate={{ top: '100%' }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-oppo-green/50 to-transparent z-10 shadow-[0_0_20px_rgba(0,173,93,0.5)]"
        />

        {/* Digital Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay" />
        
        <div className="absolute inset-0 bg-gradient-to-r from-oppo-black via-oppo-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-oppo-black via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-oppo-green/20 text-oppo-green text-xs font-bold uppercase tracking-wider">
              Yapay Zeka Destekli
            </span>
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <motion.div 
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  className="w-1 h-1 rounded-full bg-oppo-green"
                />
              ))}
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
            Find X8 <span className="text-oppo-green">Pro</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-lg">
            Yapay zeka ile güçlendirilmiş Hasselblad kamera sistemi. Havuzun derinliklerinden gökyüzünün sonsuzluğuna kadar her anı kusursuz yakalayın.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-oppo-green text-black font-bold rounded-full hover:bg-emerald-400 transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(0,173,93,0.3)]">
              Keşfet <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/10 font-bold rounded-full hover:bg-white/20 transition-all">
              Tanıtım Videosu
            </button>
          </div>
        </motion.div>
      </div>

      {/* AI Tech Accents */}
      <div className="absolute top-1/4 right-10 hidden lg:block">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-64 h-64 border border-oppo-green/20 rounded-full flex items-center justify-center"
        >
          <div className="w-48 h-48 border border-oppo-green/10 rounded-full border-dashed" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-[10px] text-oppo-green/40 font-mono tracking-tighter uppercase">
              AI Processing...
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Kaydır</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-oppo-green to-transparent" 
        />
      </motion.div>
    </section>
  );
};

const ProductCard = ({ product, onClick }: { product: Product; onClick: () => void }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="glass-card rounded-3xl overflow-hidden group cursor-pointer"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-oppo-green text-black text-[10px] font-black px-2 py-1 rounded uppercase">
            Yeni
          </span>
        )}
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-6">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-oppo-green">{product.price}</span>
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Features = () => {
  const iconMap: Record<string, any> = {
    Zap: Zap,
    Camera: Camera,
    Cpu: Cpu
  };

  return (
    <section className="py-32 bg-oppo-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Her Detayda İnovasyon</h2>
          <p className="text-gray-400">Görüntülemeden şarja kadar mobil teknolojide mümkün olanın sınırlarını zorluyoruz.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/5 hover:border-oppo-green/30 transition-colors text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-oppo-green/10 flex items-center justify-center text-oppo-green mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-oppo-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2">
            <a href="/" className="text-3xl font-bold tracking-tighter text-oppo-green mb-8 block">
              OPPO
            </a>
            <p className="text-gray-400 max-w-xs mb-8">
              Teknoloji ve tasarım yoluyla kullanıcıları güçlendiriyoruz. İnovasyonla dünyaya ilham veriyoruz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oppo-green hover:text-black transition-all">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Akıllı Telefonlar</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-oppo-green transition-colors">Find X Serisi</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">Reno Serisi</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">A Serisi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Destek</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-oppo-green transition-colors">Bize Ulaşın</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">Servis Merkezi</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">Garanti Durumu</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">OPPO Hakkında</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-oppo-green transition-colors">Hikayemiz</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">Haberler</a></li>
              <li><a href="#" className="hover:text-oppo-green transition-colors">Sürdürülebilirlik</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500">
          <p>© 2026 OPPO. Tüm hakları saklıdır.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanıcı Sözleşmesi</a>
            <a href="#" className="hover:text-white transition-colors">Çerez Politikası</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />

        <section className="py-32 max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Öne Çıkan Ürünler</h2>
              <p className="text-gray-400">En son inovasyonlarımızı ve tasarımlarımızı keşfedin.</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-oppo-green font-bold hover:gap-4 transition-all">
              Tümünü Gör <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </section>

        <Features />

        <section className="py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden"
            >
              <img 
                src="https://picsum.photos/seed/oppo-coloros/1000/1000" 
                alt="ColorOS 15"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-oppo-black/80 to-transparent" />
            </motion.div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                ColorOS 15 <br />
                <span className="text-oppo-green italic">Akıcılık Yeniden Tanımlandı</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Estetik ve zekanın kusursuz bir karışımı. Sezgisel, duyarlı ve güzel bir şekilde akıcı olacak şekilde tasarlandı. Yeni nesil mobil işletim sistemlerini deneyimleyin.
              </p>
              <ul className="space-y-6 mb-12">
                {[
                  'Anında çoklu görev için Akıllı Kenar Çubuğu',
                  'Gelişmiş Yapay Zeka destekli performans optimizasyonu',
                  'Tam kontrol için gizlilik paneli',
                  'Tarzınıza uyum sağlayan dinamik temalar'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-oppo-green/20 flex items-center justify-center text-oppo-green">
                      <ChevronRight size={14} strokeWidth={3} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="px-10 py-4 border border-oppo-green text-oppo-green font-bold rounded-full hover:bg-oppo-green hover:text-black transition-all">
                ColorOS'u Keşfedin
              </button>
            </div>
          </div>
        </section>

        <section className="py-32 bg-oppo-green">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-black mb-8">
              OPPO TOPLULUĞUNA KATILIN
            </h2>
            <p className="text-black/70 text-xl mb-12 max-w-2xl mx-auto font-medium">
              Yeni lansmanlardan, özel etkinliklerden ve tekliflerden ilk siz haberdar olun.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input 
                type="email" 
                placeholder="E-posta adresinizi girin"
                className="flex-1 px-6 py-4 rounded-full bg-black text-white outline-none focus:ring-2 focus:ring-white/20"
              />
              <button className="px-8 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-900 transition-all">
                Abone Ol
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

import { Product, Feature } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Oppo Find X8 Pro',
    description: 'Tasarım ve Performansın Başyapıtı',
    price: '42.999 TL',
    image: 'https://picsum.photos/seed/oppo-find-x8/800/800',
    category: 'phone',
    isNew: true,
    specs: [
      '6.82 inç LTPO AMOLED Ekran',
      'MediaTek Dimensity 9400 İşlemci',
      '50MP Dörtlü Hasselblad Kamera',
      '5000mAh Batarya, 80W SuperVOOC',
      'IP68 Suya ve Toza Dayanıklılık'
    ]
  },
  {
    id: '2',
    name: 'Oppo Reno12 Pro',
    description: 'Yapay Zeka Portre Uzmanı',
    price: '24.499 TL',
    image: 'https://picsum.photos/seed/oppo-reno12/800/800',
    category: 'phone',
    isNew: true,
    specs: [
      '6.7 inç 120Hz Kavisli Ekran',
      'MediaTek Dimensity 7300-Energy',
      '50MP AI Portre Kamerası',
      '12GB RAM + 512GB Depolama',
      '80W SuperVOOC Hızlı Şarj'
    ]
  },
  {
    id: '3',
    name: 'Oppo Reno15 Pro',
    description: 'Geleceğin Portre Teknolojisi',
    price: '32.999 TL',
    image: 'https://picsum.photos/seed/oppo-reno15/800/800',
    category: 'phone',
    isNew: true,
    specs: [
      '6.78 inç 1.5K OLED Ekran',
      'Snapdragon 8 Gen 3 İşlemci',
      'Yeni Nesil AI Görüntüleme Motoru',
      'Ultra İnce Tasarım',
      '100W SuperVOOC Şarj'
    ]
  },
  {
    id: '4',
    name: 'Oppo Watch X',
    description: 'Her Saniyede Hassasiyet',
    price: '8.999 TL',
    image: 'https://picsum.photos/seed/oppo-watch/800/800',
    category: 'wearable',
    specs: [
      '1.43 inç AMOLED Safir Cam',
      'Snapdragon W5 Gen 1 İşlemci',
      '100 Saat Batarya Ömrü',
      'Çift Frekanslı GPS',
      'Profesyonel Spor Modları'
    ]
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'SuperVOOC Şarj',
    description: 'Cihazınızı saatler değil, dakikalar içinde şarj edin.',
    icon: 'Zap'
  },
  {
    title: 'Hasselblad Kamera',
    description: 'Profesyonel fotoğrafçılık cebinizde.',
    icon: 'Camera'
  },
  {
    title: 'ColorOS 15',
    description: 'Akıcı, sezgisel ve akıllıca tasarlanmış.',
    icon: 'Cpu'
  }
];

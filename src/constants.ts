import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '500W High-Performance Solar Panel',
    category: 'Solar Panels',
    description: 'Ultra-high efficiency monocrystalline solar panel tailored for high-output environments. Features advanced partial-shading tolerance and extreme weather resistance.',
    price: 85000,
    image: 'https://i.postimg.cc/zX9FSvL1/solar-king-6.png',
    wattage: 500,
    efficiency: 21.4,
    warranty: 25,
    material: 'Monocrystalline',
    specs: {
      'Wattage': '500W',
      'Efficiency': '21.4%',
      'Weight': '22kg',
      'Dimensions': '2094 x 1038 x 35 mm',
      'Warranty': '25 Years'
    },
    isBestSeller: true
  },
  {
    id: 'p2',
    name: '375W All-Black Performance Panel',
    category: 'Solar Panels',
    description: 'Premium aesthetic all-black solar panel designed for sleek residential integration. High performance in low-light conditions.',
    price: 62000,
    image: 'https://i.postimg.cc/hPH1bvJG/solar-king-7.png',
    wattage: 375,
    efficiency: 20.5,
    warranty: 20,
    material: 'Monocrystalline',
    specs: {
      'Wattage': '375W',
      'Efficiency': '20.5%',
      'Weight': '19kg',
      'Warranty': '20 Years'
    }
  },
  {
    id: 'p3',
    name: '450W Polycrystalline Standard Panel',
    category: 'Solar Panels',
    description: 'Reliable polycrystalline panel for cost-effective large-scale installations. Durable frame and high mechanical load resistance.',
    price: 55000,
    image: 'https://i.postimg.cc/x8ZyZTtX/solar-king-8.png',
    wattage: 450,
    efficiency: 18.5,
    warranty: 15,
    material: 'Polycrystalline',
    specs: {
      'Wattage': '450W',
      'Efficiency': '18.5%',
      'Weight': '21.5kg',
      'Warranty': '15 Years'
    }
  },
  {
    id: 'inv1',
    name: '5KW Smart Hybrid Inverter',
    category: 'Inverters',
    description: 'Advanced hybrid inverter that manages solar, battery, and grid power seamlessly. Features built-in smart monitoring and peak shaving capability.',
    price: 350000,
    image: 'https://i.postimg.cc/8cYBYPtK/solar-king-9.png',
    warranty: 5,
    specs: {
      'Capacity': '5000W',
      'Waveform': 'Pure Sine Wave',
      'MPPT Range': '120-450VDC',
      'Warranty': '5 Years'
    },
    isBestSeller: true
  },
  {
    id: 'inv2',
    name: '3KW Pure Sine Wave Inverter',
    category: 'Inverters',
    description: 'Reliable off-grid inverter for small homes and shops. Compact design with comprehensive internal protection.',
    price: 180000,
    image: 'https://i.postimg.cc/VvvW4bBL/solar-king-10.png',
    warranty: 2,
    specs: {
      'Capacity': '3000W',
      'Waveform': 'Pure Sine Wave',
      'Warranty': '2 Years'
    }
  },
  {
    id: 'bat1',
    name: '48V 100Ah LFP Battery (LiFePO4)',
    category: 'Batteries',
    description: 'Safety-first lithium iron phosphate battery with incredible depth of discharge. Integrated Cloud BMS for remote monitoring.',
    price: 650000,
    image: 'https://i.postimg.cc/LXNVzVPN/solar-king-11.png',
    warranty: 10,
    specs: {
      'Capacity': '5.12kWh',
      'Voltage': '51.2V',
      'Cycle Life': '>6000 @ 80% DOD',
      'Warranty': '10 Years'
    },
    isRecommended: true
  },
  {
    id: 'bat2',
    name: '200Ah 12V Deep Cycle Gel Storage',
    category: 'Batteries',
    description: 'Heavy-duty deep cycle gel battery for consistent discharge. Maintenance-free sealed technology.',
    price: 125000,
    image: 'https://i.postimg.cc/d1qBkfhL/solar-king-12.png',
    warranty: 2,
    specs: {
      'Capacity': '200Ah',
      'Voltage': '12V',
      'Type': 'VRLA GEL',
      'Warranty': '2 Years'
    }
  },
  {
    id: 'kit1',
    name: 'Essential Home Solar Kit (1.5KVA)',
    category: 'Complete Solar Kits',
    description: 'Entry-level power for homes. Powers basic lights, fans, and electronics during outages.',
    price: 450000,
    image: 'https://i.postimg.cc/262x4xvD/solar-king-13.png',
    isRecommended: true
  },
  {
    id: 'kit2',
    name: 'Full Home Power Solution (5KVA)',
    category: 'Complete Solar Kits',
    description: 'Robust whole-house solution capable of running cooling systems and high-draw appliances.',
    price: 2800000,
    image: 'https://i.postimg.cc/7hhnXT1R/solar-king-14.webp',
    isBestSeller: true
  },
  {
    id: 'ins1',
    name: '5KW Professional Installation',
    category: 'Installation Packages',
    description: 'Expert on-site installation including rail mounting, wiring, safety breakers, and final commissioning.',
    price: 75000,
    image: 'https://i.postimg.cc/PxrWr87v/solar-king-3.png'
  }
];

export const WHATSAPP_NUMBER = '2347038644539';

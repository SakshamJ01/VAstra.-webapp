import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Product } from '../models/product.js';
import { User } from '../models/user.js';
import { Store } from '../models/store.js';
import { Article } from '../models/article.js';
import { Order } from '../models/order.js';

const productsData = [
  {
    name: 'Ivory Embroidered Kurta Set',
    slug: 'ivory-embroidered-kurta-set',
    description: 'A softly tailored kurta set with tonal embroidery, made for festive lunches and family gatherings.',
    price: 4299,
    salePrice: 3499,
    category: 'women',
    subcategory: 'Kurta Sets',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    stock: 18,
    featured: true,
    newArrival: true,
    bestseller: true,
    tags: ['festive', 'embroidered', 'kurta', 'women'],
  },
  {
    name: 'Terracotta Silk Saree',
    slug: 'terracotta-silk-saree',
    description: 'A graceful saree in earthy terracotta with a subtle woven border and fluid drape.',
    price: 6999,
    salePrice: 5599,
    category: 'women',
    subcategory: 'Sarees',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['Free Size'],
    colors: ['Terracotta', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=900&q=85',
    stock: 11,
    featured: true,
    newArrival: false,
    bestseller: true,
    tags: ['saree', 'silk', 'festive', 'wedding'],
  },
  {
    name: 'Charcoal Linen Bandhgala',
    slug: 'charcoal-linen-bandhgala',
    description: 'A modern bandhgala jacket cut in breathable linen for refined occasion dressing.',
    price: 5499,
    category: 'men',
    subcategory: 'Jackets',
    brand: 'VAStra',
    gender: 'men',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Black'],
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
    stock: 15,
    featured: true,
    newArrival: true,
    bestseller: false,
    tags: ['bandhgala', 'linen', 'occasion', 'men'],
  },
  {
    name: 'White Cotton Kurta',
    slug: 'white-cotton-kurta',
    description: 'A crisp cotton kurta with a clean placket and relaxed everyday fit.',
    price: 1999,
    salePrice: 1599,
    category: 'men',
    subcategory: 'Kurtas',
    brand: 'VAStra',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Ivory'],
    images: [
      'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=900&q=85',
    stock: 32,
    featured: false,
    newArrival: false,
    bestseller: true,
    tags: ['cotton', 'kurta', 'everyday', 'men'],
  },
  {
    name: 'Marigold Lehenga Set',
    slug: 'marigold-lehenga-set',
    description: 'A festive lehenga set with warm color, elegant flare, and a lightweight dupatta.',
    price: 8999,
    salePrice: 7499,
    category: 'women',
    subcategory: 'Lehengas',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['S', 'M', 'L'],
    colors: ['Yellow', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1585488434465-256a72d0d20b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1585488434465-256a72d0d20b?auto=format&fit=crop&w=900&q=85',
    stock: 7,
    featured: true,
    newArrival: true,
    bestseller: false,
    tags: ['lehenga', 'festive', 'wedding', 'women'],
  },
  {
    name: 'Kids Printed Kurta Set',
    slug: 'kids-printed-kurta-set',
    description: 'Soft cotton occasionwear with playful print details and easy movement.',
    price: 1799,
    category: 'kids',
    subcategory: 'Kurta Sets',
    brand: 'VAStra',
    gender: 'kids',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Blue', 'White'],
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=900&q=85',
    stock: 24,
    featured: true,
    newArrival: false,
    bestseller: true,
    tags: ['kids', 'cotton', 'kurta', 'festive'],
  },
  {
    name: 'Block Print Cushion Pair',
    slug: 'block-print-cushion-pair',
    description: 'A pair of hand-block inspired cotton cushion covers for warm, layered homes.',
    price: 1299,
    salePrice: 999,
    category: 'home',
    subcategory: 'Soft Furnishing',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['16 x 16'],
    colors: ['Indigo', 'Ivory'],
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
    stock: 40,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['home', 'cushion', 'block print', 'decor'],
  },
  {
    name: 'Handloom Table Runner',
    slug: 'handloom-table-runner',
    description: 'A textured table runner with a quiet woven pattern for festive and everyday tables.',
    price: 1499,
    category: 'home',
    subcategory: 'Dining',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['72 in'],
    colors: ['Natural', 'Rust'],
    images: [
      'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=85',
    stock: 28,
    featured: false,
    newArrival: false,
    bestseller: true,
    tags: ['home', 'dining', 'handloom', 'festive'],
  },
  {
    name: 'Burgundy Chanderi Dupatta',
    slug: 'burgundy-chanderi-dupatta',
    description: 'A light Chanderi dupatta that adds rich color and soft shine to everyday sets.',
    price: 2299,
    category: 'women',
    subcategory: 'Dupattas',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['Free Size'],
    colors: ['Burgundy'],
    images: [
      'https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?auto=format&fit=crop&w=900&q=85',
    stock: 17,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['dupatta', 'chanderi', 'burgundy', 'women'],
  },
  {
    name: 'Navy Nehru Waistcoat',
    slug: 'navy-nehru-waistcoat',
    description: 'A versatile waistcoat with a sharp neckline, made to pair with kurtas and shirts.',
    price: 3299,
    salePrice: 2799,
    category: 'men',
    subcategory: 'Waistcoats',
    brand: 'VAStra',
    gender: 'men',
    sizes: ['M', 'L', 'XL'],
    colors: ['Navy'],
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85',
    stock: 20,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['nehru', 'waistcoat', 'men', 'occasion'],
  },
  {
    name: 'Girls Floral Anarkali',
    slug: 'girls-floral-anarkali',
    description: 'A bright, comfortable Anarkali for celebrations, birthdays, and family functions.',
    price: 2499,
    category: 'kids',
    subcategory: 'Dresses',
    brand: 'VAStra',
    gender: 'kids',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    colors: ['Pink', 'Mint'],
    images: [
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=85',
    stock: 13,
    featured: false,
    newArrival: false,
    bestseller: true,
    tags: ['kids', 'anarkali', 'floral', 'festive'],
  },
  {
    name: 'Woven Cotton Throw',
    slug: 'woven-cotton-throw',
    description: 'A soft woven throw for bedrooms, reading corners, and layered living rooms.',
    price: 2699,
    salePrice: 2199,
    category: 'home',
    subcategory: 'Soft Furnishing',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['50 x 60'],
    colors: ['Rust', 'Natural'],
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
    stock: 19,
    featured: true,
    newArrival: true,
    bestseller: false,
    tags: ['home', 'throw', 'cotton', 'decor'],
  },
  // Expanded Products to reach 20-30 Products
  {
    name: 'Emerald Silk Banarasi Saree',
    slug: 'emerald-silk-banarasi-saree',
    description: 'A stunning handwoven emerald green Banarasi silk saree with gold zari work.',
    price: 12999,
    salePrice: 10999,
    category: 'women',
    subcategory: 'Sarees',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['Free Size'],
    colors: ['Emerald', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=900&q=85',
    stock: 5,
    featured: true,
    newArrival: true,
    bestseller: true,
    tags: ['saree', 'silk', 'banarasi', 'wedding'],
  },
  {
    name: 'Peach Chiffon Printed Saree',
    slug: 'peach-chiffon-printed-saree',
    description: 'A lightweight peach chiffon saree with printed floral motifs, perfect for summer outings.',
    price: 3499,
    category: 'women',
    subcategory: 'Sarees',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['Free Size'],
    colors: ['Peach', 'Floral'],
    images: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
    stock: 14,
    featured: false,
    newArrival: false,
    bestseller: false,
    tags: ['saree', 'chiffon', 'floral', 'summer'],
  },
  {
    name: 'Mustard Linen Nehru Jacket',
    slug: 'mustard-linen-nehru-jacket',
    description: 'Comfortable linen Nehru jacket in mustard yellow with classic wooden buttons.',
    price: 3999,
    salePrice: 3299,
    category: 'men',
    subcategory: 'Jackets',
    brand: 'VAStra',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Mustard', 'Yellow'],
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
    stock: 9,
    featured: true,
    newArrival: false,
    bestseller: true,
    tags: ['jackets', 'nehru', 'linen', 'men'],
  },
  {
    name: 'Royal Blue Silk Kurta',
    slug: 'royal-blue-silk-kurta',
    description: 'Elevate your festive wardrobe with this royal blue art silk kurta featuring a subtle neck design.',
    price: 2999,
    category: 'men',
    subcategory: 'Kurtas',
    brand: 'VAStra',
    gender: 'men',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85',
    stock: 22,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['kurta', 'silk', 'festive', 'men'],
  },
  {
    name: 'Teal Block Print Kurta Set',
    slug: 'teal-block-print-kurta-set',
    description: 'Women teal green block printed A-line kurta set with printed pants and chiffon dupatta.',
    price: 3899,
    salePrice: 2999,
    category: 'women',
    subcategory: 'Kurta Sets',
    brand: 'VAStra',
    gender: 'women',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Teal', 'Blue'],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    stock: 12,
    featured: false,
    newArrival: false,
    bestseller: true,
    tags: ['kurta', 'teal', 'block print', 'women'],
  },
  {
    name: 'Kids Silk Sherwani',
    slug: 'kids-silk-sherwani',
    description: 'A miniature royal sherwani in gold and maroon silk for special wedding occasions.',
    price: 3299,
    salePrice: 2799,
    category: 'kids',
    subcategory: 'Sherwanis',
    brand: 'VAStra',
    gender: 'kids',
    sizes: ['4-5Y', '6-7Y', '8-9Y'],
    colors: ['Gold', 'Maroon'],
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=900&q=85',
    stock: 8,
    featured: true,
    newArrival: true,
    bestseller: false,
    tags: ['sherwani', 'kids', 'silk', 'wedding'],
  },
  {
    name: 'Brass Hand-crafted Diya Set',
    slug: 'brass-hand-crafted-diya-set',
    description: 'Traditional solid brass diya stand (set of 2) to light up your home during festivities.',
    price: 2499,
    salePrice: 1999,
    category: 'home',
    subcategory: 'Decor',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['One Size'],
    colors: ['Gold', 'Brass'],
    images: [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=85',
    stock: 25,
    featured: true,
    newArrival: false,
    bestseller: true,
    tags: ['diya', 'brass', 'decor', 'home', 'festive'],
  },
  {
    name: 'Woven Cotton Bedspread',
    slug: 'woven-cotton-bedspread',
    description: 'Soft, heavy-knit pure cotton bedspread in a neutral beige palette.',
    price: 4500,
    category: 'home',
    subcategory: 'Soft Furnishing',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['Double', 'King'],
    colors: ['Beige', 'Ivory'],
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
    stock: 15,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['bedspread', 'cotton', 'home', 'decor'],
  },
  {
    name: 'Boys Cotton Kurta Pyjama',
    slug: 'boys-cotton-kurta-pyjama',
    description: 'Traditional solid orange cotton kurta set paired with comfortable white pyjamas.',
    price: 1499,
    category: 'kids',
    subcategory: 'Kurta Sets',
    brand: 'VAStra',
    gender: 'kids',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Orange', 'White'],
    images: [
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=85',
    stock: 30,
    featured: false,
    newArrival: false,
    bestseller: true,
    tags: ['kids', 'kurta', 'everyday', 'cotton'],
  },
  {
    name: 'Terracotta Hand-painted Vases',
    slug: 'terracotta-hand-painted-vases',
    description: 'Set of 3 hand-painted traditional earthen pots for home accents.',
    price: 1899,
    salePrice: 1499,
    category: 'home',
    subcategory: 'Decor',
    brand: 'VAStra Home',
    gender: 'home',
    sizes: ['Set of 3'],
    colors: ['Terracotta', 'Multi'],
    images: [
      'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=85',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=85',
    stock: 20,
    featured: false,
    newArrival: true,
    bestseller: false,
    tags: ['vase', 'decor', 'terracotta', 'home'],
  },
];

const storesData = [
  {
    city: 'Jaipur',
    name: 'VAStra Flagship Store - Jaipur',
    address: '12, Malviya Nagar Sector 4, Opposite G T Mall, Jaipur, Rajasthan 302017',
    phone: '+91 141 2720983',
    hours: '10:30 AM - 9:00 PM (Daily)',
    mapUrl: 'https://maps.google.com/?q=Malviya+Nagar+Jaipur+Rajasthan',
  },
  {
    city: 'Patna',
    name: 'VAStra Heritage Store - Patna',
    address: 'First Floor, Maurya Lok Complex, Dak Bungalow Road, Patna, Bihar 800001',
    phone: '+91 612 2223849',
    hours: '11:00 AM - 8:30 PM (Closed on Mondays)',
    mapUrl: 'https://maps.google.com/?q=Maurya+Lok+Complex+Patna+Bihar',
  },
  {
    city: 'Ranchi',
    name: 'VAStra Retail Hub - Ranchi',
    address: 'Ground Floor, Gel Church Complex, Main Road, Ranchi, Jharkhand 834001',
    phone: '+91 651 2331908',
    hours: '10:30 AM - 9:00 PM (Daily)',
    mapUrl: 'https://maps.google.com/?q=Gel+Church+Complex+Ranchi+Jharkhand',
  },
  {
    city: 'Jamshedpur',
    name: 'VAStra Style Studio - Jamshedpur',
    address: 'Plot 4, Bistupur Market Area, Opposite Regal Mansion, Jamshedpur, Jharkhand 831001',
    phone: '+91 657 2423981',
    hours: '10:30 AM - 8:30 PM (Daily)',
    mapUrl: 'https://maps.google.com/?q=Bistupur+Jamshedpur+Jharkhand',
  },
  {
    city: 'Muzaffarpur',
    name: 'VAStra Showroom - Muzaffarpur',
    address: 'Moti Jheel Road, Next to Central Bank Building, Muzaffarpur, Bihar 842001',
    phone: '+91 621 2243890',
    hours: '11:00 AM - 9:00 PM (Daily)',
    mapUrl: 'https://maps.google.com/?q=Moti+Jheel+Muzaffarpur+Bihar',
  },
];

const articlesData = [
  {
    title: 'The Art of Choosing the Perfect Silk Saree',
    slug: 'art-choosing-perfect-silk-saree',
    category: 'Style Guides',
    excerpt: 'Drapes, weaves, and zari types — dynamic tips to help you select a timeless legacy piece.',
    content: '<p>Silk sarees have always occupied a sacred space in Indian closets. Far more than mere yards of cloth, they represent family histories passed down through generations. When searching for the perfect silk saree, whether for weddings or festive celebrations, one must inspect three core elements: weave purity, border weight, and zari type.</p><p>First, verify the purity of the silk. Handloom silk possesses minor irregularities that make each weave unique. Second, consider the drape — Kanjeevarams offer structured, heavy borders, while Chanderis and Banarasis carry lightweight, fluid flows. Lastly, check the zari thread: look for tested gold or silver threads with close-knit alignments.</p>',
    image: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Contemporary Fits Rooted in Traditional Craft',
    slug: 'contemporary-fits-traditional-craft',
    category: 'Fashion Stories',
    excerpt: 'How modern Indian fashion blends historic handloom block printing with sleek urban kurtas.',
    content: '<p>The modern Indian closet is evolving. No longer limited to either purely Western ensembles or elaborate ethnicwear, today’s style is fluid. Kurtas cut from hand-block printed indigo, linen bandhgalas styled over crop pants, and asymmetrical waistcoats are taking center stage in workspaces and informal gatherings alike.</p><p>This shift represents a democratization of heritage: bringing craft block prints, breathable handlooms, and comfort-driven fits into our everyday lives.</p>',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Festive Home Decor: Lighting and Textile Essentials',
    slug: 'festive-home-decor-textiles',
    category: 'Festive Trends',
    excerpt: 'Transform your gathering spaces with heavy woven throws, hand-carved brass, and block print accents.',
    content: '<p>As the holiday season approaches, our focus shifts back inward to the home. Bringing warmth into shared rooms is easily achieved without massive renovations. Instead, look to layering textures: a handloom table runner, heavy cotton-knit throw blankets, and solid brass diyas reflecting soft light against warm walls.</p>',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
  },
];

async function seedDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('ERROR: MONGODB_URI env variable is not defined.');
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB database for seeding...');
    await mongoose.connect(uri);
    console.log('Connected. Cleaning up old collections...');

    await User.deleteMany({});
    await Product.deleteMany({});
    await Store.deleteMany({});
    await Article.deleteMany({});
    await Order.deleteMany({});

    console.log('Collections cleared.');

    // Seed Users
    console.log('Hashing passwords and seeding users...');
    const salt = await bcrypt.genSalt(10);
    const customerPasswordHash = await bcrypt.hash('customer123', salt);
    const adminPasswordHash = await bcrypt.hash('admin123', salt);

    const users = await User.insertMany([
      {
        name: 'Saksham Kumar',
        email: 'saksham@vastra.com',
        passwordHash: customerPasswordHash,
        phone: '9876543210',
        role: 'customer',
        addresses: [
          { street: '45 Lal Bazar Street', city: 'Kolkata', state: 'West Bengal', pincode: '700001', isDefault: true },
        ],
      },
      {
        name: 'Admin Developer',
        email: 'admin@vastra.com',
        passwordHash: adminPasswordHash,
        phone: '8765432109',
        role: 'admin',
        addresses: [],
      },
      {
        name: 'Staff Manager',
        email: 'staff@vastra.com',
        passwordHash: adminPasswordHash,
        phone: '7654321098',
        role: 'admin',
        addresses: [],
      },
      {
        name: 'Aishwarya Singh',
        email: 'aishwarya@test.com',
        passwordHash: customerPasswordHash,
        phone: '9988776655',
        role: 'customer',
        addresses: [],
      },
      {
        name: 'Rohan Sharma',
        email: 'rohan@test.com',
        passwordHash: customerPasswordHash,
        phone: '9898989898',
        role: 'customer',
        addresses: [],
      },
    ]);
    console.log(`Seeded ${users.length} users (2 admins, 3 customers).`);

    // Seed Products
    const seededProducts = await Product.insertMany(productsData);
    console.log(`Seeded ${seededProducts.length} products.`);

    // Seed Stores
    const seededStores = await Store.insertMany(storesData);
    console.log(`Seeded ${seededStores.length} stores.`);

    // Seed Articles
    const seededArticles = await Article.insertMany(articlesData);
    console.log(`Seeded ${seededArticles.length} journal articles.`);

    // Seed Sample Orders (to populate statistics)
    console.log('Seeding sample orders for metrics...');
    const sampleProduct1 = seededProducts[0];
    const sampleProduct2 = seededProducts[1];
    const sampleProduct3 = seededProducts[2];

    const customerUser = users[0];

    const orderData = [
      {
        user: customerUser._id,
        items: [
          {
            product: sampleProduct1._id,
            name: sampleProduct1.name,
            price: sampleProduct1.salePrice || sampleProduct1.price,
            quantity: 1,
            size: 'M',
            color: 'Ivory',
          },
          {
            product: sampleProduct2._id,
            name: sampleProduct2.name,
            price: sampleProduct2.salePrice || sampleProduct2.price,
            quantity: 1,
            size: 'Free Size',
            color: 'Terracotta',
          },
        ],
        shippingAddress: {
          street: '45 Lal Bazar Street',
          city: 'Kolkata',
          state: 'West Bengal',
          pincode: '700001',
        },
        subtotal: 9098,
        discount: 0,
        shipping: 0,
        total: 9098,
        paymentStatus: 'Paid',
        orderStatus: 'Delivered',
      },
      {
        user: customerUser._id,
        items: [
          {
            product: sampleProduct3._id,
            name: sampleProduct3.name,
            price: sampleProduct3.price,
            quantity: 1,
            size: 'L',
            color: 'Charcoal',
          },
        ],
        shippingAddress: {
          street: '45 Lal Bazar Street',
          city: 'Kolkata',
          state: 'West Bengal',
          pincode: '700001',
        },
        subtotal: 5499,
        discount: 500,
        shipping: 100,
        total: 5099,
        paymentStatus: 'Paid',
        orderStatus: 'Shipped',
      },
      {
        user: users[3]._id,
        items: [
          {
            product: sampleProduct1._id,
            name: sampleProduct1.name,
            price: sampleProduct1.salePrice || sampleProduct1.price,
            quantity: 2,
            size: 'S',
            color: 'Ivory',
          },
        ],
        shippingAddress: {
          street: 'Block G Sector 5',
          city: 'Patna',
          state: 'Bihar',
          pincode: '800001',
        },
        subtotal: 6998,
        discount: 0,
        shipping: 0,
        total: 6998,
        paymentStatus: 'Pending',
        orderStatus: 'Pending',
      },
    ];

    await Order.insertMany(orderData);
    console.log('Seeded 3 sample orders.');

    console.log('Database seeding successfully completed.');
    process.exit(0);
  } catch (error) {
    console.error('ERROR: Seeding database failed:', error);
    process.exit(1);
  }
}

void seedDatabase();

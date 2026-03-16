/**
 * Seed script for MongoDB
 * Run: npx ts-node -r tsconfig-paths/register src/database/seed.ts
 */
import { connect, Types } from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();

async function seed() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI not set');
    process.exit(1);
  }

  const conn = await connect(uri);
  const db = conn.connection.db;
  if (!db) {
    console.error('Could not get database');
    process.exit(1);
  }

  // Categories
  const categories = [
    {
      _id: new Types.ObjectId(),
      name: 'Sữa rửa mặt',
      slug: 'sua-rua-mat',
      icon: '🧴',
    },
    {
      _id: new Types.ObjectId(),
      name: 'Kem dưỡng',
      slug: 'kem-duong',
      icon: '🧴',
    },
    {
      _id: new Types.ObjectId(),
      name: 'Kem trị mụn',
      slug: 'kem-tri-mun',
      icon: '💊',
    },
    {
      _id: new Types.ObjectId(),
      name: 'Trị thâm',
      slug: 'tri-tham',
      icon: '✨',
    },
    { _id: new Types.ObjectId(), name: 'Trị nám', slug: 'tri-nam', icon: '🌸' },
    {
      _id: new Types.ObjectId(),
      name: 'Tẩy trang',
      slug: 'tay-trang',
      icon: '💧',
    },
    { _id: new Types.ObjectId(), name: 'Son', slug: 'son', icon: '💄' },
    { _id: new Types.ObjectId(), name: 'Serum', slug: 'serum', icon: '💎' },
    { _id: new Types.ObjectId(), name: 'Mask', slug: 'mask', icon: '🎭' },
  ];
  await db.collection('categories').deleteMany({});
  await db.collection('categories').insertMany(categories);
  console.log('✅ Categories seeded');

  // Brands
  const brands = [
    {
      _id: new Types.ObjectId(),
      name: 'La Roche-Posay',
      slug: 'la-roche-posay',
    },
    { _id: new Types.ObjectId(), name: 'CeraVe', slug: 'cerave' },
    { _id: new Types.ObjectId(), name: 'The Ordinary', slug: 'the-ordinary' },
    { _id: new Types.ObjectId(), name: 'Innisfree', slug: 'innisfree' },
    { _id: new Types.ObjectId(), name: 'Laneige', slug: 'laneige' },
  ];
  await db.collection('brands').deleteMany({});
  await db.collection('brands').insertMany(brands);
  console.log('✅ Brands seeded');

  // Products
  const products = [
    {
      _id: new Types.ObjectId(),
      name: 'Sữa rửa mặt La Roche-Posay Effaclar',
      sku: 'LRP-EFF-200',
      slug: 'sua-rua-mat-la-roche-posay-effaclar',
      categoryIds: [categories[0]._id],
      brandId: brands[0]._id,
      gallery: [
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
      ],
      description: 'Sữa rửa mặt cho da dầu mụn, làm sạch sâu lỗ chân lông.',
      price: 395000,
      salePrice: 350000,
      stock: 120,
      tags: ['da dầu', 'da mụn'],
      attributes: [{ key: 'Dung tích', value: '200ml' }],
      avgRating: 4.7,
      reviewCount: 128,
    },
    {
      _id: new Types.ObjectId(),
      name: 'CeraVe Moisturizing Cream',
      sku: 'CV-MC-453',
      slug: 'cerave-moisturizing-cream',
      categoryIds: [categories[1]._id],
      brandId: brands[1]._id,
      gallery: [
        'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400',
      ],
      description:
        'Kem dưỡng ẩm phục hồi da, chứa ceramides và hyaluronic acid.',
      price: 450000,
      stock: 80,
      tags: ['da khô', 'phục hồi'],
      attributes: [{ key: 'Dung tích', value: '453g' }],
      avgRating: 4.8,
      reviewCount: 256,
    },
    {
      _id: new Types.ObjectId(),
      name: 'The Ordinary Niacinamide 10% + Zinc 1%',
      sku: 'TO-NIA-30',
      slug: 'the-ordinary-niacinamide',
      categoryIds: [categories[7]._id, categories[2]._id],
      brandId: brands[2]._id,
      gallery: [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
      ],
      description: 'Serum giảm mụn, kiểm soát dầu và se khít lỗ chân lông.',
      price: 220000,
      salePrice: 180000,
      stock: 200,
      tags: ['serum', 'da mụn', 'da dầu'],
      attributes: [{ key: 'Dung tích', value: '30ml' }],
      avgRating: 4.6,
      reviewCount: 512,
    },
    {
      _id: new Types.ObjectId(),
      name: 'Innisfree Green Tea Seed Serum',
      sku: 'INF-GTS-80',
      slug: 'innisfree-green-tea-seed-serum',
      categoryIds: [categories[7]._id],
      brandId: brands[3]._id,
      gallery: [
        'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400',
      ],
      description: 'Serum dưỡng ẩm từ trà xanh Jeju, cấp ẩm tức thì.',
      price: 520000,
      stock: 60,
      tags: ['dưỡng ẩm', 'trà xanh'],
      attributes: [{ key: 'Dung tích', value: '80ml' }],
      avgRating: 4.5,
      reviewCount: 89,
    },
    {
      _id: new Types.ObjectId(),
      name: 'Laneige Lip Sleeping Mask',
      sku: 'LAN-LSM-20',
      slug: 'laneige-lip-sleeping-mask',
      categoryIds: [categories[8]._id],
      brandId: brands[4]._id,
      gallery: [
        'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
      ],
      description: 'Mặt nạ ngủ môi dưỡng ẩm, làm mềm môi suốt đêm.',
      price: 480000,
      salePrice: 420000,
      stock: 150,
      tags: ['môi', 'dưỡng ẩm'],
      attributes: [{ key: 'Dung tích', value: '20g' }],
      avgRating: 4.9,
      reviewCount: 340,
    },
  ];
  await db.collection('products').deleteMany({});
  await db.collection('products').insertMany(products);
  console.log('✅ Products seeded');

  // Banners
  const banners = [
    {
      _id: new Types.ObjectId(),
      title: 'Flash Sale Mùa Hè',
      desktopImage:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200',
      mobileImage:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600',
      cta: '/catalog?sale=true',
      priority: 10,
    },
    {
      _id: new Types.ObjectId(),
      title: 'Bộ sưu tập Serum',
      desktopImage:
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200',
      mobileImage:
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600',
      cta: '/catalog?category=serum',
      priority: 5,
    },
  ];
  await db.collection('banners').deleteMany({});
  await db.collection('banners').insertMany(banners);
  console.log('✅ Banners seeded');

  // Campaigns
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const campaigns = [
    {
      _id: new Types.ObjectId(),
      name: 'Flash Sale Hè 2024',
      type: 'daily',
      discountPercent: 20,
      startTime: now,
      endTime: tomorrow,
      productIds: [products[0]._id, products[2]._id, products[4]._id],
      categoryIds: [],
      status: 'active',
    },
    {
      _id: new Types.ObjectId(),
      name: 'Serum Fest',
      type: 'category',
      discountPercent: 15,
      startTime: now,
      endTime: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      productIds: [],
      categoryIds: [categories[7]._id],
      status: 'active',
    },
  ];
  await db.collection('campaigns').deleteMany({});
  await db.collection('campaigns').insertMany(campaigns);
  console.log('✅ Campaigns seeded');

  await conn.disconnect();
  console.log('🎉 Seed complete');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

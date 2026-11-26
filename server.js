const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const COMPANY_ORIGIN_ADDRESS = 'Craft Heritage Tower, 18 Johari Bazar Road, Jaipur, Rajasthan 302003, India';
const DATA_FILE = path.join(__dirname, 'store-data.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

const SEED_DATA = {
  users: [
    {
      id: 'USR-1001',
      name: 'Aarav Kulkarni',
      phone: '+91 98765 43210',
      vipTier: 'VIP1',
      creditScore: 100,
      balance: 25450.0,
      status: 'Active',
      address: '42 Residency Road, Shanthala Nagar, Bengaluru, KA 560025',
      trackingNumber: 'KKD-IN-8849201',
      deliveryStatus: 'In Transit — Bengaluru Hub',
      passwordMasked: '••••••••••',
      lastLogin: '26 Nov 2026, 03:42 PM'
    },
    {
      id: 'USR-1002',
      name: 'Meera Nair',
      phone: '+91 98111 22334',
      vipTier: 'VIP3',
      creditScore: 96,
      balance: 48900.0,
      status: 'Active',
      address: '19 Marine Drive Heritage Lane, Kochi, KL 682001',
      trackingNumber: 'KKD-IN-8849318',
      deliveryStatus: 'Out for Delivery',
      passwordMasked: '••••••••••••',
      lastLogin: '26 Nov 2026, 01:15 PM'
    },
    {
      id: 'USR-1003',
      name: 'Rohan Deshmukh',
      phone: '+91 97654 32109',
      vipTier: 'VIP2',
      creditScore: 78,
      balance: 6250.0,
      status: 'Frozen',
      address: '88 FC Road Craft Arcade, Pune, MH 411004',
      trackingNumber: 'KKD-IN-8849405',
      deliveryStatus: 'Packed at Jaipur Guild',
      passwordMasked: '•••••••••',
      lastLogin: '24 Nov 2026, 07:28 PM'
    },
    {
      id: 'USR-1004',
      name: 'Kavita Joshi',
      phone: '+91 99201 55432',
      vipTier: 'VIP4',
      creditScore: 100,
      balance: 82300.0,
      status: 'Active',
      address: '14 Johari Craft Enclave, Jaipur, RJ 302003',
      trackingNumber: 'KKD-IN-8849522',
      deliveryStatus: 'Delivered',
      passwordMasked: '•••••••••••••',
      lastLogin: '26 Nov 2026, 04:01 PM'
    }
  ],
  products: [
    {
      code: 'IND-101',
      name: 'Banarasi Katan Silk Saree',
      category: 'Textiles',
      origin: 'Varanasi, Uttar Pradesh',
      artisan: 'Ustad Zubair Ansari (3rd Gen Weaver)',
      price: 6850,
      material: '100% Pure Mulberry Katan Silk & Gold Zari',
      dimensions: '6.3 Meters (Includes 0.8m Blouse Piece)',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80',
      description: 'Handwoven over 18 days on a traditional pit loom using pure zari brocade motifs inspired by Mughal floral jaal.'
    },
    {
      code: 'IND-102',
      name: 'Jaipur Blue Pottery Royal Vase',
      category: 'Decor',
      origin: 'Jaipur, Rajasthan',
      artisan: 'Kripal Singh Pottery Guild',
      price: 2450,
      material: 'Quartz Stone Powder, Multani Mitti & Natural Cobalt',
      dimensions: 'Height: 30 cm • Diameter: 16 cm',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80',
      description: 'Zero-clay Persian-Rajasthani glazed ceramic fired at low temperatures with hand-painted cobalt and turquoise lotus arabesques.'
    },
    {
      code: 'IND-103',
      name: 'Bastar Dhokra Brass Dancing Figurine',
      category: 'Decor',
      origin: 'Kondagaon, Chhattisgarh',
      artisan: 'Bastar Tribal Metal Guild',
      price: 3750,
      material: 'Lost-Wax Bell Metal (Brass & Bronze Alloy)',
      dimensions: 'Height: 22 cm • Width: 14 cm • Weight: 1.4 kg',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=700&q=80',
      description: 'Cast using the 4,000-year-old ancient lost-wax (Cire Perdue) technique; every single clay mold is broken after casting.'
    },
    {
      code: 'IND-104',
      name: 'Kashmiri Sozni Pashmina Shawl',
      category: 'Textiles',
      origin: 'Srinagar, Jammu & Kashmir',
      artisan: 'Farooq Ahmad Dar Handloom Cooperative',
      price: 8900,
      material: '100% Ladakhi Changthangi Cashmere Wool',
      dimensions: '200 cm × 100 cm • Featherweight 145g',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=700&q=80',
      description: 'Hand-spun on a wooden charkha and embroidered with delicate Sozni needlework depicting traditional Chinar leaves.'
    },
    {
      code: 'IND-105',
      name: 'Channapatna Lacquer Wooden Toys',
      category: 'Folk Art',
      origin: 'Channapatna, Karnataka',
      artisan: 'Bavikere Craft Cluster (GI Tagged)',
      price: 1490,
      material: 'Seasoned Ivory Wood & Organic Vegetable Dyes',
      dimensions: 'Set of 7 Figurines • Box: 28 × 18 cm',
      featured: false,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80',
      description: 'Turned on hand lathes and polished with natural screw-pine leaves, turmeric, and kumkum lacquer — 100% child-safe.'
    },
    {
      code: 'IND-106',
      name: 'Madhubani Mithila Tree of Life Painting',
      category: 'Folk Art',
      origin: 'Madhubani, Bihar',
      artisan: 'Sita Devi Heritage Collective',
      price: 3200,
      material: 'Handmade Cotton Paper & Natural Mineral Pigments',
      dimensions: '56 cm × 38 cm (Unframed)',
      featured: false,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=700&q=80',
      description: 'Painted with bamboo twigs and natural ochre, indigo, and vermilion celebrating harmony between nature and cosmic energy.'
    },
    {
      code: 'IND-107',
      name: 'Hand-Tooled Kolhapuri Leather Chappals',
      category: 'Textiles',
      origin: 'Kolhapur, Maharashtra',
      artisan: 'Subhashrao Footwear Artisans',
      price: 1850,
      material: 'Vegetable-Tanned Bagru Leather & Cotton Cord',
      dimensions: 'Sizes UK 6–11 • Hand-Braided Veni Strap',
      featured: false,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80',
      description: 'Crafted without a single iron nail; cured with natural haritaki fruit extracts and hand-punched geometric medallions.'
    },
    {
      code: 'IND-108',
      name: 'Kutch Mirror-Work Cushion Set (Pair)',
      category: 'Textiles',
      origin: 'Bhuj, Gujarat',
      artisan: 'Rabari Women Embroidery Guild',
      price: 1650,
      material: 'Handloom Kala Cotton & Hand-Cut Abhla Mirrors',
      dimensions: '40 cm × 40 cm (Set of 2 Covers)',
      featured: false,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80',
      description: 'Intricate chain-stitch embroidery encasing shimmering glass mirrors in vibrant desert-sunset hues.'
    },
    {
      code: 'IND-109',
      name: 'Tanjore Gold-Leaf Collector Krishna Panel',
      category: 'Folk Art',
      origin: 'Thanjavur, Tamil Nadu',
      artisan: 'Rajeshwaran Sthapathi',
      price: 12400,
      material: '22K Gold Foil, Chalk Gesso & Teak Wood',
      dimensions: '38 cm × 30 cm',
      featured: false,
      favoriteOnly: true,
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=700&q=80',
      description: 'Exclusive code-lookup edition crafted with raised gesso relief and genuine gold foil; hidden from standard catalog browsing.'
    }
  ],
  auditLogs: [
    {
      id: 'AUD-901',
      time: 'Today, 04:02 PM',
      userName: 'Kavita Joshi',
      phone: '+91 99201 55432',
      summary: 'Verified VIP4 & Credit Score 100 on artisan catalog checkout'
    }
  ]
};

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      return {
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : SEED_DATA.users,
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : SEED_DATA.products,
        auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : SEED_DATA.auditLogs
      };
    }
  } catch (err) {
    console.error('Failed to load store-data.json:', err.message);
  }
  saveStore(SEED_DATA);
  return JSON.parse(JSON.stringify(SEED_DATA));
}

function saveStore(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save store-data.json:', err.message);
  }
}

let store = loadStore();

app.get('/api/admin/users', (req, res) => {
  const phoneQuery = (req.query.phone || '').trim().toLowerCase();
  if (!phoneQuery) return res.json(store.users);
  const digits = phoneQuery.replace(/\D/g, '');
  const filtered = store.users.filter(u =>
    u.phone.toLowerCase().includes(phoneQuery) ||
    (digits.length >= 6 && u.phone.replace(/\D/g, '').includes(digits))
  );
  res.json(filtered);
});

app.patch('/api/admin/users/:id', (req, res) => {
  const userId = req.params.id;
  const { balance, creditScore, vipTier, status, newPassword, summary } = req.body || {};
  const row = store.users.find(u => u.id === userId);
  if (!row) return res.status(404).json({ error: 'User not found' });

  if (typeof balance === 'number' && !Number.isNaN(balance)) row.balance = balance;
  if (typeof creditScore === 'number' && !Number.isNaN(creditScore)) row.creditScore = creditScore;
  if (vipTier) row.vipTier = String(vipTier).toUpperCase();
  if (status) row.status = status;
  if (newPassword) row.passwordMasked = '•'.repeat(Math.max(8, Math.min(16, String(newPassword).length)));

  const logId = 'AUD-' + Math.floor(100 + Math.random() * 899);
  const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const logSummary = summary || `Updated ${row.name} (${row.vipTier}, Credit ${row.creditScore}, ${row.status})`;
  store.auditLogs.unshift({ id: logId, time: `Today, ${nowTime}`, userName: row.name, phone: row.phone, summary: logSummary });
  store.auditLogs = store.auditLogs.slice(0, 30);

  saveStore(store);
  res.json({ updated: true, user: row });
});

app.get('/api/products', (req, res) => {
  res.json(store.products.map(r => ({
    ...r,
    featured: Boolean(r.featured),
    favoriteOnly: Boolean(r.favoriteOnly),
    photoUrl: r.image
  })));
});

app.post('/api/products', (req, res) => {
  const p = req.body || {};
  if (!p.code || !p.name) return res.status(400).json({ error: 'Product code and name are required' });

  const newProduct = {
    code: String(p.code).toUpperCase(),
    name: p.name,
    category: p.category || 'Textiles',
    origin: p.origin || 'India',
    artisan: p.artisan || 'KalaKriti Guild',
    price: Number(p.price) || 1500,
    material: p.material || 'Handmade',
    dimensions: p.dimensions || 'Standard',
    featured: Boolean(p.featured),
    favoriteOnly: Boolean(p.favoriteOnly),
    image: p.image || p.photoUrl || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80',
    description: p.description || ''
  };

  store.products.unshift(newProduct);
  saveStore(store);
  res.status(201).json({ created: true, product: newProduct });
});

app.put('/api/products/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const p = req.body || {};
  const idx = store.products.findIndex(item => item.code.toUpperCase() === code);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });

  store.products[idx] = {
    ...store.products[idx],
    ...p,
    code,
    price: Number(p.price) || store.products[idx].price,
    featured: Boolean(p.featured),
    favoriteOnly: Boolean(p.favoriteOnly),
    image: p.image || p.photoUrl || store.products[idx].image
  };

  saveStore(store);
  res.json({ updated: true, product: store.products[idx] });
});

app.get('/api/admin/logs', (req, res) => {
  res.json(store.auditLogs.slice(0, 30));
});

app.get('/api/admin/addresses', (req, res) => {
  const q = (req.query.phone || '').trim().toLowerCase();
  const digits = q.replace(/\D/g, '');
  const match = store.users.find(u =>
    u.phone.toLowerCase().includes(q) || (digits.length >= 6 && u.phone.replace(/\D/g, '').includes(digits))
  );
  if (!match) return res.status(404).json({ found: false });
  res.json({
    found: true,
    companyAddress: COMPANY_ORIGIN_ADDRESS,
    boundAddress: match.address,
    trackingNumber: match.trackingNumber,
    deliveryStatus: match.deliveryStatus,
    expectedArrival: 'Within 5 to 7 days',
    user: match
  });
});

app.listen(PORT, () => {
  console.log(`KalaKriti India server running at http://localhost:${PORT}`);
});
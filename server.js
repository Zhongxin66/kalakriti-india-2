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
app.use(express.static(__dirname, { index: 'index.html' }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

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
      name: 'Banarasi Katan Silk Brocade Dupatta',
      category: 'Textiles',
      origin: 'Varanasi, Uttar Pradesh',
      artisan: 'Master Weaver Tariq Ansari',
      price: 4850,
      material: 'Pure Mulberry Katan Silk & Real Zari',
      dimensions: '2.5m × 0.9m',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1610030469983-98e565763779?auto=format&fit=crop&w=600&q=80',
      description: 'Handwoven over 18 days on a traditional pit loom using pure zari brocade motifs inspired by Mughal floral jaal.'
    },
    {
      code: 'IND-102',
      name: 'Jaipur Blue Pottery Royal Vase',
      category: 'Pottery',
      origin: 'Jaipur, Rajasthan',
      artisan: 'Smt. Pushpa Kumari',
      price: 2290,
      material: 'Quartz Clay, Cobalt Oxide & Quartz Glaze',
      dimensions: '28 cm H × 16 cm Dia',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
      description: 'Kiln-fired turquoise and cobalt blue ceramic vessel painted by hand with traditional Persian arabesque vines.'
    },
    {
      code: 'IND-103',
      name: 'Channapatna Lacquered Wooden Horse Pair',
      category: 'Woodcraft',
      origin: 'Channapatna, Karnataka',
      artisan: 'Harish Gowda',
      price: 1450,
      material: 'Ivory Wood & Natural Vegetable Lac',
      dimensions: '21 cm H × 15 cm W',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
      description: 'Turned on a hand lathe from seasoned dudhi wood and finished with glossy, food-safe plant lac colors.'
    },
    {
      code: 'IND-104',
      name: 'Kutch Mirrorwork Embroidered Cushion Set',
      category: 'Textiles',
      origin: 'Bhujodi, Gujarat',
      artisan: 'Vankar Meghji Bhai',
      price: 2680,
      material: 'Handspun Organic Cotton & Abhla Mirrors',
      dimensions: '40 cm × 40 cm (Set of 2)',
      featured: true,
      favoriteOnly: false,
      image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?auto=format&fit=crop&w=600&q=80',
      description: 'Intricate Rabari & Ahir hand embroidery accented with hand-cut reflective mirrors and tassels.'
    },
    {
      code: 'IND-109',
      name: 'Tanjore Gold-Leaf Collector Krishna Panel',
      category: 'Art',
      origin: 'Thanjavur, Tamil Nadu',
      artisan: 'Rajeshwaran Sthapathi',
      price: 12400,
      material: '22K Gold Foil, Chalk Gesso & Teak Wood',
      dimensions: '38 cm × 30 cm',
      featured: false,
      favoriteOnly: true,
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80',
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

app.get('/api/user-status', (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  const phoneQuery = (req.query.phone || '+91 98765 43210').trim().toLowerCase();
  const digits = phoneQuery.replace(/\D/g, '');
  const match = store.users.find(u =>
    u.phone.toLowerCase().includes(phoneQuery) ||
    (digits.length >= 6 && u.phone.replace(/\D/g, '').includes(digits))
  ) || store.users[0];

  if (!match) return res.json({ found: false, status: 'Active' });
  res.json({
    found: true,
    id: match.id,
    name: match.name,
    phone: match.phone,
    status: match.status || 'Active',
    balance: match.balance,
    address: match.address
  });
});

app.get('/api/admin/users', (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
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
    image: p.image || p.photoUrl || 'https://images.unsplash.com/photo-1610030469983-98e565763779?auto=format&fit=crop&w=600&q=80',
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
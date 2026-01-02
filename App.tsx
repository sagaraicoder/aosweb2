import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Store, ShoppingBag, Search, Menu, X, Globe, Heart, Instagram, Facebook, MessageCircle, TrendingUp, User } from 'lucide-react';
import AdminPanel from './components/AdminPanel';
import StoreFront from './components/StoreFront';
import SignIn from './components/SignIn';
import CustomerSupport from './components/CustomerSupport';
import { Product, MetalRates, MaterialType, CurrencyCode, CURRENCY_SYMBOLS, Order, Banner } from './types';

// Dummy Initial Data
const INITIAL_RATES: MetalRates = { goldRate: 85.00, silverRate: 1.20 }; 
const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Imperial Gold Choker',
    material: MaterialType.GOLD,
    karat: '22K',
    color: 'Yellow Gold',
    category: 'Necklace',
    gender: 'Women',
    weight: 25.5,
    makingCharges: 12,
    makingChargesType: 'PERCENTAGE',
    stoneCharges: 50,
    stoneType: 'CZ',
    discountPercent: 5,
    stock: 5,
    description: 'An exquisite 22K gold choker featuring intricate filigree work, perfect for bridal wear.',
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop' }]
  },
  {
    id: '2',
    name: 'Sterling Silver Cufflinks',
    material: MaterialType.SILVER,
    color: 'Silver',
    category: 'Studs',
    gender: 'Men',
    weight: 12,
    makingCharges: 30,
    makingChargesType: 'FIXED',
    stoneCharges: 0,
    stoneType: 'None',
    discountPercent: 0,
    stock: 10,
    description: 'Minimalist sterling silver cufflinks that add a touch of sophistication to any suit.',
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1626245946977-17559cb315c1?q=80&w=2070&auto=format&fit=crop' }]
  },
  {
    id: '3',
    name: 'Rose Gold Solitaire Ring',
    material: MaterialType.GOLD,
    karat: '18K',
    color: 'Rose Gold',
    category: 'Rings',
    gender: 'Women',
    weight: 4.2,
    makingCharges: 45,
    makingChargesType: 'FIXED',
    stoneCharges: 0,
    stoneType: 'Natural Diamond',
    stoneWeight: 0.5,
    stonePricePerCarat: 2000,
    discountPercent: 10,
    stock: 8,
    description: 'A delicate 18K rose gold ring featuring a brilliant solitaire stone.',
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop' }]
  },
  {
    id: '4',
    name: 'White Gold Tennis Bracelet',
    material: MaterialType.GOLD,
    karat: '14K',
    color: 'White Gold',
    category: 'Bracelets',
    gender: 'Women',
    weight: 15,
    makingCharges: 10,
    makingChargesType: 'PERCENTAGE',
    stoneCharges: 0,
    stoneType: 'Lab Grown Diamond',
    stoneWeight: 2.5,
    stonePricePerCarat: 500,
    discountPercent: 0,
    stock: 3,
    description: 'Stunning 14K white gold tennis bracelet embedded with high-quality zirconia stones.',
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop' }]
  },
  {
    id: '5',
    name: 'Unisex Band Ring',
    material: MaterialType.GOLD,
    karat: '22K',
    color: 'Yellow Gold',
    category: 'Rings',
    gender: 'Unisex',
    weight: 6,
    makingCharges: 50,
    makingChargesType: 'FIXED',
    stoneCharges: 0,
    stoneType: 'None',
    discountPercent: 0,
    stock: 15,
    description: 'A classic plain band suitable for both men and women.',
    media: [{ type: 'image', url: 'https://images.unsplash.com/photo-1625906232386-3023eb258832?q=80&w=2070&auto=format&fit=crop' }]
  }
];

const INITIAL_BANNERS: Banner[] = [
    {
      id: '1',
      title: 'Tell your story etched in gold.',
      subtitle: 'Handcrafted custom jewellery designed to hold your most cherished memories.',
      imageUrl: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2069&auto=format&fit=crop',
      ctaText: 'Start Customizing'
    },
    {
      id: '2',
      title: 'The Royal Wedding Collection',
      subtitle: 'Experience the grandeur of heritage craftsmanship with our new bridal sets.',
      imageUrl: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?q=80&w=2070&auto=format&fit=crop',
      ctaText: 'View Collection'
    }
];

const App: React.FC = () => {
  const [view, setView] = useState<'admin' | 'store' | 'wishlist' | 'signin' | 'support'>('store');
  const [products, setProducts] = useState<Product[]>([]);
  const [rates, setRates] = useState<MetalRates>(INITIAL_RATES);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('luxe_products');
    const savedRates = localStorage.getItem('luxe_rates');
    const savedCurrency = localStorage.getItem('luxe_currency');
    const savedWishlist = localStorage.getItem('luxe_wishlist');
    const savedOrders = localStorage.getItem('luxe_orders');
    const savedBanners = localStorage.getItem('luxe_banners');

    if (savedProducts) {
        try {
            const parsed = JSON.parse(savedProducts);
            const migrated = parsed.map((p: any) => ({
                ...p,
                media: p.media || (p.imageUrl ? [{ type: 'image', url: p.imageUrl }] : []),
                category: p.category || 'Other',
                gender: p.gender || 'Unisex',
                makingChargesType: p.makingChargesType || 'FIXED',
                discountPercent: p.discountPercent || 0,
                stoneType: p.stoneType || (p.stoneCharges > 0 ? 'CZ' : 'None'),
                stoneWeight: p.stoneWeight || 0,
                stonePricePerCarat: p.stonePricePerCarat || 0
            }));
            setProducts(migrated);
        } catch (e) {
            setProducts(INITIAL_PRODUCTS);
        }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    if (savedRates) setRates(JSON.parse(savedRates));
    if (savedCurrency) setCurrency(savedCurrency as CurrencyCode);
    if (savedWishlist) {
      try { setWishlist(JSON.parse(savedWishlist)); } catch (e) { setWishlist([]); }
    }
    if (savedOrders) {
        try { setOrders(JSON.parse(savedOrders)); } catch (e) { setOrders([]); }
    }
    if (savedBanners) {
        try { setBanners(JSON.parse(savedBanners)); } catch (e) { setBanners(INITIAL_BANNERS); }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('luxe_products', JSON.stringify(products));
      localStorage.setItem('luxe_rates', JSON.stringify(rates));
      localStorage.setItem('luxe_currency', currency);
      localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
      localStorage.setItem('luxe_orders', JSON.stringify(orders));
      localStorage.setItem('luxe_banners', JSON.stringify(banners));
    }
  }, [products, rates, currency, wishlist, orders, banners, isLoaded]);

  const handleAddProduct = (product: Product) => setProducts(prev => [...prev, product]);
  const handleEditProduct = (updatedProduct: Product) => setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  const handleDeleteProduct = (productId: string) => {
    if(window.confirm("Are you sure you want to delete this product?")) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      setWishlist(prev => prev.filter(id => id !== productId));
    }
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setWishlist([]); // Clear cart/wishlist after order
  };

  const handleUpdateOrderStatus = (orderId: string, status: any) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const symbol = CURRENCY_SYMBOLS[currency];

  const handleLogin = () => {
      setIsLoggedIn(true);
      setView('store');
  }

  const renderContent = () => {
    switch (view) {
        case 'admin':
            return (
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <AdminPanel
                        products={products}
                        rates={rates}
                        orders={orders}
                        banners={banners}
                        onUpdateRates={setRates}
                        onAddProduct={handleAddProduct}
                        onEditProduct={handleEditProduct}
                        onDeleteProduct={handleDeleteProduct}
                        onUpdateOrderStatus={handleUpdateOrderStatus}
                        onUpdateBanners={setBanners}
                        currency={currency}
                    />
                </div>
            );
        case 'signin':
            return <SignIn onSignIn={handleLogin} onCancel={() => setView('store')} />;
        case 'support':
            return <CustomerSupport />;
        case 'wishlist':
        case 'store':
        default:
            return (
                <StoreFront
                    key={view} 
                    products={view === 'wishlist' ? products.filter(p => wishlist.includes(p.id)) : products}
                    rates={rates}
                    currency={currency}
                    wishlist={wishlist}
                    banners={banners}
                    onToggleWishlist={toggleWishlist}
                    onPlaceOrder={handlePlaceOrder}
                    isWishlistView={view === 'wishlist'}
                />
            );
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-yellow-900/30 selection:text-yellow-200 flex flex-col">
      
      {/* Aurum Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
        
        {/* LIVE RATES TICKER */}
        <div className="w-full bg-gradient-to-r from-yellow-900/20 via-yellow-900/10 to-yellow-900/20 border-b border-yellow-500/10 py-1.5">
            <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-6 text-[0.65rem] md:text-xs font-medium tracking-widest text-yellow-500 uppercase">
                 <span className="hidden sm:inline opacity-70">Today's Market Rates</span>
                 <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span>Gold (24K): {symbol}{rates.goldRate.toFixed(2)}/g</span>
                 </div>
                 <span className="text-zinc-600">|</span>
                 <div className="flex items-center gap-2">
                     <span>Silver: {symbol}{rates.silverRate.toFixed(2)}/g</span>
                 </div>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-8">
                {/* BRAND LOGO */}
                <button onClick={() => setView('store')} className="flex flex-col items-center sm:items-start group">
                    <div className="flex items-baseline gap-1.5 leading-none">
                        <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-widest group-hover:text-yellow-500 transition-colors">ART</span>
                        <span className="font-serif italic text-yellow-600 text-lg md:text-xl">of</span>
                        <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-widest group-hover:text-yellow-500 transition-colors">SUNAR</span>
                    </div>
                    <span className="text-[0.55rem] md:text-[0.6rem] text-zinc-400 tracking-[0.3em] uppercase w-full text-center sm:text-justify mt-1 group-hover:text-white transition-colors">
                        Jewels of Heritage
                    </span>
                </button>

                <div className="hidden md:flex items-center gap-6 text-sm font-normal text-zinc-400 ml-4">
                    <button onClick={() => setView('store')} className={`hover:text-white transition-colors ${view === 'store' ? 'text-white' : ''}`}>Shop</button>
                    <button onClick={() => setView('wishlist')} className={`hover:text-white transition-colors ${view === 'wishlist' ? 'text-white' : ''}`}>Wishlist</button>
                    <button onClick={() => setView('admin')} className={`hover:text-white transition-colors ${view === 'admin' ? 'text-white' : ''}`}>Admin</button>
                </div>
            </div>
            
            <div className="flex items-center gap-6">
                {/* Currency Selector */}
                <div className="hidden sm:flex items-center gap-1">
                    <Globe size={14} className="text-zinc-500"/>
                    <select 
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                        className="bg-transparent text-xs font-medium text-zinc-400 outline-none cursor-pointer hover:text-white uppercase"
                    >
                        {Object.keys(CURRENCY_SYMBOLS).map(code => (
                        <option key={code} value={code} className="bg-zinc-900 text-zinc-300">
                            {code}
                        </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-zinc-400 hover:text-white transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    
                    {/* Sign In Button */}
                    <button 
                        onClick={() => setView('signin')}
                        className={`transition-colors relative ${view === 'signin' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
                        title={isLoggedIn ? "Account" : "Sign In"}
                    >
                        <User className="w-5 h-5" />
                        {isLoggedIn && <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></span>}
                    </button>

                    <button 
                        onClick={() => setView('wishlist')}
                        className={`text-zinc-400 hover:text-white transition-colors relative ${view === 'wishlist' ? 'text-white' : ''}`}
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-600 rounded-full animate-pulse"></span>
                        )}
                    </button>
                    <button 
                        className="md:hidden text-zinc-400"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
            <div className="md:hidden bg-[#050505] border-b border-white/5 py-4 px-6 space-y-4">
                 <button onClick={() => { setView('store'); setMobileMenuOpen(false); }} className="block w-full text-left text-zinc-300 hover:text-white">Shop</button>
                 <button onClick={() => { setView('wishlist'); setMobileMenuOpen(false); }} className="block w-full text-left text-zinc-300 hover:text-white">Wishlist</button>
                 <button onClick={() => { setView('admin'); setMobileMenuOpen(false); }} className="block w-full text-left text-zinc-300 hover:text-white">Admin</button>
                 <button onClick={() => { setView('signin'); setMobileMenuOpen(false); }} className="block w-full text-left text-zinc-300 hover:text-white">Sign In / Account</button>
                 <button onClick={() => { setView('support'); setMobileMenuOpen(false); }} className="block w-full text-left text-zinc-300 hover:text-white">Support</button>
                 <div className="pt-2 border-t border-white/5">
                     <label className="text-xs text-zinc-500 mb-1 block">Currency</label>
                     <select 
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                        className="bg-zinc-900 text-zinc-300 text-sm p-2 rounded w-full border border-white/10"
                    >
                        {Object.keys(CURRENCY_SYMBOLS).map(code => (
                        <option key={code} value={code} className="bg-zinc-900">
                            {code}
                        </option>
                        ))}
                    </select>
                 </div>
            </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 pt-32">
        {renderContent()}
      </main>

      {/* Aurum Footer */}
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div>
                    <h5 className="text-white font-medium mb-4 font-serif">Shop</h5>
                    <ul className="space-y-3 text-sm text-zinc-500">
                        <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Necklaces</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Rings</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="text-white font-medium mb-4 font-serif">Support</h5>
                    <ul className="space-y-3 text-sm text-zinc-500">
                        <li><button onClick={() => setView('support')} className="hover:text-white transition-colors">FAQ</button></li>
                        <li><button onClick={() => setView('support')} className="hover:text-white transition-colors">Shipping & Returns</button></li>
                        <li><button onClick={() => setView('support')} className="hover:text-white transition-colors">Warranty</button></li>
                        <li><button onClick={() => setView('support')} className="hover:text-white transition-colors">Contact Us</button></li>
                    </ul>
                </div>
                <div>
                     <h5 className="text-white font-medium mb-4 font-serif">Follow Us</h5>
                     <ul className="space-y-3 text-sm text-zinc-500">
                        <li>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                                <Instagram size={18} /> Instagram
                            </a>
                        </li>
                        <li>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                                <Facebook size={18} /> Facebook
                            </a>
                        </li>
                        <li>
                            <a href="https://api.whatsapp.com/send?phone=919811108739" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                                <MessageCircle size={18} /> WhatsApp
                            </a>
                        </li>
                     </ul>
                </div>
                <div>
                    <h5 className="text-white font-medium mb-4 font-serif">Join the list</h5>
                    <p className="text-zinc-500 text-sm mb-4">Unlock 10% off your first order.</p>
                    <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email" className="bg-zinc-900 border border-white/10 text-white px-4 py-3 rounded-md w-full focus:outline-none focus:border-zinc-700 transition-colors placeholder:text-zinc-600" />
                        <button className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-zinc-200 transition-colors w-full">Subscribe</button>
                    </form>
                </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 pt-8 border-t border-white/5">
                <p>© {new Date().getFullYear()} ART OF SUNAR. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <span className="text-zinc-700">Gold: {symbol}{rates.goldRate}/g</span>
                    <span className="text-zinc-700">Silver: {symbol}{rates.silverRate}/g</span>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
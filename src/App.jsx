import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, ArrowRight, ChevronLeft, ChevronDown, ChevronUp, Check, CreditCard } from 'lucide-react';
import client from './shopify'; // The bridge we just made

// --- CHECKOUT PAGE COMPONENT ---
const CheckoutPage = ({ cartItems, cartTotal, clearCart, setCurrentView }) => {
  const [step, setStep] = useState(1); // 1: Info, 2: Processing, 3: Success
  const [loading, setLoading] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState(""); 

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Capture names for success screen
    const itemNames = cartItems.map(item => item.name).join(" & ");
    setPurchasedItems(itemNames);

    // Simulate API Processing Time
    setTimeout(() => {
      setLoading(false);
      setStep(3); // Move to Success Screen
      clearCart(); 
      window.scrollTo(0,0);
    }, 2500);
  };

  // STEP 3: SUCCESS VIEW
  if (step === 3) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-black px-6 flex items-center justify-center animate-[fadeIn_0.5s_ease-out]">
        <div className="text-center max-w-lg">
          <div className="w-24 h-24 bg-leora-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-leora-gold/20">
            <Check size={48} className="text-leora-gold animate-[scaleIn_0.3s_ease-out]" />
          </div>
          <h1 className="text-4xl font-leora font-bold uppercase tracking-wide mb-4 text-white">Order Confirmed</h1>
          <p className="text-gray-400 text-xs md:text-sm tracking-widest mb-10 leading-loose">
            Thank you for your purchase. <br/>
            Your order for <span className="text-white font-bold">{purchasedItems}</span> has been received. 
            <br/>You will receive an email confirmation shortly.
          </p>
          <button 
            onClick={() => setCurrentView('home')}
            className="px-12 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-leora-gold hover:text-white transition-all duration-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // STEP 1: FORM VIEW
  return (
    <div className="pt-32 pb-20 min-h-screen bg-black px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left: Forms */}
        <div>
          <button onClick={() => setCurrentView('cart')} className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest hover:text-white mb-8 transition-colors"><ChevronLeft size={16}/> Back to Cart</button>
          
          <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3 text-white">
            <span className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-xs">1</span>
            Shipping Info
          </h2>
          
          <form onSubmit={handlePayment} className="space-y-6 mb-12">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">First Name</label>
                <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Last Name</label>
                <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</label>
              <input type="email" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Address</label>
              <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2 col-span-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">City</label>
                <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
              </div>
              <div className="space-y-2 col-span-1">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">State</label>
                <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
              </div>
               <div className="space-y-2 col-span-1">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">PIN</label>
                <input type="text" required className="w-full bg-transparent border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition" />
              </div>
            </div>

            <h2 className="text-2xl font-bold uppercase tracking-widest mt-12 mb-8 flex items-center gap-3 text-white">
              <span className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-xs">2</span>
              Payment
            </h2>

            <div className="bg-gray-900/50 p-6 border border-white/10 rounded mb-8">
               <div className="flex items-center gap-4 mb-6">
                 <CreditCard size={20} className="text-leora-gold"/>
                 <span className="text-xs font-bold uppercase tracking-widest text-white">Credit / Debit Card</span>
               </div>
               <div className="space-y-4">
                  <input type="text" placeholder="CARD NUMBER" className="w-full bg-black border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition placeholder-gray-600 tracking-widest" />
                  <div className="grid grid-cols-2 gap-4">
                     <input type="text" placeholder="MM / YY" className="w-full bg-black border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition placeholder-gray-600 tracking-widest" />
                     <input type="text" placeholder="CVC" className="w-full bg-black border border-white/20 p-4 text-sm text-white focus:border-leora-gold outline-none transition placeholder-gray-600 tracking-widest" />
                  </div>
               </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-5 font-bold uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-3 ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-white text-black hover:bg-leora-gold hover:text-white'}`}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-gray-400 border-t-white rounded-full animate-spin"></span>
                  Processing...
                </>
              ) : (
                <>
                  Pay ₹{cartTotal.toLocaleString()} <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:pl-12">
          <div className="bg-gray-900/30 p-8 border border-white/10 sticky top-32">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-white border-b border-white/10 pb-4">Order Summary</h3>
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="relative">
                     <img src={item.images[0]} className="w-14 h-16 object-cover bg-gray-800 border border-white/10" />
                     <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-white">{item.name}</h4>
                    <p className="text-[10px] text-gray-400 uppercase mt-1">Size: {item.selectedSize}</p>
                  </div>
                  <div className="ml-auto text-xs font-bold text-white">₹{item.price.toLocaleString()}</div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-6 space-y-3 text-xs uppercase tracking-widest text-gray-400">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-white">Free</span></div>
              <div className="flex justify-between text-white font-bold text-base mt-4 pt-4 border-t border-white/10">
                <span>Total</span>
                <span className="text-leora-gold">₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // --- STATE MANAGEMENT ---
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '', item: null });
  
  // 🔥 NEW: Initialize products as an empty array (waiting for Shopify)
  const [products, setProducts] = useState([]); 

  // SEARCH STATE
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

 // 🔥 REPLACE YOUR OLD useEffect WITH THIS 🔥
useEffect(() => {
  client.product.fetchAll().then((fetchedProducts) => {
    
    const cleanProducts = fetchedProducts.map((p) => ({
      id: p.id,
      name: p.title, 
      price: parseFloat(p.variants[0].price.amount), 
      images: p.images.map(img => img.src), 
      tag: "New Drop", 
      description: p.description || "No description available.",
      stock: 10,
      // 👇 CRITICAL UPDATE: Store the actual Shopify Variant ID
      variantId: p.variants[0].id 
    }));

    setProducts(cleanProducts);

  }).catch((err) => {
    console.error("❌ SHOPIFY CONNECTION FAILED:", err);
  });
}, []);

  // --- ACTIONS ---
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    setSearchOpen(false); 
    window.scrollTo(0,0);
  };

  const addToCart = (product, size = 'M') => {
    setCartItems([...cartItems, { ...product, selectedSize: size }]);
    setToast({ show: true, message: 'Added to Cart', item: product });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 5000);
  };
  // 🔥 NEW: REAL CHECKOUT LOGIC 🔥
const handleCheckout = async () => {
  // 1. Show the user we are working
  setToast({ show: true, message: 'Preparing Secure Checkout...', item: null });

  // 2. Create a new Checkout session
  const checkout = await client.checkout.create();

  // 3. Convert our Cart items into Shopify's format
  const lineItemsToAdd = cartItems.map((item) => ({
    variantId: item.variantId, // This is what we just added in Step 1
    quantity: 1
  }));

  // 4. Add items to the checkout
  client.checkout.addLineItems(checkout.id, lineItemsToAdd).then((checkout) => {
    // 5. REDIRECT THE USER TO PAY
    console.log("Redirecting to:", checkout.webUrl);
    window.location.href = checkout.webUrl;
  });
};

  const removeFromCart = (indexToRemove) => {
    setCartItems(cartItems.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
      setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => total + item.price, 0);

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- SUB-COMPONENTS (Helpers) ---
  const SearchOverlay = () => {
    if (!searchOpen) return null;

    return (
      <div className="fixed inset-0 bg-leora-black/95 backdrop-blur-xl z-[100] animate-[fadeIn_0.2s_ease-out]">
        <div className="max-w-4xl mx-auto px-6 pt-32">
          <button onClick={() => setSearchOpen(false)} className="absolute top-10 right-10 text-gray-400 hover:text-white transition"><X size={32} /></button>
          <div className="border-b border-white/20 pb-4 mb-12">
            <input 
              type="text" 
              autoFocus
              placeholder='SEARCH PRODUCTS (EG: "CARGO", "HOODIE")' 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xl md:text-2xl font-bold uppercase text-white placeholder-gray-600 focus:outline-none tracking-widest"
            />
          </div>
          <div className="h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
            {searchQuery && filteredProducts.length === 0 ? (
              <p className="text-gray-500 uppercase tracking-widest text-sm">No results found for "{searchQuery}"</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} onClick={() => handleProductClick(product)} className="flex gap-4 cursor-pointer group p-4 hover:bg-white/5 transition rounded-lg">
                    <img src={product.images[0]} alt={product.name} className="w-20 h-24 object-cover bg-gray-900" />
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-white group-hover:text-leora-gold transition-colors">{product.name}</h3>
                      <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Collection 01</p>
                      <span className="text-sm font-medium text-gray-300 block mt-2">₹{product.price.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!searchQuery && (
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Trending Now</p>
                <div className="flex flex-wrap gap-4">
                  {['T-Shirts', 'Hoodies', 'Accessories', 'New Arrivals'].map(tag => (
                    <button key={tag} className="border border-white/20 px-6 py-3 text-xs uppercase font-bold hover:bg-white hover:text-black transition text-gray-400">{tag}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const NotificationToast = () => (
    <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[110] transition-all duration-500 ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
      <div className="bg-white text-black pl-6 pr-8 py-5 flex items-center gap-6 shadow-2xl min-w-[350px] md:min-w-[450px]">
        {toast.item && <img src={toast.item.images[0]} alt="Product" className="w-12 h-16 object-cover bg-gray-100" />}
        <div className="flex-1">
  {/* 👇 NEW: It now reads the actual message we send it */}
  <p className="text-xs font-bold uppercase tracking-widest mb-1">{toast.message}</p>
  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{toast.item?.name}</p>
</div>
        <button 
          onClick={() => { setCurrentView('cart'); setToast({ ...toast, show: false }); window.scrollTo(0,0); }}
          className="bg-black text-white text-[10px] font-bold uppercase px-6 py-3 tracking-widest hover:bg-leora-gold transition"
        >
          View
        </button>
        <button onClick={() => setToast({ ...toast, show: false })} className="absolute top-2 right-2 text-gray-400 hover:text-black"><X size={14} /></button>
      </div>
    </div>
  );

  const ProductPage = ({ product }) => {
    const [mainImage, setMainImage] = useState(product.images[0]);
    const [selectedSize, setSelectedSize] = useState('M');
    const [openSection, setOpenSection] = useState('description'); 

    return (
      <div className="pt-32 pb-20 px-6 min-h-screen bg-black">
        <div className="max-w-7xl mx-auto">
          <button 
            onClick={() => setCurrentView('collection')}
            className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest hover:text-white mb-12 transition-colors"
          >
            <ChevronLeft size={16} /> Back to Collection
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="flex flex-col-reverse md:flex-row gap-4">
              <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar">
                {product.images.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    alt="Thumbnail" 
                    onClick={() => setMainImage(img)}
                    className={`w-20 h-24 object-cover cursor-pointer border ${mainImage === img ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'} transition-all`}
                  />
                ))}
              </div>
              <div className="flex-1 aspect-[3/4] bg-gray-900 relative">
                 <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex flex-col h-full justify-center">
              <div className="mb-2"><span className="text-leora-gold text-xs font-bold uppercase tracking-widest">{product.tag || "Core Collection"}</span></div>
              <h1 className="text-4xl md:text-5xl font-leora font-bold uppercase tracking-wide mb-6 text-white">{product.name}</h1>
              <p className="text-2xl font-bold text-gray-200 mb-8">₹{product.price.toLocaleString()}</p>

              <div className="mb-10">
                <div className="flex justify-between items-center mb-4"><span className="text-xs font-bold uppercase tracking-widest text-gray-400">Select Size</span><span className="text-xs text-gray-500 underline cursor-pointer">Size Guide</span></div>
                <div className="grid grid-cols-4 gap-4">
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={`py-4 text-xs font-bold uppercase border ${selectedSize === size ? 'bg-white text-black border-white' : 'border-white/20 text-gray-400 hover:border-white'} transition-all`}>{size}</button>
                  ))}
                </div>
                {product.stock < 5 && (
                  <p className="text-[10px] text-red-500 uppercase tracking-widest mt-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    Only {product.stock} left in stock
                  </p>
                )}
              </div>

              <button onClick={() => addToCart(product, selectedSize)} className="w-full bg-white text-black py-5 font-bold uppercase tracking-widest text-xs hover:bg-leora-gold hover:text-white transition-colors mb-12">Add to Cart - ₹{product.price.toLocaleString()}</button>

              <div className="border-t border-white/10">
                <div className="border-b border-white/10">
                  <button onClick={() => setOpenSection(openSection === 'description' ? '' : 'description')} className="w-full py-6 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-white hover:text-leora-gold transition"><span>Description</span>{openSection === 'description' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
                  {openSection === 'description' && <div className="pb-6 text-xs text-gray-400 leading-loose tracking-wide">{product.description}</div>}
                </div>
                <div className="border-b border-white/10">
                  <button onClick={() => setOpenSection(openSection === 'shipping' ? '' : 'shipping')} className="w-full py-6 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-white hover:text-leora-gold transition"><span>Shipping & Returns</span>{openSection === 'shipping' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
                  {openSection === 'shipping' && <div className="pb-6 text-xs text-gray-400 leading-loose tracking-wide">Free shipping on all orders over ₹5000. Returns accepted within 14 days of delivery.</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-leora-black min-h-screen text-white font-sans selection:bg-leora-gold selection:text-black">
      <SearchOverlay />
      <NotificationToast />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md py-4 border-b border-white/5">
        <div className="w-full px-10 flex justify-between items-center">
          <div className="flex items-center relative group cursor-pointer" onClick={() => { setCurrentView('home'); window.scrollTo(0,0); }}>
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="absolute left-8 -top-2 h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
              style={{ filter: 'drop-shadow(1px 1px 0 white) drop-shadow(-1px -1px 0 white) drop-shadow(1px -1px 0 white) drop-shadow(-1px 1px 0 white)' }}
            />
            <span className="ml-28 text-2xl font-leora font-bold tracking-widest text-white">LEORA</span>
          </div>

          <div className="hidden md:flex space-x-12 text-xs font-medium tracking-[0.15em] uppercase">
            <button onClick={() => { setCurrentView('home'); setTimeout(() => window.scrollTo({ top: 700, behavior: 'smooth' }), 100); }} className="hover:text-leora-gold transition-colors duration-300">New Arrivals</button>
            <button onClick={() => { setCurrentView('collection'); window.scrollTo(0,0); }} className="hover:text-leora-gold transition-colors duration-300">Collection</button>
            <button onClick={() => { setCurrentView('about'); window.scrollTo(0,0); }} className="hover:text-leora-gold transition-colors duration-300">About</button>
          </div>

          <div className="flex items-center space-x-6 z-50">
            <Search size={20} className="hover:text-leora-gold cursor-pointer transition" onClick={() => setSearchOpen(true)} />
            <div className="relative cursor-pointer group" onClick={() => { setCurrentView('cart'); window.scrollTo(0,0); }}>
              <ShoppingBag size={20} className={`transition ${currentView === 'cart' ? 'text-leora-gold' : 'group-hover:text-leora-gold'}`} />
              {cartItems.length > 0 && <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{cartItems.length}</span>}
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
      </nav>

      {/* --- PAGE ROUTING --- */}
      {currentView === 'home' && (
        <>
          <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[pulse_10s_ease-in-out_infinite]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop')" }} />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
              <p className="text-xs md:text-sm font-medium tracking-[0.4em] mb-6 text-gray-300 uppercase animate-[fadeIn_1s_ease-out]">Est. 2026 • INDIA</p>
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase mb-8 leading-none mix-blend-overlay opacity-90">LEORA</h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8">
                <button onClick={() => { setCurrentView('collection'); window.scrollTo(0,0); }} className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-leora-gold hover:text-white transition-all duration-300">Shop The Drop</button>
              </div>
            </div>
          </div>

          <section className="py-24 px-6 bg-black relative">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-end mb-16">
                <div><h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2 text-white">Latest Drop</h2><p className="text-gray-400 text-xs tracking-[0.2em] uppercase">Collection 01 / SS26</p></div>
                <button onClick={() => { setCurrentView('collection'); window.scrollTo(0,0); }} className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-leora-gold transition-colors text-white">View All <ArrowRight size={16} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {products.map((product) => (
                  <div key={product.id} className="group cursor-pointer" onClick={() => handleProductClick(product)}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-900 mb-6">
                      {product.tag && <div className="absolute top-4 left-4 z-20 bg-white text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest">{product.tag}</div>}
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-full bg-white text-black py-3 text-xs font-bold uppercase tracking-widest hover:bg-leora-gold hover:text-white transition-colors">View Product</button>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <div><h3 className="text-sm font-bold uppercase tracking-wider text-white group-hover:text-leora-gold transition-colors">{product.name}</h3><p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Collection 01</p></div>
                      <span className="text-sm font-medium text-gray-300">₹{product.price.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* --- COLLECTION PAGE --- */}
      {currentView === 'collection' && (
        <div className="pt-32 pb-20 min-h-screen bg-black px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-leora font-bold uppercase tracking-wide mb-12 text-center text-white">All Collections</h1>
            <div className="flex justify-center gap-8 mb-16 text-xs font-bold uppercase tracking-widest text-gray-500">
              <span className="text-white cursor-pointer border-b border-white pb-1">All</span>
              <span className="hover:text-white cursor-pointer transition">Tops</span>
              <span className="hover:text-white cursor-pointer transition">Bottoms</span>
              <span className="hover:text-white cursor-pointer transition">Accessories</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {products.map((product) => (
                <div key={product.id} className="group cursor-pointer" onClick={() => handleProductClick(product)}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-900 mb-6">
                    {product.tag && <div className="absolute top-4 left-4 z-20 bg-white text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest">{product.tag}</div>}
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div><h3 className="text-sm font-bold uppercase tracking-wider text-white group-hover:text-leora-gold transition-colors">{product.name}</h3></div>
                    <span className="text-sm font-medium text-gray-300">₹{product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- ABOUT PAGE --- */}
      {currentView === 'about' && (
        <div className="pt-32 pb-20 min-h-screen bg-black px-6 flex items-center justify-center">
          <div className="max-w-2xl text-center">
            <p className="text-leora-gold text-xs font-bold uppercase tracking-[0.4em] mb-8">The Story</p>
            <h1 className="text-5xl md:text-7xl font-leora font-bold uppercase tracking-tighter mb-12 leading-none text-white">Born in the<br/>Void</h1>
            <div className="space-y-8 text-sm md:text-base text-gray-400 leading-loose tracking-wide font-light">
              <p>
                LEORA is not just a brand; it is a statement from Thiruvananthapuram to the world. We noticed a gap in the streetwear culture of India—a lack of true, high-quality minimalism that speaks louder than logos.
              </p>
              <p>
                Established in 2026, we focus on heavyweight fabrics, precise cuts, and a monochromatic palette that fits every silhouette. We don't chase trends; we build uniforms for the modern creator.
              </p>
              <p>
                Designed in Kerala. Built for the streets globally.
              </p>
            </div>
            <img 
              src="/logo.png" 
              alt="Leora" 
              className="h-24 w-auto mx-auto mt-16 object-contain"
              style={{ filter: 'drop-shadow(1px 1px 0 white) drop-shadow(-1px -1px 0 white) drop-shadow(1px -1px 0 white) drop-shadow(-1px 1px 0 white)' }} 
            />
          </div>
        </div>
      )}

      {/* --- PRODUCT & CART VIEWS --- */}
      {currentView === 'product' && selectedProduct && <ProductPage product={selectedProduct} />}
      
      {currentView === 'cart' && (
        <div className="pt-32 pb-20 min-h-screen bg-black px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold tracking-widest uppercase mb-12 text-white">Your Cart ({cartItems.length})</h1>
            {cartItems.length === 0 ? (
              <div className="py-20 text-center border-t border-white/10">
                <p className="text-gray-500 tracking-widest uppercase mb-8">Your cart is currently empty.</p>
                <button onClick={() => setCurrentView('collection')} className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-leora-gold hover:text-white transition">Continue Shopping</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2 space-y-8">
                  <div className="hidden md:flex justify-between pb-4 border-b border-white/10 text-xs font-bold text-gray-500 uppercase tracking-widest"><span>Product</span><span>Price</span></div>
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex gap-6 py-6 border-b border-white/10 items-center">
                      <img src={item.images[0]} alt={item.name} className="w-24 h-32 object-cover bg-gray-900" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2"><h3 className="text-lg font-bold uppercase tracking-wider text-white">{item.name}</h3><span className="md:hidden font-bold text-white">₹{item.price.toLocaleString()}</span></div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Size: {item.selectedSize}</p>
                        <button onClick={() => removeFromCart(index)} className="text-gray-500 hover:text-white text-xs underline uppercase tracking-widest">Remove</button>
                      </div>
                      <div className="hidden md:block font-bold text-lg text-white">₹{item.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-1">
                  <div className="bg-gray-900/50 p-8 border border-white/10 sticky top-32">
                    <h3 className="text-xl font-bold uppercase tracking-widest mb-8 text-white">Summary</h3>
                    <div className="space-y-4 mb-8 text-sm uppercase tracking-wider">
                      <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
                      <div className="flex justify-between text-gray-400"><span>Shipping</span><span>Calculated at checkout</span></div>
                    </div>
                    <div className="border-t border-white/10 pt-6 mb-8">
                      <div className="flex justify-between text-lg font-bold uppercase tracking-widest text-white"><span>Total</span><span className="text-leora-gold">₹{cartTotal.toLocaleString()}</span></div>
                      <p className="text-[10px] text-gray-500 mt-2">Including GST</p>
                    </div>
                    <button 
                      onClick={handleCheckout}
                      className="w-full bg-white text-black py-5 font-bold uppercase tracking-widest text-xs hover:bg-leora-gold hover:text-white transition-colors"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- CHECKOUT VIEW (Correctly Implemented) --- */}
      {currentView === 'checkout' && (
        <CheckoutPage 
          cartItems={cartItems} 
          cartTotal={cartTotal} 
          clearCart={clearCart} 
          setCurrentView={setCurrentView} 
        />
      )}

      {/* --- FOOTER --- */}
      <footer className="bg-leora-black pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            <div className="md:col-span-5">
              <h3 className="text-4xl font-black tracking-tighter uppercase mb-6 text-white">Leora</h3>
              <p className="text-gray-400 text-xs tracking-widest uppercase leading-loose max-w-sm mb-8">Redefining the streets of Thiruvananthapuram. <br/> Premium unisex apparel for the modern void.</p>
              <div className="flex gap-6">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer text-white">IG</div>
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer text-white">X</div>
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer text-white">YT</div>
              </div>
            </div>
            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-leora-gold">Help</h4>
              <ul className="space-y-4 text-xs text-gray-400 tracking-wider uppercase"><li>Shipping & Returns</li><li>Size Guide</li><li>Track Order</li></ul>
            </div>
            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-leora-gold">Newsletter</h4>
              <div className="flex border-b border-white">
                <input type="email" placeholder="EMAIL" className="bg-transparent w-full py-4 text-xs font-bold uppercase focus:outline-none text-white placeholder-gray-600" />
                <button className="text-xs font-bold uppercase text-white">Join</button>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">© 2026 LEORA .</p>
        </div>
      </footer>
    </div>
  );
}

export default App;


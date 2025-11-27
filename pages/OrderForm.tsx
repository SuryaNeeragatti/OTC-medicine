import React, { useState, useEffect } from 'react';
import { useCart } from '../App';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Trash2, Search, Plus, Upload, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderForm: React.FC = () => {
  const { cart, removeFromCart, addToCart, clearCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    pincode: '',
    city: '',
    state: '',
    deliveryType: 'standard', // standard | express
    paymentMode: 'cod' // upi | wallet | card | cod
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = formData.deliveryType === 'express' ? 99 : (cartTotal > 999 ? 0 : 49);
  const finalTotal = cartTotal + deliveryFee;

  useEffect(() => {
    if (searchTerm.length > 1) {
      const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    // Format cart items for the email
    const orderItems = cart.map(item => 
      `${item.name} (Qty: ${item.quantity}) - ₹${item.price * item.quantity}`
    ).join('\n');

    const payload = {
      ...formData,
      order_summary: orderItems,
      total_amount: `₹${finalTotal}`,
      _subject: `New Order from ${formData.fullName}`,
    };

    try {
      const response = await fetch("https://formspree.io/f/mjkqwodv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsSuccess(true);
        clearCart();
        // Reset form data logic can go here if needed, but we unmount on success screen
      } else {
        const data = await response.json();
        // Check for errors using a compatible method (avoiding Object.hasOwn for older environments)
        if (data && Object.prototype.hasOwnProperty.call(data, 'errors')) {
          setSubmitError(data["errors"].map((error: any) => error["message"]).join(", "));
        } else {
          setSubmitError("There was a problem submitting your order. Please try again.");
        }
      }
    } catch (error) {
      setSubmitError("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="bg-green-50 p-8 rounded-full mb-6">
          <CheckCircle size={64} className="text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Order Confirmed!</h2>
        <p className="text-slate-600 text-center max-w-md mb-8">
          Thank you, {formData.fullName}. We have received your order. We will contact you at {formData.mobile} shortly.
        </p>
        <Link to="/" className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout / Quick Order</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: Products */}
          <div className="flex-1 space-y-6">
            
            {/* Quick Add Search */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative">
              <h2 className="text-lg font-bold mb-4">Add Products</h2>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type product name (e.g. Cough Syrup)..." 
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute left-3 top-3.5 text-slate-400" size={20} />
              </div>
              
              {/* Autocomplete Results */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-slate-200 mt-1 rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                  {searchResults.map(product => (
                    <div key={product.id} className="p-3 hover:bg-slate-50 flex justify-between items-center cursor-pointer border-b border-slate-100 last:border-0">
                      <div className="flex items-center gap-3">
                        <img src={product.image} className="w-10 h-10 object-cover rounded bg-slate-100" alt="" />
                        <div>
                          <div className="font-medium text-sm text-slate-900">{product.name}</div>
                          <div className="text-xs text-slate-500">₹{product.price}</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          addToCart(product);
                          setSearchTerm('');
                        }}
                        className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-full"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Items */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex justify-between">
                <span>Your Cart</span>
                <span className="text-sm font-normal text-slate-500">{cart.length} items</span>
              </h2>
              
              {cart.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  Your cart is empty. Search above or browse items.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex gap-4 items-center">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-slate-100" />
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900 text-sm">{item.name}</h4>
                        <div className="text-xs text-slate-500">Qty: {item.quantity} × ₹{item.price}</div>
                      </div>
                      <div className="font-bold text-slate-900">₹{item.price * item.quantity}</div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Prescription */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-lg border border-slate-200 opacity-60">
                  <Upload className="text-slate-400 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-slate-700 text-sm">Upload Prescription</h4>
                    <p className="text-xs text-slate-500 mb-2">Required only for Rx medicines. Disabled as we sell OTC only.</p>
                    <input type="file" disabled className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-500 cursor-not-allowed" />
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Customer Details Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Shipping Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input required name="fullName" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input required type="tel" name="mobile" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                  <input type="email" name="email" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pincode</label>
                  <input required name="pincode" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Address</label>
                  <textarea required rows={2} name="address" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500"></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <input required name="city" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                  <input required name="state" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500" />
                </div>
              </div>

              <div className="mb-6">
                 <h3 className="text-sm font-bold text-slate-900 mb-3">Delivery Preference</h3>
                 <div className="flex gap-4">
                   <label className={`flex-1 border rounded-lg p-3 cursor-pointer flex items-center justify-between ${formData.deliveryType === 'standard' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
                     <div className="flex items-center gap-2">
                       <input type="radio" name="deliveryType" value="standard" checked={formData.deliveryType === 'standard'} onChange={handleInputChange} />
                       <span className="text-sm font-medium">Standard</span>
                     </div>
                     <span className="text-xs text-slate-500">Free</span>
                   </label>
                   <label className={`flex-1 border rounded-lg p-3 cursor-pointer flex items-center justify-between ${formData.deliveryType === 'express' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
                     <div className="flex items-center gap-2">
                       <input type="radio" name="deliveryType" value="express" checked={formData.deliveryType === 'express'} onChange={handleInputChange} />
                       <span className="text-sm font-medium">Express</span>
                     </div>
                     <span className="text-xs text-slate-500">₹99</span>
                   </label>
                 </div>
              </div>

              <div className="mb-6">
                 <h3 className="text-sm font-bold text-slate-900 mb-3">Payment Mode</h3>
                 <select name="paymentMode" onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white">
                   <option value="cod">Cash on Delivery (COD)</option>
                   <option value="upi">UPI (GPay / PhonePe)</option>
                   <option value="card">Credit / Debit Card</option>
                   <option value="wallet">Wallets (Paytm / Amazon)</option>
                 </select>
              </div>

              {/* Order Summary */}
              <div className="border-t border-slate-200 pt-4 mb-6">
                <div className="flex justify-between text-sm mb-2 text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm mb-2 text-slate-600">
                  <span>Delivery Charges</span>
                  <span>{deliveryFee === 0 ? <span className="text-green-600">Free</span> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-slate-900 mt-4">
                  <span>Total Payable</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg flex gap-2 items-start mb-6">
                <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-yellow-700">By placing this order, you confirm that these products are for personal use and you are aware of their OTC nature.</p>
              </div>

              <button 
                type="submit" 
                disabled={cart.length === 0 || isSubmitting}
                className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} /> Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
              
              {submitError && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-100">
                  {submitError}
                </div>
              )}

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderForm;
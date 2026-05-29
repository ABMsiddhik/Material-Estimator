import React, { useState } from 'react';
import ProductCard from './components/ProductCard';
import BillSummary from './components/BillSummary';
import { ShoppingBag, Wrench, PaintBucket } from 'lucide-react';
import './App.css';
function App() {
  const [items, setItems] = useState([]);

  const products = [
    {
      id: 1,
      name: "Steel TMT Bars",
      category: "Steel",
      unit: "kg",
      brands: [
        { name: "Tata Steel", price: 68 },
        { name: "JSW Steel", price: 65 },
        { name: "SAIL", price: 62 },
        { name: "Essar Steel", price: 60 }
      ]
    },
    {
      id: 2,
      name: "Steel Sheets",
      category: "Steel",
      unit: "kg",
      brands: [
        { name: "Tata Steel", price: 75 },
        { name: "JSW Steel", price: 72 },
        { name: "POSCO", price: 78 }
      ]
    },
    {
      id: 3,
      name: "Premium Paint",
      category: "Paint",
      unit: "liter",
      brands: [
        { name: "Asian Paints", price: 450 },
        { name: "Berger", price: 420 },
        { name: "Nerolac", price: 430 },
        { name: "Dulux", price: 460 }
      ]
    },
    {
      id: 4,
      name: "Primer Paint",
      category: "Paint",
      unit: "liter",
      brands: [
        { name: "Asian Paints", price: 350 },
        { name: "Berger", price: 330 },
        { name: "Nerolac", price: 340 }
      ]
    },
    {
      id: 5,
      name: "Texture Paint",
      category: "Paint",
      unit: "kg",
      brands: [
        { name: "Asian Paints", price: 550 },
        { name: "Berger", price: 520 },
        { name: "Nerolac", price: 530 }
      ]
    }
  ];

  const handleUpdateItem = (productId, updateData) => {
    setItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item.id === productId);
      
      if (updateData.quantity === 0) {
        // Remove item if quantity is 0
        return prevItems.filter(item => item.id !== productId);
      }
      
      const product = products.find(p => p.id === productId);
      const updatedItem = {
        id: productId,
        name: product.name,
        category: product.category,
        quantity: updateData.quantity,
        brand: updateData.brand,
        price: updateData.price
      };
      
      if (existingItemIndex >= 0) {
        // Update existing item
        const newItems = [...prevItems];
        newItems[existingItemIndex] = updatedItem;
        return newItems;
      } else {
        // Add new item
        return [...prevItems, updatedItem];
      }
    });
  };

  const handleRemoveItem = (productId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleSendToWhatsApp = () => {
    // Optional: Show success message or track analytics
    console.log("Bill sent to WhatsApp");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="text-blue-600" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Material Estimator
                </h1>
                <p className="text-sm text-gray-600">
                  Steel & Paint Materials
                </p>
              </div>
            </div>
            <div className="hidden md:flex space-x-2">
              <div className="flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                <Wrench size={16} className="mr-1" />
                <span className="text-sm">Steel</span>
              </div>
              <div className="flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full">
                <PaintBucket size={16} className="mr-1" />
                <span className="text-sm">Paint</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Select Materials
            </h2>
            
            {/* Steel Section */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="text-blue-600" size={24} />
                <h3 className="text-lg font-semibold text-gray-800">Steel Products</h3>
              </div>
              {products.filter(p => p.category === "Steel").map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onUpdate={handleUpdateItem}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>

            {/* Paint Section */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <PaintBucket className="text-green-600" size={24} />
                <h3 className="text-lg font-semibold text-gray-800">Paint Products</h3>
              </div>
              {products.filter(p => p.category === "Paint").map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onUpdate={handleUpdateItem}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>
          </div>

          {/* Bill Summary Section */}
          <div className="lg:col-span-1">
            <BillSummary 
              items={items}
              onSendToWhatsApp={handleSendToWhatsApp}
            />
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Select brand, enter quantity, and apply discounts/tax. Click WhatsApp button to send bill.</p>
        </div>
      </main>
    </div>
  );
}

export default App;
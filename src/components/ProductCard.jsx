import React, { useState, useEffect } from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';

const ProductCard = ({ product, onUpdate, onRemove }) => {
  const [quantity, setQuantity] = useState(0);
  const [selectedBrand, setSelectedBrand] = useState(product.brands[0]);

  // Reset quantity to 0 when trash icon is clicked
  const handleRemove = () => {
    setQuantity(0);
    onRemove(product.id);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 0) {
      setQuantity(newQuantity);
      onUpdate(product.id, {
        quantity: newQuantity,
        brand: selectedBrand,
        price: selectedBrand.price
      });
    }
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    onUpdate(product.id, {
      quantity: quantity,
      brand: brand,
      price: brand.price
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
          <p className="text-gray-600 text-sm">Category: {product.category}</p>
        </div>
        <button
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700 transition-colors"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Brand
          </label>
          <select
            value={selectedBrand.name}
            onChange={(e) => {
              const brand = product.brands.find(b => b.name === e.target.value);
              handleBrandChange(brand);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {product.brands.map((brand) => (
              <option key={brand.name} value={brand.name}>
                {brand.name} - Rs. {brand.price}/{product.unit}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity ({product.unit})
          </label>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md transition-colors"
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 0)}
              className="w-24 text-center px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>

      {quantity > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Subtotal: Rs. {(selectedBrand.price * quantity).toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
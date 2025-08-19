import React, { useState, useEffect } from 'react';
import { Star, Loader } from 'lucide-react';

interface Product {
  'Product Name': string;
  'Price': number;
  'Image URL': string;
  'Description': string;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const apiUrl = "https://script.google.com/macros/s/AKfycbx7gjewwGn5_I263KU6d264-hCoaCsZrUp2b2YznquelRJ85DziZ_5iTM4Rh5tXOdUDmQ/exec";
        
        // Bungkus pake allorigins
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(apiUrl)}`;

        const response = await fetch(proxyUrl);
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        
        const text = await response.text();
        
        // Check if response is HTML (error page) instead of JSON
        if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
          throw new Error('API returned HTML instead of JSON. Please check the Google Apps Script deployment.');
        }
        
        let data;
        try {
          data = JSON.parse(text);
        } catch (parseError) {
          throw new Error('Invalid JSON response from API');
        }

        console.log("Produk dari Spreadsheet:", data);
        
        // Ensure data is an array
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && Array.isArray(data.data)) {
          // Handle case where API returns {data: [...]}
          setProducts(data.data);
        } else {
          throw new Error('API response is not an array of products');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching products:', err);
        return [];
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const generateRating = (name: string) => {
    // Generate consistent rating based on product name
    const hash = name.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    return 4.5 + (Math.abs(hash) % 5) / 10;
  };

  if (loading) {
    return (
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Produk <span className="text-green-500">Pilihan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Buah-buahan segar berkualitas tinggi dengan harga terjangkau untuk keluarga Indonesia
            </p>
          </div>
          
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <Loader className="w-12 h-12 text-green-500 animate-spin mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Memuat produk...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Produk <span className="text-green-500">Pilihan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Buah-buahan segar berkualitas tinggi dengan harga terjangkau untuk keluarga Indonesia
            </p>
          </div>
          
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 text-2xl">⚠️</span>
              </div>
              <p className="text-red-600 text-lg mb-2">Gagal memuat produk</p>
              <p className="text-gray-600">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Coba Lagi
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Produk <span className="text-green-500">Pilihan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Buah-buahan segar berkualitas tinggi dengan harga terjangkau untuk keluarga Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const rating = generateRating(product['Product Name']);
            
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product['Image URL']}
                    alt={product['Product Name']}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback to a default fruit image if the API image fails to load
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-800">{rating.toFixed(1)}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product['Product Name']}</h3>
                  <p className="text-green-600 font-bold text-lg mb-3">{formatPrice(product['Price'])}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{product['Description']}</p>
                  
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-colors duration-200 transform hover:scale-105">
                    Pesan Sekarang
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {products.length === 0 && !loading && !error && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">Tidak ada produk yang tersedia saat ini.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
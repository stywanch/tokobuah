import React from 'react';
import { Leaf, Heart, Shield } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Segar & Alami',
      description: 'Buah-buahan dipetik langsung dari kebun tanpa bahan kimia berbahaya.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Kualitas Terjamin',
      description: 'Setiap buah dipilih dengan standar kualitas tinggi untuk kepuasan Anda.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Higienis & Aman',
      description: 'Proses penanganan yang higienis dari kebun hingga ke tangan Anda.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
              Tentang <span className="text-green-500">Kami</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              <strong>Toko Buah Segar Faisal</strong> adalah bisnis keluarga yang telah melayani masyarakat Serang 
              dengan buah-buahan segar berkualitas tinggi sejak tahun 2018. Kami berkomitmen untuk menyediakan 
              produk terbaik langsung dari kebun pilihan dengan harga yang terjangkau.
            </p>
            
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Misi kami adalah menghadirkan kesegaran alami ke setiap rumah dengan pelayanan terbaik 
              dan produk berkualitas tinggi yang mendukung gaya hidup sehat keluarga Indonesia.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fresh Fruits Collection"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-6 max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">7+</span>
                </div>
                <div>
                  <p className="font-bold text-gray-800">Tahun Pengalaman</p>
                  <p className="text-sm text-gray-600">Melayani dengan sepenuh hati</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
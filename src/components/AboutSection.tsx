import { motion } from 'motion/react';
import { Heart, Users, Globe, TrendingUp } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-96 h-96 bg-green-300 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-300 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center space-y-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Heart className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-700">Our Story</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl text-gray-900">
            Crafted with Purpose,
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Delivered with Passion
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At EverGreen Sweetheart, we believe that what you put into your body matters. 
            That's why we source only the finest organic ingredients and craft each product 
            with love and dedication to your health.
          </p>
        </motion.div>

        {/* Story Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=1000&fit=crop"
                  alt="Fresh organic fruits"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>

              {/* Floating Card */}
              <motion.div
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6 max-w-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl text-gray-900">98%</p>
                    <p className="text-sm text-gray-600">Customer Love</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Our customers rate us with exceptional satisfaction
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <h3 className="text-3xl text-gray-900">
                From Farm to Glass
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Founded in 2020, EverGreen Sweetheart was born from a simple idea: 
                everyone deserves access to nutritious, delicious, and sustainably-sourced 
                healthy beverages. We partner directly with local organic farms to ensure 
                the freshest ingredients make it into every bottle.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment goes beyond just great taste. We're dedicated to reducing 
                our environmental footprint, supporting local communities, and promoting 
                a healthier lifestyle for all.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              {[
                {
                  icon: Users,
                  title: 'Community First',
                  description: 'Supporting local farmers and building stronger communities',
                },
                {
                  icon: Globe,
                  title: 'Sustainability',
                  description: 'Eco-friendly packaging and carbon-neutral delivery',
                },
                {
                  icon: TrendingUp,
                  title: 'Innovation',
                  description: 'Constantly developing new recipes and flavors',
                },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  className="flex gap-4 p-4 rounded-xl hover:bg-green-50 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-1">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 p-12 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {[
            { value: '10,000+', label: 'Happy Customers' },
            { value: '100%', label: 'Organic Ingredients' },
            { value: '50+', label: 'Unique Recipes' },
            { value: '5 Stars', label: 'Average Rating' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl md:text-4xl text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

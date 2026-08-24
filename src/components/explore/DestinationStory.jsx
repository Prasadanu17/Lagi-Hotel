import { motion } from 'framer-motion';

export default function DestinationStory({ destination, index }) {
  const isEven = index % 2 === 0;

  return (
    <div className="py-20 md:py-32 relative">
      <div className="container-lux">
        <div className={`flex flex-col gap-12 lg:gap-24 items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
          
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/5] md:aspect-[16/10] lg:aspect-[4/5] rounded-2xl overflow-hidden group">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-champagne font-display text-2xl italic opacity-50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="h-px w-12 bg-champagne/30" />
            </div>
            
            <h3 className="font-display text-4xl md:text-5xl text-ivory mb-6">
              {destination.name}
            </h3>
            
            <p className="text-ivory/70 font-light text-lg leading-relaxed mb-8">
              {destination.description}
            </p>
            
            {destination.distance && (
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-champagne">
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                {destination.distance}
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}

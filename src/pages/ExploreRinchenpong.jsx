import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ExploreHero from '../components/explore/ExploreHero';
import RinchenpongIntro from '../components/explore/RinchenpongIntro';
import DestinationStory from '../components/explore/DestinationStory';
import NearbyPlaces from '../components/explore/NearbyPlaces';
import ExploreCTA from '../components/explore/ExploreCTA';
import { RINCHENPONG_DESTINATIONS } from '../data/exploreRinchenpong';

export default function ExploreRinchenpong() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-obsidian min-h-screen text-ivory w-full overflow-hidden"
    >
      <ExploreHero />
      <RinchenpongIntro />
      
      {/* Destinations Storytelling Section */}
      <section className="bg-obsidian relative z-10 border-t border-ivory/5">
        {RINCHENPONG_DESTINATIONS.map((destination, index) => (
          <DestinationStory
            key={destination.id}
            destination={destination}
            index={index}
          />
        ))}
      </section>

      <NearbyPlaces />
      <ExploreCTA />
    </motion.main>
  );
}

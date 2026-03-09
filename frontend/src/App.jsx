import { motion, useScroll } from 'framer-motion';
import { stepsData } from './data/strategySteps';
import StepCard from './components/StepCard';
import InterestForm from './components/InterestForm';

function App() {
  // Scroll progress animation requirement
  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen font-sans px-4 sm:px-6 lg:px-8">
      {/* Visual Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <header className="pt-32 pb-20 text-center max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-6"
        >
          The SniperThink Method
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl text-slate-400"
        >
          Scroll down to discover our step-by-step strategy flow.
        </motion.p>
      </header>

      <main className="pb-20">
        {/* Dynamic Rendering of Steps */}
        <div className="relative">
          {/* Decorative center line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -z-10 transform -translate-x-1/2"></div>
          
          {stepsData.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>

        {/* Form Section */}
        <InterestForm />
      </main>
    </div>
  );
}

export default App;
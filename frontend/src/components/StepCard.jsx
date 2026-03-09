import { motion } from 'framer-motion';

const StepCard = ({ step, index }) => {
  const Icon = step.icon;
  
  // Alternate animations based on odd/even index
  const isEven = index % 2 === 0;
  
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: isEven ? -100 : 100, // Slide in from left or right
      rotate: isEven ? -5 : 5
    },
    visible: { 
      opacity: 1, 
      x: 0,
      rotate: 0,
      transition: { type: "spring", stiffness: 50, damping: 12, duration: 0.8 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }} // Triggers when 100px into viewport
      whileHover={{ scale: 1.05, translateY: -10 }} // Interaction requirement
      className="bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700 flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto my-16"
    >
      <div className={`p-6 rounded-full bg-slate-900 shadow-inner ${step.color}`}>
        <Icon size={48} />
      </div>
      <div className="text-center md:text-left">
        <h3 className="text-2xl font-bold text-white mb-2">
          <span className="text-slate-500 mr-3">0{step.id}</span>
          {step.title}
        </h3>
        <p className="text-slate-300 leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
};

export default StepCard;
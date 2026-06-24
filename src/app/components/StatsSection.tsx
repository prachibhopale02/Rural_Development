import { motion } from "motion/react";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "5,000+", label: "ग्रामीण परिवार" },
  { value: "15", label: "विकास परियोजनाएं" },
  { value: "₹2.5 करोड़", label: "निवेश राशि" },
  { value: "98%", label: "डिजिटल साक्षरता" },
];

export function StatsSection() {
  return (
    <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-white/90 text-sm md:text-base font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

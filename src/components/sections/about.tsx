"use client";

import { motion } from "framer-motion";
import { Award, Clock, Users, Utensils } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const stats = [
  { icon: Clock, label: "Years of Excellence", value: "26+" },
  { icon: Utensils, label: "Dishes Crafted", value: "500+" },
  { icon: Users, label: "Happy Guests Monthly", value: "2000+" },
  { icon: Award, label: "Awards Won", value: "15" },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-gray-900">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              title="Our Story"
              subtitle="A legacy of culinary excellence"
              align="left"
            />
            <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              <p>
                Founded in 1998 by Chef Antoine Beaumont, La Maison was born from
                a simple vision: to create a dining experience that feels like
                coming home to the finest table in France.
              </p>
              <p>
                Every ingredient is sourced from trusted local farms and premium
                international suppliers. Every dish is crafted with the precision
                of haute cuisine and the warmth of a family kitchen. Every guest
                is treated as a cherished friend.
              </p>
              <p>
                Two decades later, we remain committed to that founding promise —
                transforming simple meals into extraordinary memories.
              </p>
            </div>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-gray-800">
              {/* Replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-amber-600 dark:text-amber-400">
                  <Utensils size={64} className="mx-auto mb-4 opacity-50" />
                  <p className="text-sm opacity-75">Restaurant Image</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-500/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-500/10 rounded-full -z-10" />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-gray-200 dark:border-gray-800"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon
                size={32}
                className="mx-auto mb-3 text-amber-600 dark:text-amber-400"
              />
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

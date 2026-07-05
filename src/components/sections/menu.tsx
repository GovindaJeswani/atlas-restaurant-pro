"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Leaf, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { menuCategories } from "@/data/restaurant";
import { formatPrice, cn } from "@/lib/utils";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const currentCategory = menuCategories.find((c) => c.id === activeCategory);

  return (
    <section id="menu" className="py-24 md:py-32 bg-gray-50 dark:bg-gray-950">
      <Container>
        <SectionHeading
          title="Our Menu"
          subtitle="Discover our carefully curated selection of dishes, crafted with the finest seasonal ingredients"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer",
                activeCategory === category.id
                  ? "bg-amber-600 text-white shadow-lg"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-amber-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            {currentCategory?.description && (
              <p className="text-center text-gray-500 dark:text-gray-400 mb-8 italic">
                {currentCategory.description}
              </p>
            )}

            <div className="space-y-1">
              {currentCategory?.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 rounded-xl hover:bg-white dark:hover:bg-gray-800/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {item.name}
                        </h3>
                        {item.isPopular && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-full">
                            <Star size={10} fill="currentColor" />
                            Popular
                          </span>
                        )}
                        {item.isVegetarian && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full">
                            <Leaf size={10} />
                            Veg
                          </span>
                        )}
                        {item.isSpicy && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-medium rounded-full">
                            <Flame size={10} />
                            Spicy
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="text-xl font-bold text-amber-600 dark:text-amber-400">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-12">
          Prices are subject to change. Please inform your server of any allergies or dietary requirements.
        </p>
      </Container>
    </section>
  );
}

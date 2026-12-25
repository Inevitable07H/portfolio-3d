"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/constants";

export default function Skills() {
    const groups = [
        { title: "Technical Skills", items: SKILLS.technical },
        { title: "Tools & Technologies", items: SKILLS.tools },
        ...SKILLS.groups,
        { title: "Soft Skills", items: SKILLS.soft },
    ];

    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
                >
                    Professional Arsenal
                </motion.h2>
                <div className="grid gap-12 max-w-5xl mx-auto">
                    {groups.map((group) => (
                        <div key={group.title}>
                            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-2 h-8 bg-cyan-500 rounded-full" />
                                {group.title}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {group.items.map((skill, index) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.03 }}
                                        whileHover={{ scale: 1.05 }}
                                        className="px-5 py-2 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-200 hover:border-cyan-400/50 font-medium text-sm tracking-wide"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

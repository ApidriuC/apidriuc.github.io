import { motion } from "framer-motion";
import { SectionFrameProps } from 'types/props';

export const SectionFrame = ({ id, className, children }: SectionFrameProps) => (
    // El id va fuera del elemento animado para que el scroll llegue a la posición correcta.
    <section id={id} className="scroll-mt-3">
        <motion.div
            className={`${className} section-motion`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
            {children}
        </motion.div>
    </section>
);
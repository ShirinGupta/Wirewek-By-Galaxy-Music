import { motion } from "framer-motion";
import { Sparkles, Music, Target, Rocket } from "lucide-react";
import Layout from "@/components/layout/Layout";

const timelineEvents = [
  {
    year: "2014",
    title: "The Beginning",
    description: "The Galaxy Music was founded with a vision to revolutionize the music equipment industry in India.",
    icon: Sparkles,
  },
  {
    year: "2017",
    title: "Expansion",
    description: "Expanded our catalog to include studio gear and professional audio equipment, serving recording studios across India.",
    icon: Music,
  },
  {
    year: "2020",
    title: "Wirewek Launch",
    description: "Launched Wirewek as a dedicated brand for premium microphones, strings, and musical accessories.",
    icon: Target,
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description: "Embraced digital platforms to reach musicians nationwide, making quality gear accessible to all.",
    icon: Rocket,
  },
];

const BrandStory = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Our Journey
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6">
              The <span className="text-gradient-gold">Wirewek</span> Story
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A journey driven by passion for music, commitment to quality, and 
              the dream of empowering every musician with professional-grade equipment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-center mb-12"
            >
              Our <span className="text-gradient-gold">Timeline</span>
            </motion.h2>

            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

              {/* Events */}
              <div className="space-y-12">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-start gap-8 md:gap-12 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 pl-20 md:pl-0 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <span className="text-primary font-bold text-lg">{event.year}</span>
                      <h3 className="text-xl font-semibold mt-1 mb-2">{event.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    {/* Icon */}
                    <div className="absolute left-4 md:relative md:left-0 flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10">
                      <event.icon className="w-4 h-4 text-primary-foreground" />
                    </div>

                    {/* Spacer for alignment */}
                    <div className="hidden md:block flex-1" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-16 lg:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Founder's Note
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mt-3">
                A Message From Our <span className="text-gradient-gold">Founder</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 text-6xl text-primary/20 font-serif">"</div>
              <blockquote className="text-lg text-muted-foreground leading-relaxed space-y-4 pl-8">
                <p>
                  Music has always been more than just sound – it's emotion, expression, 
                  and connection. When I started this journey, I had one simple goal: 
                  to make professional-grade equipment accessible to every musician in India.
                </p>
                <p>
                  Every microphone we offer, every string we source, carries with it our 
                  commitment to your musical journey. We don't just sell products; we 
                  empower dreams.
                </p>
                <p>
                  At Wirewek, we believe that great sound shouldn't be a privilege – 
                  it should be a right for every musician who dares to create.
                </p>
              </blockquote>
              <div className="mt-6 pl-8">
                <div className="font-semibold">The Wirewek Team</div>
                <div className="text-sm text-muted-foreground">Powered by The Galaxy Music</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Our <span className="text-gradient-gold">Craftsmanship</span> Philosophy
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every product in our catalog represents our unwavering commitment to quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Materials",
                description: "We source only the finest materials from trusted manufacturers worldwide, ensuring durability and performance.",
                image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=400&auto=format&fit=crop",
              },
              {
                title: "Rigorous Testing",
                description: "Every product undergoes thorough quality checks before reaching your hands, guaranteeing professional-grade performance.",
                image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&auto=format&fit=crop",
              },
              {
                title: "Expert Curation",
                description: "Our team of experienced musicians curates each product, ensuring it meets the real-world needs of performers.",
                image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&auto=format&fit=crop",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BrandStory;

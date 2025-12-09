import { motion } from "framer-motion";
import { Award, Users, Globe, Target } from "lucide-react";
import Layout from "@/components/layout/Layout";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6">
              Crafting  in Sound
            </h1>
            <p className="text-lg text-white leading-relaxed">
              Wirewek is your trusted partner for premium musical equipment and accessories. 
              We bring you professional-grade products that define quality and performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-8">About Wirewek</h2>
              <div className="space-y-6 text-white leading-relaxed">
                <p className="text-lg font-medium text-primary">
                  Wirewek — A musical instruments brand founded by The Galaxy Music.
                </p>
                <p>
                  "Wirewek" — born from the word wire, the string & cables that sings through musical instruments, and wek, meaning a full week, all seven days. Together they create a feeling: that the string, the wire, the music — is always close to the musician's heart, every moment of every week. It symbolizes the bond between a musician and their instrument, a connection that never fades, a companion that remains by their side through all days, all moods, all seasons.
                </p>
                <p>
                  Wirewek is a contemporary musical instrument brand built on a foundation of precision, dedication, and genuine respect for musicians. Every instrument we create reflects our commitment to superior craftsmanship, refined tonal quality, and dependable performance. Whether in the hands of a beginner discovering their first notes or a professional shaping their signature sound, Wirewek instruments are designed to inspire confidence in studios, classrooms, and live performance venues.
                </p>
                <p>
                  Our brand emerged from years of careful research and meaningful conversations with the people who matter most—musicians themselves. By listening closely to their experiences, frustrations, and aspirations, we gained the insight needed to develop instruments that truly serve their artistic needs. Each product is the result of real-world feedback translated into thoughtful design and meticulous engineering.
                </p>
                <p>
                  To ensure remarkable consistency and performance, Wirewek draws upon advanced manufacturing knowledge inspired by some of the world's most respected musical instrument hubs, including Germany, Japan, Taiwan, India, and China. These global influences help us combine proven techniques with modern innovation, giving every Wirewek instrument a balance of durability, playability, and expressive sound.
                </p>
                <p>
                  At its core, Wirewek represents a promise: to provide high-value musical tools that support creativity, elevate performance, and grow alongside every musician who chooses to make music with us.
                </p>

                <div className="border-t border-border pt-8 mt-12">
                  <h3 className="text-xl md:text-2xl font-bold mb-6 text-primary">
                    The Story Behind the Brand
                  </h3>
                  <h4 className="text-lg font-semibold mb-4">
                    From the Owner's Desk
                  </h4>
                  <div className="space-y-4">
                    <p>
                      I grew up surrounded by music. One of my uncles played the flute, another played the tabla and harmonium, and another ran a musical instrument shop. Being in this environment every day, I naturally developed a deep love for instruments and eventually learned to play the guitar.
                    </p>
                    <p>
                      Later, I started my own trading business in musical instruments, learning the industry from the ground up. After gaining years of experience, I opened my first musical instrument showroom in my hometown. With dedication and deep understanding of musicians' needs, I gradually expanded the showroom to new areas, reaching more artists and learners.
                    </p>
                    <p>
                      For 25 years, I listened closely to musicians, students, and beginners share what they loved — and what they wished their instruments did better. I saw which products truly supported their growth, and which ones left them disappointed.
                    </p>
                    <p>
                      Over time, I realized there was a need for a brand that focused on real quality, shaped by real customer feedback. That realization inspired me to begin manufacturing instruments myself.
                    </p>
                    <p>
                      Today, my brand is built on decades of experience, passion, and the dream of giving every artist an instrument they can trust.
                    </p>
                    <p>
                      At Wirewek, our focus is clear: to craft reliable, expressive instruments that genuinely support musicians. Guided by authentic feedback and global manufacturing expertise, we deliver tools that inspire confidence and elevate performance.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="/owner.jpg"
                  alt="Owner of Wirewek"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-6 shadow-xl">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-sm text-white">Years of Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              What <span className="text-gradient-gold">Drives Us</span>
            </h2>
            <p className="text-white max-w-2xl mx-auto">
              Our core values guide everything we do at Wirewek
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Quality First",
                description: "We never compromise on quality. Every product is carefully vetted to meet professional standards.",
              },
              {
                icon: Users,
                title: "Customer Focus",
                description: "Your success is our success. We're committed to helping you find the perfect gear for your needs.",
              },
              {
                icon: Globe,
                title: "Wide Reach",
                description: "From metros to tier-2 cities, we deliver quality equipment across India.",
              },
              {
                icon: Target,
                title: "Expert Guidance",
                description: "Our team of musicians provides expert recommendations based on real-world experience.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galaxy Music */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-xs uppercase tracking-wider text-white">
              Powered by
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-6">
              The Galaxy <span className="text-gradient-gold">Music</span>
            </h2>
            <p className="text-white leading-relaxed mb-8">
              The Galaxy Music is our parent company with over a decade of experience 
              in the music industry. Their expertise in sourcing, quality control, and 
              distribution enables us to bring you the finest products at competitive prices.
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
                <div className="text-xs text-white mt-1">Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">50+</div>
                <div className="text-xs text-white mt-1">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">10K+</div>
                <div className="text-xs text-white mt-1">Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

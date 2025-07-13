
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Rocket, Users, Award } from "lucide-react";

export const About = () => {
  const stats = [
    { icon: Code, value: "50+", label: "Projects Completed" },
    { icon: Rocket, value: "3+", label: "Years Experience" },
    { icon: Users, value: "20+", label: "Happy Clients" },
    { icon: Award, value: "15+", label: "Technologies" },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 hover:shadow-xl transition-shadow duration-300">
              <CardContent>
                <p className="text-lg leading-relaxed mb-6">
                  Hello! I'm Zayn Miraj, a passionate software engineer with a deep love for creating 
                  innovative digital solutions. With over 3 years of experience in full-stack development, 
                  I specialize in building scalable web applications and mobile solutions.
                </p>
                <p className="text-lg leading-relaxed mb-6">
                  My journey in technology started with a curiosity about how things work, which led me 
                  to explore various programming languages and frameworks. I'm constantly learning and 
                  adapting to new technologies to stay at the forefront of the industry.
                </p>
                <p className="text-lg leading-relaxed">
                  When I'm not coding, I enjoy contributing to open-source projects, mentoring aspiring 
                  developers, and exploring the latest trends in AI and machine learning.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
                  <CardContent>
                    <stat.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

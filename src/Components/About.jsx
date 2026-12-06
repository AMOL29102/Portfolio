import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const { isDarkMode } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={`min-h-screen py-20 ${isDarkMode ? '' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold text-center mb-16 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>About Me</h2>

        {/* Introduction and Education Section */}
        <motion.div
          variants={sectionVariants}
          className="grid md:grid-cols-2 gap-12 mb-12"
        >
          {/* Introduction */}
          <div>
            <h3 className={`text-2xl font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Introduction</h3>
            <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
              I'm a full-time Java Backend Developer with 10+ months of experience building REST APIs, JPOS components, and scalable batch and asynchronous processing workflows for fintech credit card billing, reconciliation, and tokenization across 7 bank partners. Having completed my B.E. in Information Technology at Pune Institute of Computer Technology (CGPA: 9.65, 2026), I work hands-on with ISO 8583, Visa Token Service integration, Apache Airflow, AWS Batch, PostgreSQL, and CI/CD, with a strong foundation in OOP, clean code, and Agile/Scrum.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className={`text-2xl font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Education</h3>
            <ul className="space-y-4">
              <li className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                🎓 <span className="font-semibold">Pune Institute of Computer Technology, Pune</span> <br />
                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>B.E. Information Technology | CGPA: 9.65</span> <br />
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Year of passing: 2026</span> <br />
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Relevant Coursework: Data Structures &amp; Algorithms, DBMS, Object-Oriented Programming, Operating Systems
                </span>
              </li>
              <li className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                🎓 <span className="font-semibold">Rajarshi Shahu Junior Science College, Latur</span> <br />
                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>HSC (Science): 74.33%</span> <br />
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Year of passing: 2022</span>
              </li>
              <li className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                🎓 <span className="font-semibold">Pratap Vidya Mandir, Chopda</span> <br />
                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>SSC: 97.60%</span> <br />
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Year of passing: 2020</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Experience and Achievements Section */}
        <motion.div
          variants={sectionVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Experience Section Title */}
          <div className="md:col-span-2">
            <h3 className={`text-2xl font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Experience</h3>
          </div>

          {/* FPL Technologies (Most Recent) */}
          <motion.div
            className={`md:col-span-2 p-6 rounded-2xl transition-all duration-300 border ${isDarkMode ? 'bg-gray-900/40 backdrop-blur-xl border-gray-700/50 shadow-xl hover:border-blue-500/40 hover:shadow-blue-500/10' : 'bg-white/70 backdrop-blur-xl border-gray-200/80 shadow-lg hover:border-blue-400/50 hover:shadow-xl'}`}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
              <h4 className={`text-xl font-semibold ${isDarkMode ? '' : 'text-gray-800'}`}>
                FPL Technologies Pvt. Ltd. (OneCard) | Software Engineer
              </h4>
              <p className={`text-sm font-medium ${isDarkMode ? 'text-blue-400' : 'text-[#4a8dc9]'}`}>
                💼 Jan 2026 – Present
              </p>
            </div>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Java, JPOS, RESTful APIs, PostgreSQL, Apache Airflow, ISO 8583
            </p>

            <div className="space-y-5">
              <div>
                <h5 className={`font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  MAP Project: NFC Mobile Payments &amp; Tokenization{' '}
                  <span className={`font-normal text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    | Visa Token Service (VTS), Temporal.io, REST APIs
                  </span>
                </h5>
                <ul className={`list-disc ml-5 space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>Contributed to the Visa Token Service (VTS) integration for NFC tap-to-pay mobile payments, working on token provisioning, replenishment, and repersonalization workflows using Visa Digital Enablement APIs.</li>
                  <li>Implemented fault-tolerant asynchronous workflows with Temporal.io to process Visa-initiated token events, using configurable retry policies and exponential backoff for reliable token status notifications.</li>
                  <li>Built RESTful APIs for card enrollment and token management, integrated with internal notification services to trigger push notifications for key replenishment and token repersonalization requests.</li>
                </ul>
              </div>

              <div>
                <h5 className={`font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  Core Billing &amp; Reconciliation{' '}
                  <span className={`font-normal text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    | Java, PostgreSQL, Batch Jobs, PDF Generation
                  </span>
                </h5>
                <ul className={`list-disc ml-5 space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>Implemented the Settlement-in-Progress (SIP) completion workflow handling state transitions from acceptance to completion, with idempotency guards, policy trigger configuration, and multi-day EOD batch processing with historical state lookups.</li>
                  <li>Built a bank write-off reconciliation service validating amount breakups (principal, interest, fees, taxes), with null-safe parsing and automated total calculation.</li>
                  <li>Enhanced the PDF statement generation pipeline with type-based rendering, dynamic interest rate display, multi-bank branding (logos/footers), and conditional FPL address rendering.</li>
                  <li>Implemented IGST handling for billing interest posting and contributed to batch job infrastructure for bill-day migration affecting 500K+ cardholder records.</li>
                </ul>
              </div>

              <div>
                <h5 className={`font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  Airflow &amp; AWS Batch Processing{' '}
                  <span className={`font-normal text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    | Apache Airflow, AWS Batch, Fargate, Multithreading
                  </span>
                </h5>
                <ul className={`list-disc ml-5 space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>Developed and deployed an Apache Airflow DAG orchestrating AWS Batch jobs on Fargate for mass bill-day migration of credit card billing cycles across 7 bank partners.</li>
                  <li>Built the underlying bulk migration REST API with configurable batch sizes and multithreaded execution to process millions of cardholder records.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Nikhil Motors */}
          <motion.div
            className={`md:col-span-2 p-6 rounded-2xl transition-all duration-300 border ${isDarkMode ? 'bg-gray-900/40 backdrop-blur-xl border-gray-700/50 shadow-xl hover:border-blue-500/40 hover:shadow-blue-500/10' : 'bg-white/70 backdrop-blur-xl border-gray-200/80 shadow-lg hover:border-blue-400/50 hover:shadow-xl'}`}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
              <h4 className={`text-xl font-semibold ${isDarkMode ? '' : 'text-gray-800'}`}>
                Nikhil Motors | SDE Intern (Full Stack Developer)
              </h4>
              <p className={`text-sm font-medium ${isDarkMode ? 'text-blue-400' : 'text-[#4a8dc9]'}`}>
                💼 Aug 2024 – Oct 2024
              </p>
            </div>
            <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              React, Node.js, PostgreSQL, AWS (S3, EC2)
            </p>
            <ul className={`list-disc ml-5 space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <li>Engineered a scalable automotive marketplace using React.js and Node.js with search and filter by fuel, vehicle type, and keywords, improving search efficiency by 60%.</li>
              <li>Created role-based dashboards: Admin (full access), Employee (manage cars &amp; drivers), Driver (add maintenance &amp; upload images).</li>
            </ul>
          </motion.div>

          {/* Achievements Section */}
          <div className="md:col-span-2 mt-4">
            <h3 className={`text-2xl font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Achievements</h3>
            <motion.div
              className={`p-6 rounded-2xl transition-all duration-300 border ${isDarkMode ? 'bg-gray-900/40 backdrop-blur-xl border-gray-700/50 shadow-xl hover:border-blue-500/40 hover:shadow-blue-500/10' : 'bg-white/70 backdrop-blur-xl border-gray-200/80 shadow-lg hover:border-blue-400/50 hover:shadow-xl'}`}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <ul className={`list-disc ml-5 space-y-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <li>
                  Co-authored a research paper on <span className="font-semibold">blockchain-based authentication for genuine goods</span> (Solidity, React), accepted for publication at <span className="font-semibold">IEEE ICBDS 2024</span>.{' '}
                  <a
                    href="https://ieeexplore.ieee.org/document/10837550"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 font-medium hover:underline ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-[#4a8dc9] hover:text-blue-600'}`}
                  >
                    <ExternalLink className="w-4 h-4 inline" aria-hidden="true" />
                    <span>View Paper</span>
                  </a>
                </li>
                <li>
                  Graduated from the <span className="font-semibold">Citi Bridge Program 2025</span> as one of the top 25 students, completing a 5-day program including an intensive 24-hour hackathon.
                </li>
                <li>
                  Winner of <span className="font-semibold">NICE CoDay Hackathon 2024</span> for solving an EV charging optimization challenge.
                </li>
                <li>
                  <span className="font-semibold">Tech Head at PICT&apos;s Coders&apos; League (PCL)</span>: Led initiatives to improve programming skills and organize coding events.
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

export default About;

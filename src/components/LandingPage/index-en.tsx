"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import styles from "./styles.module.css";

const LandingPage: React.FC = () => {



  return (
    <div className={styles.landing}>
      {/* Navigation */}
      <nav className={`${styles.nav} ${styles.navScrolled}`}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>💰</span>
            <span className={styles.logoText}>Mikassa</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#features" className={styles.navLink}>
              Features
            </a>
            <a href="#how-it-works" className={styles.navLink}>
              How It Works
            </a>
            <a href="#benefits" className={styles.navLink}>
              Benefits
            </a>
            <Link href={ROUTES.LOGIN} className={styles.loginButton}>
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroCircle}></div>
          <div className={styles.heroCircle}></div>
          <div className={styles.heroCircle}></div>
        </div>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              <span className={styles.titleGradient}>Automated</span> Crypto-to-Fiat
              <br />
              Payment Processing
            </h1>
            <p className={styles.heroDescription}>
              Professional merchant solution for crypto exchanges. Seamlessly process
              fiat payouts for your customers' crypto-to-cash exchange requests with
              our automated infrastructure.
            </p>
            <div className={styles.heroCta}>
              <Link href={ROUTES.LOGIN} className={styles.ctaButton}>
                Get Started
                <span className={styles.ctaArrow}>→</span>
              </Link>
              <a href="#how-it-works" className={styles.ctaSecondary}>
                Learn More
              </a>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>99.9%</div>
                <div className={styles.statLabel}>Uptime</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>$50M+</div>
                <div className={styles.statLabel}>Monthly Volume</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>24/7</div>
                <div className={styles.statLabel}>Support</div>
              </div>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.floatingCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>💳</span>
                <span className={styles.cardTitle}>Payment Processing</span>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
                <div className={styles.cardStats}>
                  <div className={styles.cardStat}>
                    <span>✓</span> Instant Verification
                  </div>
                  <div className={styles.cardStat}>
                    <span>✓</span> Auto Processing
                  </div>
                  <div className={styles.cardStat}>
                    <span>✓</span> Real-time Updates
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Powerful Features</h2>
            <p className={styles.sectionDescription}>
              Everything you need to manage crypto-to-fiat transactions efficiently
            </p>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3 className={styles.featureTitle}>Instant Processing</h3>
              <p className={styles.featureDescription}>
                Automated transaction processing with real-time status updates and
                instant notifications.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔒</div>
              <h3 className={styles.featureTitle}>Secure & Compliant</h3>
              <p className={styles.featureDescription}>
                Bank-grade security with full compliance to financial regulations and
                KYC/AML requirements.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📊</div>
              <h3 className={styles.featureTitle}>Advanced Analytics</h3>
              <p className={styles.featureDescription}>
                Comprehensive reporting and analytics to track performance and optimize
                your operations.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔄</div>
              <h3 className={styles.featureTitle}>Multi-Bank Support</h3>
              <p className={styles.featureDescription}>
                Connect multiple bank accounts and payment methods for maximum
                flexibility.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📱</div>
              <h3 className={styles.featureTitle}>Mobile Management</h3>
              <p className={styles.featureDescription}>
                Manage devices and monitor transactions on the go with our mobile-ready
                platform.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💰</div>
              <h3 className={styles.featureTitle}>Competitive Rates</h3>
              <p className={styles.featureDescription}>
                Low commission fees with transparent pricing and no hidden charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className={styles.howItWorks}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <p className={styles.sectionDescription}>
              Simple integration process to start processing payments
            </p>
          </div>
          <div className={styles.stepsContainer}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3 className={styles.stepTitle}>Exchange Receives Request</h3>
              <p className={styles.stepDescription}>
                Customer submits crypto-to-cash exchange request on your platform
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>API Integration</h3>
              <p className={styles.stepDescription}>
                Your exchange sends the request to Mikassa via our secure API
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Automated Processing</h3>
              <p className={styles.stepDescription}>
                Our system processes the fiat payout through connected bank accounts
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <h3 className={styles.stepTitle}>Instant Confirmation</h3>
              <p className={styles.stepDescription}>
                Customer receives payment and both parties get real-time notifications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className={styles.benefits}>
        <div className={styles.container}>
          <div className={styles.benefitsContent}>
            <div className={styles.benefitsText}>
              <h2 className={styles.benefitsTitle}>
                Why Choose Mikassa for Your Exchange?
              </h2>
              <ul className={styles.benefitsList}>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>Reduce Operational Costs</strong>
                    <p>Eliminate manual processing and reduce staff overhead</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>Scale Effortlessly</strong>
                    <p>Handle thousands of transactions without additional resources</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>Improve Customer Satisfaction</strong>
                    <p>Fast, reliable payouts lead to happy customers and repeat business</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>Complete Transparency</strong>
                    <p>Real-time tracking and comprehensive reporting for all transactions</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className={styles.benefitsImage}>
              <div className={styles.statsCard}>
                <div className={styles.statsCardHeader}>Performance Metrics</div>
                <div className={styles.statsCardBody}>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>Avg. Processing Time</div>
                    <div className={styles.metricValue}>2.3 min</div>
                  </div>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>Success Rate</div>
                    <div className={styles.metricValue}>98.7%</div>
                  </div>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>Active Merchants</div>
                    <div className={styles.metricValue}>1,200+</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Ready to Get Started?</h2>
            <p className={styles.ctaDescription}>
              Join hundreds of crypto exchanges already using Mikassa to process their
              fiat payouts.
            </p>
            <Link href={ROUTES.LOGIN} className={styles.ctaButtonLarge}>
              Start Processing Now
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <div className={styles.logo}>
                <span className={styles.logoIcon}>💰</span>
                <span className={styles.logoText}>Mikassa</span>
              </div>
              <p className={styles.footerDescription}>
                Professional merchant solution for crypto exchanges
              </p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>Product</h4>
                <a href="#features" className={styles.footerLink}>
                  Features
                </a>
                <a href="#how-it-works" className={styles.footerLink}>
                  How It Works
                </a>
                <a href="#benefits" className={styles.footerLink}>
                  Benefits
                </a>
              </div>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>Company</h4>
                <a href="#" className={styles.footerLink}>
                  About Us
                </a>
                <a href="#" className={styles.footerLink}>
                  Contact
                </a>
                <Link href={ROUTES.SUPPORT} className={styles.footerLink}>
                  Support
                </Link>
              </div>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>Legal</h4>
                <a href="#" className={styles.footerLink}>
                  Privacy Policy
                </a>
                <a href="#" className={styles.footerLink}>
                  Terms of Service
                </a>
                <a href="#" className={styles.footerLink}>
                  Compliance
                </a>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p className={styles.footerCopyright}>
              © 2025 Mikassa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

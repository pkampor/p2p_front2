import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/constants";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import styles from "./styles.module.css";

const LandingPage: React.FC = () => {
  const t = useTranslations("landing");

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
              {t("nav.features")}
            </a>
            <a href="#how-it-works" className={styles.navLink}>
              {t("nav.howItWorks")}
            </a>
            <a href="#benefits" className={styles.navLink}>
              {t("nav.benefits")}
            </a>
            <LanguageSwitcher />
            <Link href={ROUTES.LOGIN} className={styles.loginButton}>
              {t("nav.signIn")}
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
              <span className={styles.titleGradient}>{t("hero.title.automated")}</span>{" "}
              {t("hero.title.rest")}
            </h1>
            <p className={styles.heroDescription}>
              {t("hero.description")}
            </p>
            <div className={styles.heroCta}>
              <Link href={ROUTES.LOGIN} className={styles.ctaButton}>
                {t("hero.getStarted")}
                <span className={styles.ctaArrow}>→</span>
              </Link>
              <a href="#how-it-works" className={styles.ctaSecondary}>
                {t("hero.learnMore")}
              </a>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>99.9%</div>
                <div className={styles.statLabel}>{t("hero.stats.uptime")}</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>$50M+</div>
                <div className={styles.statLabel}>{t("hero.stats.monthlyVolume")}</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>24/7</div>
                <div className={styles.statLabel}>{t("hero.stats.support")}</div>
              </div>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.floatingCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>💳</span>
                <span className={styles.cardTitle}>{t("hero.card.title")}</span>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
                <div className={styles.cardStats}>
                  <div className={styles.cardStat}>
                    <span>✓</span> {t("hero.card.instantVerification")}
                  </div>
                  <div className={styles.cardStat}>
                    <span>✓</span> {t("hero.card.autoProcessing")}
                  </div>
                  <div className={styles.cardStat}>
                    <span>✓</span> {t("hero.card.realtimeUpdates")}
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
            <h2 className={styles.sectionTitle}>{t("features.title")}</h2>
            <p className={styles.sectionDescription}>
              {t("features.description")}
            </p>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3 className={styles.featureTitle}>{t("features.items.instantProcessing.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.instantProcessing.description")}
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔒</div>
              <h3 className={styles.featureTitle}>{t("features.items.secureCompliant.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.secureCompliant.description")}
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📊</div>
              <h3 className={styles.featureTitle}>{t("features.items.advancedAnalytics.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.advancedAnalytics.description")}
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔄</div>
              <h3 className={styles.featureTitle}>{t("features.items.multiBankSupport.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.multiBankSupport.description")}
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📱</div>
              <h3 className={styles.featureTitle}>{t("features.items.mobileManagement.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.mobileManagement.description")}
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💰</div>
              <h3 className={styles.featureTitle}>{t("features.items.competitiveRates.title")}</h3>
              <p className={styles.featureDescription}>
                {t("features.items.competitiveRates.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className={styles.howItWorks}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t("howItWorks.title")}</h2>
            <p className={styles.sectionDescription}>
              {t("howItWorks.description")}
            </p>
          </div>
          <div className={styles.stepsContainer}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3 className={styles.stepTitle}>{t("howItWorks.steps.step1.title")}</h3>
              <p className={styles.stepDescription}>
                {t("howItWorks.steps.step1.description")}
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>{t("howItWorks.steps.step2.title")}</h3>
              <p className={styles.stepDescription}>
                {t("howItWorks.steps.step2.description")}
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>{t("howItWorks.steps.step3.title")}</h3>
              <p className={styles.stepDescription}>
                {t("howItWorks.steps.step3.description")}
              </p>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <h3 className={styles.stepTitle}>{t("howItWorks.steps.step4.title")}</h3>
              <p className={styles.stepDescription}>
                {t("howItWorks.steps.step4.description")}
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
                {t("benefits.title")}
              </h2>
              <ul className={styles.benefitsList}>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>{t("benefits.items.reduceCosts.title")}</strong>
                    <p>{t("benefits.items.reduceCosts.description")}</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>{t("benefits.items.scaleEffortlessly.title")}</strong>
                    <p>{t("benefits.items.scaleEffortlessly.description")}</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>{t("benefits.items.improveSatisfaction.title")}</strong>
                    <p>{t("benefits.items.improveSatisfaction.description")}</p>
                  </div>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitIcon}>✓</span>
                  <div>
                    <strong>{t("benefits.items.completeTransparency.title")}</strong>
                    <p>{t("benefits.items.completeTransparency.description")}</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className={styles.benefitsImage}>
              <div className={styles.statsCard}>
                <div className={styles.statsCardHeader}>{t("benefits.metrics.title")}</div>
                <div className={styles.statsCardBody}>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>{t("benefits.metrics.avgProcessing")}</div>
                    <div className={styles.metricValue}>2.3 мин</div>
                  </div>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>{t("benefits.metrics.successRate")}</div>
                    <div className={styles.metricValue}>98.7%</div>
                  </div>
                  <div className={styles.metric}>
                    <div className={styles.metricLabel}>{t("benefits.metrics.activeMerchants")}</div>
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
            <h2 className={styles.ctaTitle}>{t("cta.title")}</h2>
            <p className={styles.ctaDescription}>
              {t("cta.description")}
            </p>
            <Link href={ROUTES.LOGIN} className={styles.ctaButtonLarge}>
              {t("cta.button")}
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
                {t("footer.description")}
              </p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>{t("footer.product")}</h4>
                <a href="#features" className={styles.footerLink}>
                  {t("nav.features")}
                </a>
                <a href="#how-it-works" className={styles.footerLink}>
                  {t("nav.howItWorks")}
                </a>
                <a href="#benefits" className={styles.footerLink}>
                  {t("nav.benefits")}
                </a>
              </div>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>{t("footer.company")}</h4>
                <a href="#" className={styles.footerLink}>
                  {t("footer.about")}
                </a>
                <a href="#" className={styles.footerLink}>
                  {t("footer.contact")}
                </a>
                <Link href={ROUTES.SUPPORT} className={styles.footerLink}>
                  {t("footer.support")}
                </Link>
              </div>
              <div className={styles.footerColumn}>
                <h4 className={styles.footerColumnTitle}>{t("footer.legal")}</h4>
                <a href="#" className={styles.footerLink}>
                  {t("footer.privacy")}
                </a>
                <a href="#" className={styles.footerLink}>
                  {t("footer.terms")}
                </a>
                <a href="#" className={styles.footerLink}>
                  {t("footer.compliance")}
                </a>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p className={styles.footerCopyright}>
              {t("footer.copyright")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

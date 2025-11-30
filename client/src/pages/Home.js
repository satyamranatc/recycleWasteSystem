import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Zap, DollarSign, Truck, Users, Award, Leaf, TrendingUp, MapPin, Calendar } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const handleStartRecycling = () => {
    const user = localStorage.getItem("userPhone");
    if (user) {
      navigate("/recycle");
    } else {
      navigate("/login");
    }
  };

  const scrollToAbout = () => {
    const section = document.getElementById("about-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStart = () => {
    const getUser = () => {
      try {
        const userStr = localStorage.getItem("user");
        if (!userStr || userStr === "undefined" || userStr === "null") return null;
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    };
    const user = getUser();

    if (user) {
      if (user.role === "company") navigate("/company-dashboard");
      else navigate("/user-dashboard");
    } else {
      navigate("/select-role");
    }
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>♻️</span>
            <span style={styles.logoText}>EcoRecycle</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#home" style={styles.navLink}>Home</a>
            <a href="#how-it-works" style={styles.navLink}>How It Works</a>
            <a href="#about-section" style={styles.navLink}>About</a>
            <button onClick={() => navigate("/login")} style={styles.loginBtn}>Login</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Turn Your Waste Into Worth</h1>
            <p style={styles.heroSubtitle}>
              Connect with verified recycling companies, schedule pickups, and earn
              rewards while contributing to a sustainable future.
            </p>

            <div style={styles.heroButtons}>
              <button style={styles.btnPrimary} onClick={handleStartRecycling}>
                ♻️ Start Recycling
              </button>
              <button style={styles.btnSecondary} onClick={scrollToAbout}>
                Learn More
              </button>
            </div>

            <div style={styles.statsContainer}>
              <div style={styles.statBox}>
                <TrendingUp size={32} style={styles.statIcon} />
                <h2 style={styles.statNumber}>50K+</h2>
                <p style={styles.statLabel}>Tons Recycled</p>
              </div>
              <div style={styles.statBox}>
                <Users size={32} style={styles.statIcon} />
                <h2 style={styles.statNumber}>10K+</h2>
                <p style={styles.statLabel}>Active Users</p>
              </div>
              <div style={styles.statBox}>
                <Award size={32} style={styles.statIcon} />
                <h2 style={styles.statNumber}>200+</h2>
                <p style={styles.statLabel}>Verified Companies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={styles.howSection}>
        <h1 style={styles.sectionTitle}>How It Works</h1>
        <p style={styles.sectionSubtitle}>Simple steps to make recycling easy and rewarding</p>

        <div style={styles.howGrid}>
          <div style={styles.howCard}>
            <div style={styles.howIconCircle}>
              <MapPin size={40} color="#10b981" />
            </div>
            <h3 style={styles.howCardTitle}>1. Submit Request</h3>
            <p style={styles.howCardText}>Upload photos and details of your recyclable waste with location.</p>
          </div>

          <div style={styles.howCard}>
            <div style={styles.howIconCircle}>
              <Shield size={40} color="#3b82f6" />
            </div>
            <h3 style={styles.howCardTitle}>2. Admin Verification</h3>
            <p style={styles.howCardText}>Request verified and forwarded to trusted recycling companies.</p>
          </div>

          <div style={styles.howCard}>
            <div style={styles.howIconCircle}>
              <Truck size={40} color="#f59e0b" />
            </div>
            <h3 style={styles.howCardTitle}>3. Pickup Scheduled</h3>
            <p style={styles.howCardText}>Company assigns rider for convenient doorstep collection.</p>
          </div>

          <div style={styles.howCard}>
            <div style={styles.howIconCircle}>
              <DollarSign size={40} color="#8b5cf6" />
            </div>
            <h3 style={styles.howCardTitle}>4. Earn Rewards</h3>
            <p style={styles.howCardText}>Get paid upon successful collection and recycling.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-section" style={styles.aboutSection}>
        <div style={styles.aboutContainer}>
          <div style={styles.aboutImage}>
            <div style={styles.imageWrapper}>
              <Leaf size={200} color="#10b981" strokeWidth={1} />
              <div style={styles.imageBadge}>
                <span style={styles.badgeIcon}>🌍</span>
                <span style={styles.badgeText}>Eco-Friendly</span>
              </div>
            </div>
          </div>

          <div style={styles.aboutContent}>
            <h2 style={styles.aboutTitle}>Making Recycling Simple for Everyone</h2>
            <p style={styles.aboutText}>
              Our platform connects individuals with verified recycling companies,
              making it easier than ever to dispose of waste responsibly while
              earning rewards and contributing to a cleaner planet.
            </p>

            <div style={styles.aboutPoints}>
              <div style={styles.point}>
                <div style={styles.pointIcon}>
                  <Shield size={24} color="#10b981" />
                </div>
                <div>
                  <h4 style={styles.pointTitle}>Verified Companies</h4>
                  <p style={styles.pointText}>Every recycling partner is verified and trustworthy</p>
                </div>
              </div>

              <div style={styles.point}>
                <div style={styles.pointIcon}>
                  <Zap size={24} color="#10b981" />
                </div>
                <div>
                  <h4 style={styles.pointTitle}>Real-time Tracking</h4>
                  <p style={styles.pointText}>Track the status of your pickups anytime, anywhere</p>
                </div>
              </div>

              <div style={styles.point}>
                <div style={styles.pointIcon}>
                  <DollarSign size={24} color="#10b981" />
                </div>
                <div>
                  <h4 style={styles.pointTitle}>Instant Rewards</h4>
                  <p style={styles.pointText}>Earn credits or payments for your recyclable waste</p>
                </div>
              </div>

              <div style={styles.point}>
                <div style={styles.pointIcon}>
                  <Calendar size={24} color="#10b981" />
                </div>
                <div>
                  <h4 style={styles.pointTitle}>Flexible Scheduling</h4>
                  <p style={styles.pointText}>Choose pickup times that work best for you</p>
                </div>
              </div>
            </div>

            <button style={styles.startBtn} onClick={handleStart}>
              Start Recycling Today →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>♻️ EcoRecycle</h3>
            <p style={styles.footerText}>Making the world cleaner, one pickup at a time.</p>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <a href="#home" style={styles.footerLink}>Home</a>
            <a href="#how-it-works" style={styles.footerLink}>How It Works</a>
            <a href="#about-section" style={styles.footerLink}>About</a>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Contact</h4>
            <p style={styles.footerText}>Email: support@ecorecycle.com</p>
            <p style={styles.footerText}>Phone: +91 1234567890</p>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>© 2025 EcoRecycle. Made with ♻️ for a cleaner environment.</p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    margin: 0,
    padding: 0,
    overflowX: "hidden",
  },

  // Navbar
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    zIndex: 1000,
    padding: "1rem 0",
  },
  navContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#10b981",
  },
  logoIcon: {
    fontSize: "2rem",
  },
  logoText: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  navLinks: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  navLink: {
    color: "#374151",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s",
    cursor: "pointer",
  },
  loginBtn: {
    background: "#10b981",
    color: "white",
    border: "none",
    padding: "0.6rem 1.5rem",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
  },

  // Hero Section
  hero: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f766e 0%, #10b981 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: "80px",
    position: "relative",
    overflow: "hidden",
  },
  heroOverlay: {
    width: "100%",
    background: "rgba(0, 0, 0, 0.3)",
    padding: "4rem 2rem",
  },
  heroContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
    color: "white",
  },
  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "800",
    marginBottom: "1.5rem",
    lineHeight: "1.2",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
  },
  heroSubtitle: {
    fontSize: "1.3rem",
    marginBottom: "2.5rem",
    maxWidth: "700px",
    margin: "0 auto 2.5rem",
    lineHeight: "1.6",
    opacity: "0.95",
  },
  heroButtons: {
    display: "flex",
    gap: "1.5rem",
    justifyContent: "center",
    marginBottom: "4rem",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "white",
    color: "#10b981",
    border: "none",
    padding: "1rem 2.5rem",
    fontSize: "1.1rem",
    fontWeight: "700",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  },
  btnSecondary: {
    background: "transparent",
    color: "white",
    border: "2px solid white",
    padding: "1rem 2.5rem",
    fontSize: "1.1rem",
    fontWeight: "700",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "2rem",
    maxWidth: "900px",
    margin: "0 auto",
  },
  statBox: {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(10px)",
    padding: "2rem",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  statIcon: {
    marginBottom: "1rem",
  },
  statNumber: {
    fontSize: "2.5rem",
    fontWeight: "800",
    marginBottom: "0.5rem",
  },
  statLabel: {
    fontSize: "1rem",
    opacity: "0.9",
  },

  // How It Works Section
  howSection: {
    padding: "6rem 2rem",
    background: "#f9fafb",
  },
  sectionTitle: {
    fontSize: "2.8rem",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "1rem",
    color: "#111827",
  },
  sectionSubtitle: {
    fontSize: "1.2rem",
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "4rem",
  },
  howGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  howCard: {
    background: "white",
    padding: "2.5rem",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    transition: "all 0.3s",
    cursor: "pointer",
  },
  howIconCircle: {
    width: "90px",
    height: "90px",
    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1.5rem",
  },
  howCardTitle: {
    fontSize: "1.4rem",
    fontWeight: "700",
    marginBottom: "1rem",
    color: "#111827",
  },
  howCardText: {
    fontSize: "1rem",
    color: "#6b7280",
    lineHeight: "1.6",
  },

  // About Section
  aboutSection: {
    padding: "6rem 2rem",
    background: "white",
  },
  aboutContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "center",
  },
  aboutImage: {
    position: "relative",
  },
  imageWrapper: {
    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
    borderRadius: "30px",
    padding: "3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  imageBadge: {
    position: "absolute",
    bottom: "20px",
    right: "20px",
    background: "white",
    padding: "1rem 1.5rem",
    borderRadius: "50px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  badgeIcon: {
    fontSize: "1.5rem",
  },
  badgeText: {
    fontWeight: "700",
    color: "#10b981",
  },
  aboutContent: {
    padding: "1rem",
  },
  aboutTitle: {
    fontSize: "2.5rem",
    fontWeight: "800",
    marginBottom: "1.5rem",
    color: "#111827",
    lineHeight: "1.3",
  },
  aboutText: {
    fontSize: "1.1rem",
    color: "#6b7280",
    lineHeight: "1.8",
    marginBottom: "2.5rem",
  },
  aboutPoints: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    marginBottom: "2.5rem",
  },
  point: {
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start",
  },
  pointIcon: {
    width: "48px",
    height: "48px",
    background: "#f0fdf4",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  pointTitle: {
    fontSize: "1.1rem",
    fontWeight: "700",
    marginBottom: "0.5rem",
    color: "#111827",
  },
  pointText: {
    fontSize: "0.95rem",
    color: "#6b7280",
    lineHeight: "1.6",
  },
  startBtn: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "white",
    border: "none",
    padding: "1rem 2.5rem",
    fontSize: "1.1rem",
    fontWeight: "700",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)",
  },

  // Footer
  footer: {
    background: "#111827",
    color: "white",
    padding: "3rem 2rem 1rem",
  },
  footerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "3rem",
    marginBottom: "2rem",
  },
  footerSection: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
  },
  footerTitle: {
    fontSize: "1.5rem",
    marginBottom: "0.5rem",
  },
  footerHeading: {
    fontSize: "1.1rem",
    fontWeight: "700",
    marginBottom: "0.5rem",
  },
  footerText: {
    color: "#9ca3af",
    fontSize: "0.95rem",
  },
  footerLink: {
    color: "#9ca3af",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "color 0.3s",
    cursor: "pointer",
  },
  footerBottom: {
    borderTop: "1px solid #374151",
    paddingTop: "1.5rem",
    textAlign: "center",
    color: "#9ca3af",
  },
};

export default Home;

import React from 'react';
import Header from '../components/Header';
import bg from '../assets/bg.jpg';

function About() {
  const styles = {
    page: {
      background: 'linear-gradient(to bottom, #f5faff, #ffffff)',
    //   background: 'linear-gradient(to bottom, #f4d6afff, #f3d4a0)',
      minHeight: '100vh',
    },
    container: {
      padding: '120px 20px 50px', // extra top padding for fixed header
      maxWidth: '1000px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      color: '#333',
    },
    title: {
      fontSize: '2.5rem',
      textAlign: 'center',
      marginBottom: '20px',
      color: '#4e8cff',
      fontWeight: 'bold',
    },
    subtitle: {
      fontSize: '1.2rem',
      textAlign: 'center',
      color: '#666',
      marginBottom: '40px',
      lineHeight: '1.6',
    },
    section: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '30px',
      alignItems: 'center',
      marginBottom: '50px',
    },
    image: {
      width: '100%',
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    },
    textBlock: {
      fontSize: '1rem',
      lineHeight: '1.8',
      color: '#444',
    },
    highlight: {
      color: '#4e8cff',
      fontWeight: 'bold',
    },
    missionBox: {
      background: '#f5faff',
      padding: '25px',
      borderRadius: '12px',
      textAlign: 'center',
      boxShadow: '0 3px 8px rgba(0,0,0,0.05)',
    },
    missionTitle: {
      fontSize: '1.5rem',
      marginBottom: '10px',
      fontWeight: 'bold',
    },
    missionText: {
      fontSize: '1rem',
      lineHeight: '1.6',
      color: '#555',
    }
  };

  return (
    <div style={styles.page}>
      <Header />
      <div style={styles.container}>
        <h1 style={styles.title}>About SheMarket</h1>
        <p style={styles.subtitle}>
          Empowering women entrepreneurs and bringing unique, handmade, and authentic products
          to your fingertips. We believe in <span style={styles.highlight}>community, creativity, and commerce</span>.
        </p>

        <div style={styles.section}>
          <img
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
            alt="Empowered women entrepreneurs"
            style={styles.image}
          />
          <p style={styles.textBlock}>
            At <span style={styles.highlight}>SheMarket</span>, our goal is to provide a platform for women-led
            businesses to showcase their talent, creativity, and dedication. We connect sellers
            with customers who value authenticity and quality.
            <br /><br />
            From handmade crafts to exclusive designs, every product tells a story of passion
            and perseverance. We’re here to make sure those stories are heard.
          </p>
        </div>

        <div style={styles.section}>
          <p style={styles.textBlock}>
            Our journey started with a small idea — to create a marketplace that not only sells
            products but also <span style={styles.highlight}>uplifts the women behind them</span>.
            Today, we’ve grown into a community that celebrates success together.
            <br /><br />
            By shopping here, you’re supporting dreams, encouraging local talent,
            and making a real difference.
          </p>
          <img
            src={bg}
            alt="Marketplace connection"
            style={styles.image}
          />
        </div>

        <div style={styles.missionBox}>
          <h2 style={styles.missionTitle}>Our Mission</h2>
          <p style={styles.missionText}>
            To create opportunities, inspire entrepreneurship, and foster a community where
            women can thrive economically and creatively — all while delivering products
            that customers love.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

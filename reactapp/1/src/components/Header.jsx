import React from 'react';

const Header = () => {
    return (
        <header style={styles.header}>
            <div className="container" style={styles.container}>
                <div style={styles.logoSection}>
                    <h1 style={styles.logo}>TravelPlanet</h1>
                </div>
                <nav style={styles.nav}>
                    <a href="#" style={styles.navLink}>Browse Hotels</a>
                </nav>
                <div style={styles.userSection}>
                    <button style={styles.logoutButton}>Logout</button>
                </div>
            </div>
        </header>
    );
};

const styles = {
    header: {
        backgroundColor: 'var(--primary-blue)',
        color: 'var(--surface-color)',
        padding: '15px 0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logoSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
    },
    logo: {
        fontSize: '24px',
        fontWeight: 'bold',
        marginRight: '30px'
    },
    nav: {
        flex: 1,
    },
    navLink: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: '16px',
        fontWeight: 500,
    },
    logoutButton: {
        backgroundColor: 'transparent',
        color: 'var(--surface-color)',
        fontSize: '16px',
        fontWeight: 500,
    }
};

export default Header;

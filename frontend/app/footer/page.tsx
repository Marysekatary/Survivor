import styles from './footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerLeft}>
        </div>
        <div className={styles.footerColumns}>
          <div className={styles.footerColumn}>
            <ul>
              <li>Contact</li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <ul>
              <li>About</li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <ul>
              <li>Support</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
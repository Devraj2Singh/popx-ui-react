import styles from "./MobileFrame.module.css";

const MobileFrame = ({ children }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.phone}>
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;
import MobileFrame from "../components/MobileFrame/MobileFrame";
import styles from "./Profile.module.css";

import avatar from "../assets/avatar.jpg";

const Profile = () => {
  return (
    <MobileFrame>
      <div className={styles.container}>

        <header className={styles.header}>
          <h2>Account Settings</h2>
        </header>

        <div className={styles.profileCard}>

          <div className={styles.userInfo}>

            <div className={styles.imageWrapper}>
              <img
                src={avatar}
                alt="Profile"
                className={styles.avatar}
              />

              <div className={styles.camera}>
                📷
              </div>
            </div>

            <div>
              <h3>Marry Doe</h3>
              <p>Marry@gmail.com</p>
            </div>

          </div>

          <p className={styles.description}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

        </div>

      </div>
    </MobileFrame>
  );
};

export default Profile;
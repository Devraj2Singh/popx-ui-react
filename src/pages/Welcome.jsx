import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame/MobileFrame";
import Button from "../components/Button/Button";
import styles from "./Welcome.module.css";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <Button
            variant="primary"
            onClick={() => navigate("/register")}
          >
            Create Account
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
};

export default Welcome;
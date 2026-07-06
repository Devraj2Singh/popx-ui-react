import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileFrame from "../components/MobileFrame/MobileFrame";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";

import styles from "./Login.module.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid =
    email.trim().length > 0 &&
    password.trim().length > 0;

  const handleLogin = (e) => {
    e.preventDefault();

    if (isFormValid) {
      navigate("/profile");
    }
  };

  return (
    <MobileFrame>
      <div className={styles.container}>
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <form className={styles.form} onSubmit={handleLogin}>
          <Input
            label="Email Address"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            label="Password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            variant={isFormValid ? "primary" : "disabled"}
            disabled={!isFormValid}
          >
            Login
          </Button>
        </form>
      </div>
    </MobileFrame>
  );
};

export default Login;
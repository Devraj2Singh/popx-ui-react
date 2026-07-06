import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileFrame from "../components/MobileFrame/MobileFrame";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";

import styles from "./Register.module.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <MobileFrame>
      <div className={styles.container}>
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <div className={styles.form}>
          <Input
            label="Full Name*"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
          />

          <Input
            label="Phone Number*"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />

          <Input
            label="Email Address*"
            placeholder="Marry Doe"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />

          <Input
            label="Password*"
            type="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />

          <Input
            label="Company Name"
            placeholder="Marry Doe"
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
          />

          <div className={styles.radioGroup}>
            <p>
              Are you an Agency?<span>*</span>
            </p>

            <div className={styles.radioButtons}>
              <label>
                <input
                  type="radio"
                  checked={form.agency === "yes"}
                  onChange={() => handleChange("agency", "yes")}
                />
                Yes
              </label>

              <label>
                <input
                  type="radio"
                  checked={form.agency === "no"}
                  onChange={() => handleChange("agency", "no")}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </Button>
      </div>
    </MobileFrame>
  );
};

export default Register;
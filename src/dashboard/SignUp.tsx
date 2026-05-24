import { useContext } from "react";
import { UserContext } from "./context/UserContext";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";

type FormData = {
  username: string;
  email: string;
  password: string;
};
const SignUp = () => {
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  const schema = yup.object({
    username: yup.string().required("Username is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    userContext?.setUser({
      name: data.username,
      email: data.email,
      password: data.password,
    });

    navigate("/login");
    reset();
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Username</label>
          <input type="text" {...register("username")} />
          <p style={{ color: "red" }}>{errors.username?.message}</p>
        </div>
        <div>
          <label>Email</label>
          <input type="email" {...register("email")} />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>
        <div>
          <label>Password</label>
          <input type="password" {...register("password")} />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>

        <button type="submit">Sign Up</button>
      </form>

      <nav style={{ marginTop: "20px" }}>
        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </nav>
    </div>
  );
};

export default SignUp;

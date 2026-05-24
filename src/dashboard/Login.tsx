import { useContext } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "./context/UserContext";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { setUser } from "./store/slice/userSlice";
import { useDispatch } from "react-redux";

type FormData = {
  email: string;
  password: string;
};

const Login = () => {
  const navigate = useNavigate();
  const userContext = useContext(UserContext);
  const dispatch = useDispatch();

  const schema = yup.object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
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
    if (
      userContext?.user &&
      userContext.user.email === data.email &&
      userContext.user.password === data.password
    ) {
      alert("Login successful!");
      navigate("/dashboard");
      reset();
      dispatch(setUser({ ...userContext.user, isAuthenticated: true }));
    } else {
      alert("Invalid email or password.");
    }
  };
  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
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
        <button type="submit">Login</button>
      </form>

      <nav style={{ marginTop: "20px" }}>
        <p>
          Don't have an account? <a href="/signup">Sign up here</a>
        </p>
      </nav>
    </div>
  );
};

export default Login;

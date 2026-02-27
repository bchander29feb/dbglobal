
import LoginForm from "../components/LoginForm";
import { loginUser } from "../services/authService";
import { setToken } from "../utils/storage";

const Login = () => {

  const handleLogin = async (data) => {
    const response = await loginUser(data);
    setToken(response.token);
    alert("Login Successful");
  };
  

  return <LoginForm onSubmit={handleLogin} />;


};

export default Login;

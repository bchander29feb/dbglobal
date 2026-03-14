import UserForm from "./components/UserForm";
import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';  // optional, custom CSS bhi use
import './App.css'


function App() {
 
  return (
    <div>
      <UserForm />
      <ToastContainer 
        position="top-center" 
        autoClose={3000} 
        closeOnClick 
        draggable 
      />
    </div>
  );
}

export default App;
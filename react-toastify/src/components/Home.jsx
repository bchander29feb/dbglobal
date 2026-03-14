  import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';


const Home = () => {
    const notify = () => {
    toast.success("Success! Your action completed.", {
      position: toast.POSITION.TOP_RIGHT,
      autoClose: 3000,
    });
  };
    return (
        <>
    <div>
      <h1>React Toastify Example</h1>
      <button onClick={notify}>Show Toast</button>

      {/* Toast container must be added once in your app */}
      <ToastContainer />
    </div>
        </>
    )

}

export default Home





  

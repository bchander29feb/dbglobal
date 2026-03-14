// NotificationComponent.js
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // optional, या custom CSS use कर सकते हो

const NotificationComponent = ({ notifications }) => {

  // Show all notifications passed as props
  React.useEffect(() => {
    notifications.forEach((n) => {
      switch(n.type){
        case 'success':
          toast.success(n.message);
          break;
        case 'error':
          toast.error(n.message);
          break;
        case 'info':
          toast.info(n.message);
          break;
        case 'warn':
          toast.warn(n.message);
          break;
        default:
          toast(n.message);
      }
    });
  }, [notifications]);

  return <ToastContainer autoClose={3000} />;
};

export default NotificationComponent;
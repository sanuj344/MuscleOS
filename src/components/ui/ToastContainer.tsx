import { useToast } from "../../hooks/useToast";

const ToastContainer = () => {
  const { toasts } = useToast();

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          <strong>{toast.title}</strong>
          {toast.description && <p>{toast.description}</p>}
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;

export type ToastType = "success" | "warning" | "error";

interface ToastProps {
  type: ToastType;
  message: string;
}

const Toast = ({ type, message }: ToastProps) => {
  const config = {
    success: {
      title: "Success!",
      icon: "check_circle",
      className: "toast-success",
      role: "status" as const,
    },
    warning: {
      title: "Warning!",
      icon: "warning_amber",
      className: "toast-warning",
      role: "status" as const,
    },
    error: {
      title: "Error!",
      icon: "error_outline",
      className: "toast-error",
      role: "alert" as const,
    },
  };

  const { title, icon, className, role } = config[type];

  return (
    <div className="toast-container" role={role} aria-live="polite">
      <div className={className}>
        <span
          className="toast-icon material-symbols-outlined"
          aria-hidden="true"
        >
          {icon}
        </span>

        <div className="toast-content">
          <h3 className="toast-title">{title}</h3>
          <p className="toast-text">{message}</p>
        </div>

        <button
          className="toast-close material-symbols-outlined"
          type="button"
          aria-label="Close notification"
        >
          close
        </button>
      </div>
    </div>
  );
};

export default Toast;

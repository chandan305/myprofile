import { useToast } from '../context/ToastContext';

const Toast = () => {
  const { toasts } = useToast();

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`max-w-sm rounded-xl border px-4 py-3 shadow-lg transition-all duration-300 ${
            toast.type === 'success'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-rose-300 bg-rose-50 text-rose-900'
          }`}
        >
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      ))}
    </div>
  );
};

export default Toast;

import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-5 py-3 rounded-sm font-body text-body-sm shadow-lg"
    >
      {toastMessage}
    </div>
  );
}

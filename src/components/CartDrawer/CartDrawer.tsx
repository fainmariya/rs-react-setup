export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}
export function CartDrawer(props: CartDrawerProps) {
  if (!props.isOpen) {
    return null;
  }

  return (
    <aside>
      <h2>Your Cart</h2>
      <button type="button" onClick={props.onClose}>
        Close
      </button>
    </aside>
  );
}

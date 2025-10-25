import { OrderHeader } from "./OrderHeader";
import { OrderDtailsGrid } from "./OrderDtailsGrid";

export function OrdersGrid({ orders }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrderHeader order={order} />

            <OrderDtailsGrid order={order} />
          </div>
        );
      })}
    </div>
  );
}

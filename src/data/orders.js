const KEY = "orders";

export const getOrders = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export const saveOrder = (order) =>
  localStorage.setItem(
    KEY,
    JSON.stringify([{ ...order, id: Date.now(), date: new Date().toISOString().slice(0, 10) }, ...getOrders()])
  );

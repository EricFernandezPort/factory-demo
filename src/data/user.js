// The one permanent user. No login: this profile is always signed in.
export const user = {
  id: 'u_1',
  name: 'Alex Rivera',
  email: 'alex@example.com',
  address: '42 Market St, Springfield',
}

// Cart the user starts with: [productId, quantity]
export const initialCart = [
  { productId: 6, qty: 1 }, // Ceramic Mug
  { productId: 5, qty: 2 }, // Notebook 3-Pack
]

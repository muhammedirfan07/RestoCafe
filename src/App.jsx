import Home from "./page/Home"
import { CartProvider } from "./context/CartContext"

function App() {

  return (
    <>
      <CartProvider><Home /></CartProvider>
    </>
  )
}

export default App

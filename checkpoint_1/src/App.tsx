import { Button } from "@/components/ui/button"
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Products } from "./pages/Products"
import { AuthProvider } from "./auth/AuthProvider"
import { useAuth } from "./auth/useAuth"
import Login from "./pages/Login"
import PrivateRoute from "./lib/PrivateRoute"
import ThemeToggle from "./components/Theme/ThemeToggle"


function Header() {
  const {token, logout} = useAuth();
  return (
    <div className="flex flex-row m-10 space-x-10 items-center justify-center">
      <Button asChild variant ="outline">
        <Link to="/">Home</Link>
      </Button>
      <Button asChild variant ="outline">
        <Link to="/about">About</Link>
      </Button>
      {token &&(
      <Button asChild variant ="outline">
        <Link to="/products">Products</Link>
      </Button>
      )}
      {token? (
        <Button onClick={logout} variant="destructive">Logout</Button>
      ) : (
        <Button asChild variant="outline">
          <Link to ="./login">Login</Link>
        </Button>
      )}
      <ThemeToggle/>
    </div>
  )
}

export default Header

export function PageRouter(){
  return(
    <AuthProvider>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/about' element={<About/>} />
      <Route path="/products" element = {
        <PrivateRoute>
          <Products/>
        </PrivateRoute>
        }></Route>
    </Routes>
    </BrowserRouter>
    </AuthProvider>
)}
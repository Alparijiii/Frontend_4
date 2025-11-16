import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Movies } from "./pages/Movies";
import MoviesDetail from "./pages/MovieDetail";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./auth/useAuth";
import Login from "./pages/Login";
import PrivateRoute from "./lib/PrivateRoute";
import ThemeToggle from "./components/Theme/ThemeToggle";

function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="flex flex-row m-10 space-x-10 items-center justify-center">
      <Button asChild variant="outline">
        <Link to="/">Home</Link>
      </Button>

      <Button asChild variant="outline">
        <Link to="/about">About</Link>
      </Button>
      <Button asChild variant="outline">
          <Link to="/movies">Movies</Link>
      </Button>

      {token ? (
        <Button onClick={logout} variant="destructive">
          Logout
        </Button>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login">Login</Link>
        </Button>
      )}

      <ThemeToggle />
    </div>
  );
}

export function PageRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/movies" element={<Movies />} />
          <Route
            path="/movies/:id"
            element={
              <PrivateRoute>
                <MoviesDetail />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

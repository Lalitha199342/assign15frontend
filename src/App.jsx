import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Cart from "./Cart";
import Header from "./Navbar";
import ProtectedRoute from "./Protectedroute.jsx";

function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<h2>Page Not Found</h2>} />
            </Routes>
        </>
    );
}

export default App;
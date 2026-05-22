// App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import BrandFoundation from "./pages/BrandFoundation";
import DesignTokens from "./pages/DesignTokens";
import Typography from "./pages/Typography";
import Iconography from "./pages/Iconography";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/brand-foundation" element={<BrandFoundation />} />
          <Route path="/design-tokens" element={<DesignTokens />} />
          <Route path="/typography" element={<Typography />} />
          <Route path="/iconography" element={<Iconography />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

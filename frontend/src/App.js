import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, ThemeProvider, EnquiryProvider } from "@/context/contexts";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { EnquiryModal } from "@/components/EnquiryModal";
import Home from "@/pages/Home";
import DigitalMarketing from "@/pages/DigitalMarketing";
import WebsiteDevelopment from "@/pages/WebsiteDevelopment";
import ITProducts from "@/pages/ITProducts";
import ITTraining from "@/pages/ITTraining";
import Products from "@/pages/Products";
import Work from "@/pages/Work";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import Policy from "@/pages/Policy";
import Landing from "@/pages/Landing";
import { POLICIES } from "@/data/policies";
import { LANDING_PAGES } from "@/data/landingPages";
// Admin screens are split into their own bundles so public pages load faster.
const Login = lazy(() => import("@/pages/Login"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AdminContent = lazy(() => import("@/pages/AdminContent"));

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <EnquiryProvider>
          <BrowserRouter>
            <Seo />
            <Suspense fallback={null}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/digital-marketing" element={<DigitalMarketing />} />
                <Route path="/website-development" element={<WebsiteDevelopment />} />
                <Route path="/it-products" element={<ITProducts />} />
                <Route path="/it-training" element={<ITTraining />} />
                <Route path="/products" element={<Products />} />
                <Route path="/work" element={<Work />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                {LANDING_PAGES.map((p) => <Route key={p.path} path={p.path} element={<Landing path={p.path} />} />)}
                {POLICIES.map((p) => <Route key={p.path} path={p.path} element={<Policy path={p.path} />} />)}
                <Route path="*" element={<NotFound />} />
              </Route>
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/content" element={<AdminContent />} />
            </Routes>
            </Suspense>
            <EnquiryModal />
            <Toaster position="top-right" richColors />
          </BrowserRouter>
        </EnquiryProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;

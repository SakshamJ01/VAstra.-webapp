import { Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ProductListingPage } from './pages/ProductListingPage';
import { SiteLayout } from './layouts/SiteLayout';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="men" element={<ProductListingPage initialCategory="men" title="Men" />} />
        <Route path="women" element={<ProductListingPage initialCategory="women" title="Women" />} />
        <Route path="kids" element={<ProductListingPage initialCategory="kids" title="Kids" />} />
        <Route path="home" element={<ProductListingPage initialCategory="home" title="Home" />} />
        <Route path="collections" element={<ProductListingPage title="Collections" />} />
        <Route path="collections/:slug" element={<ProductListingPage title="Collections" />} />
        <Route path="product/:slug" element={<ProductDetailsPage />} />
      </Route>
    </Routes>
  );
}

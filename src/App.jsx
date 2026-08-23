import { Route, Routes } from 'react-router-dom';
import Layout from './views/Layout';
import HomePage from './views/HomePage';
import ShopPage from './views/ShopPage';
import ProductPage from './views/ProductPage';import CartPage from './views/CartPage';import CheckoutPage from './views/CheckoutPage';import ComparisonPage from './views/ComparisonPage';import ContactPage from './views/ContactPage';import BlogPage from './views/BlogPage';import WishlistPage from './views/WishlistPage';

export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="shop" element={<ShopPage/>}/><Route path="product/:id" element={<ProductPage/>}/><Route path="cart" element={<CartPage/>}/><Route path="checkout" element={<CheckoutPage/>}/><Route path="comparison" element={<ComparisonPage/>}/><Route path="contact" element={<ContactPage/>}/><Route path="blog" element={<BlogPage/>}/><Route path="wishlist" element={<WishlistPage/>}/><Route path="*" element={<HomePage/>}/></Route></Routes>}

import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productsSlice';
import Navbar from './Navbar';
import Footer from './Footer';
import ToastContainer from '../common/ToastContainer';
import QuickViewModal from '../common/QuickViewModal';
import SizeGuideModal from '../common/SizeGuideModal';

export const Layout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Initial fetch of products
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
      <QuickViewModal />
      <SizeGuideModal />
    </div>
  );
};

export default Layout;

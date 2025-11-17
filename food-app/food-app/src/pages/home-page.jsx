import React from "react";
import { Header } from "../components";
import HeroSection from "../components/hero-section";

import { cards } from "../lib/helper";
import Carousel from "../components/carousel";
import Layout from "../containers/layout";
import ProductGrid from "../containers/product-grid";
import Cart from "../components/cart";
import CartList from "../containers/cart-list";
import useCartModal from "../hooks/use-cart-modal";

export const Homepage = () => {
  const { isOpen } = useCartModal();

  return (
    <React.Fragment>
      <Header />
      <HeroSection />
      <Carousel items={cards} />
      <Layout>
        <ProductGrid />
      </Layout>
      <Cart />
      {isOpen && <CartList />}
    </React.Fragment>
  );
};

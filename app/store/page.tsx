"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Store() {
  const [filter, setFilter] = useState("all");
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    // Wait until window.PRODUCTS is loaded by Next.js Script
    const loadProducts = () => {
      const globalProducts = (window as any).PRODUCTS;
      if (globalProducts) {
        setProducts(globalProducts);
      } else {
        setTimeout(loadProducts, 100);
      }
    };
    loadProducts();
  }, []);

  const displayProducts = filter === "all" ? products : products.filter(p => p.category === filter);

  return (
    <>
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            Browse Store
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Products</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Categories</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button className={`filter-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter("all")}>All Products</button>
            <button className={`filter-tab ${filter === 'Hematology Reagents' ? 'active' : ''}`} onClick={() => setFilter("Hematology Reagents")}>Hematology Reagents</button>
            <button className={`filter-tab ${filter === 'Biochemistry Reagents' ? 'active' : ''}`} onClick={() => setFilter("Biochemistry Reagents")}>Biochemistry Reagents</button>
            <button className={`filter-tab ${filter === 'IVD Reagents' ? 'active' : ''}`} onClick={() => setFilter("IVD Reagents")}>IVD Reagents</button>
          </div>

          {/* Product Grid */}
          <div className="product-grid" id="product-grid">
            {displayProducts.map((p, idx) => (
              <div key={idx} className="product-card" data-category={p.category}>
                <img src={p.image} alt={p.name} className="product-card-img" />
                <div className="product-card-body">
                  <div className="product-card-category">{p.category}</div>
                  <h3>{p.name}</h3>
                  <p className="desc">{p.description}</p>
                  <div className="product-card-footer">
                    <span className="product-card-price">&#8377;{p.price.toLocaleString('en-IN')}</span>
                    <button className="btn btn-primary btn-sm" onClick={() => (window as any).addToCart && (window as any).addToCart(p.id)}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogs */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container text-center">
          <h2 style={{ marginBottom: '16px' }}>Download Our Catalogs</h2>
          <p style={{ marginBottom: '30px', color: 'var(--color-gray)' }}>Get detailed product specifications and pricing information.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/assets/docs/biochemistry-reagents-catalog.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Biochemistry Reagents Catalog</a>
            <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">Hematology Reagents Catalog</a>
          </div>
        </div>
      </section>
    </>
  );
}

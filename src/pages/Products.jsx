import React from 'react'

export default function Products() {
    const products = [
        {
            icon: "⚡",
            title: "Managing System",
            text: "Manage customers and business relationships efficiently.",
        },
        {
            icon: "📊",
            title: "Analytics Dashboard",
            text: "A Powerful platform for meaningful insights.",
        },
        {
            icon: "🛒",
            title: "E-Commerce Platform",
            text: "A Powerful platform for managing online business.",
        },
    ];
  return (
    <section className='content-page'>
        <p className='tagline'>OUR PRODUCTS</p>
        <h1>Digital Products</h1>
        <p className='description'>
            Powerful solutions designed to simplify your everyday
            business operations
        </p>
        <div className='product-grid'>
            {products.map((product) => (
                <div className='product-card' key={product.title}>
                    <div className='product-icon'>{product.icon}</div>
                    <h2>{product.title}</h2>
                    <p>{product.text}</p>
                    <button className='learn-btn'>Learn More...</button>
                </div>
            ))}
        </div>
    </section>
  );
}

import React from 'react'
 import { NavLink, Outlet } from "react-router-dom";

export default function Services() {
  return (

    <section className="services-page">
      <div className="services-header">
        <p className="tagline">WHAT WE DO</p>
        <h1>Our Services</h1>
        <p>
          Choose a service below to explore how we can help
          transform your business.
        </p>
      </div>

      <div className="nested-layout">
        <div className="nested-menu">

          <h3>Services</h3>

          <NavLink
            to="/services/web-development"
            className={({ isActive }) =>
              isActive ? "nested-link nested-active" : "nested-link"}>
            <span>01</span>
            Web Development
          </NavLink>

          <NavLink
            to="/services/app-development"
            className={({ isActive }) =>
              isActive ? "nested-link nested-active" : "nested-link"}>
            <span>02</span>
            App Development
          </NavLink>

          <NavLink
            to="/services/ui-ux-design"
            className={({ isActive }) =>
              isActive ? "nested-link nested-active" : "nested-link"}>
            <span>03</span>
            UI/UX Design
          </NavLink>

        </div>

        <div className="nested-content">
          <Outlet />
        </div>

      </div>

    </section>
  );
}


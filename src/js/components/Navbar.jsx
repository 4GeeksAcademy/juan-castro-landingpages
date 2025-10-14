import React from "react";

function Navbar() {

  return (
    <nav className="navbar navbar-expand-lg bg-dark border-bottom border-body text-white"  >
      <div className="container-fluid">
        <a className="navbar-brand">Start bootstrap</a>
        <ul className="nav justify-content-end">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Service</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
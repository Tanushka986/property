import React from 'react';
import './Homebanner.css';

function Homebanner({tanushka}) {
  return (
    <section className="homebanner">
      <h1>Home_banner_page</h1>
      <h2>{tanushka.name}</h2>
  </section>
  );
}

export default Homebanner;
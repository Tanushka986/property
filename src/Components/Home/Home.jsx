import React from 'react';
import Homebanner from './Homebanner/Homebanner';
import Homeabout from './Homeabout/Homeabout';

function Home({props}) {
  return (
    <>
      <Homebanner tanushka={props}/>
      <Homeabout />
    </>
  );
}

export default Home;
'use client';

import React, { useRef } from 'react';
// import { useSelector } from 'react-redux';
// import { useRouter } from 'next/navigation';
// import MyModal from 'pages/Components/MyModal';
import HomeCarousel from './Components/HomeCarousel';

interface RootState {
  locale: string;
  userData: any;
}

const Home = () => {
  // const userData = useSelector((state: RootState) => state.userData);

  return (
    <div className="container w-full min-h-screen flex flex-col items-center bg-white">
      <HomeCarousel />
      {/* <MyModal ref={myModal} /> */}
    </div>
  );
};

export default Home;

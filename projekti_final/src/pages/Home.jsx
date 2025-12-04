import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import './Home.css';

// import required modules
import { EffectCoverflow, Pagination } from 'swiper/modules';


export default function Home() {
  
   const produktet = [
    { id: 1, emri: "iPhone 17 Pro Max", cmimi: "1499€", foto: "https://cdn.cimri.io/image/1000x1000/apple-iphone-17-pro-max-256gb_993990715.jpg" },
    { id: 2, emri: "Samsung S26 Ultra", cmimi: "1299€", foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ82whOTBuzd-_LYCvmHrQMztxc1gXUZ42vA&s" },
    { id: 3, emri: "PlayStation 5", cmimi: "549€", foto: "https://m.media-amazon.com/images/I/61OFeihbEZL.jpg" },
    { id: 4, emri: "Dell XPS 15", cmimi: "999.99€", foto: "https://adminapi.vertech.com.bd/storage/media/large/XPS-15-9530-c-1421.jpg" },
    { id: 5, emri: "Apple Watch Series 9", cmimi: "399€", foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv-aF_ddTM6jYAYO94k-hdmVNayUTfrJ3WzQ&s" },
    { id: 6, emri: "AirPods Pro 2", cmimi: "169€", foto: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=600&hei=600&fmt=jpeg&qlt=95&.v=1660803972361" },
  ];
  
  
  return (
    <>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7afd11ae-3eb7-46d2-ad3e-6690837b2fdd.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQesd9N35yrnVu76ZdQODdV08Iq15oQjxpGmA&s" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://images.philips.com/is/image/philipsconsumer/3b0fe009e2ce4883b552b0220060489c?wid=700&hei=700&$pnglarge$" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://www.istorm.gr/cdn/shop/files/IMG-18066223_m_jpeg_1_cd9e7e9e-66e0-4c38-9bc9-bd91302c6a3b.jpg?v=1757468623&width=1445" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://cdn.movertix.com/media/catalog/product/cache/image/1200x/s/a/samsung-galaxy-a16-5g-dual-sim-light-green-128gb-and-4gb-ram-sm-a166b_1.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://sony.scene7.com/is/image/sonyglobalsolutions/GG25_MSE-G500_Primary_image?$S7Product$&fmt=png-alpha" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://tecknet.co.uk/cdn/shop/files/TECKNET_RGB_Gaming_Keyboard-1.jpg?v=1736929069" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/plp-x/tablets-v5/product-shelf-and-pop-up/view-all/all-matepad-11-5-s.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://fr.thermaltake.com/media/catalog/product/cache/023a745bb14092c479b288481f91a1bd/x/c/xcomfort_blackred01.jpg" />
        </SwiperSlide>
      </Swiper>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
       

        {/* ... të gjitha slides e tua aktuale ... */}
      </Swiper>

      {/* GALERIA E PRODUKTEVE */}
      <h2 className="section-title">Produktet më të rëndësishme</h2>
      <div className="product-gallery">
        {produktet.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.foto} alt={p.emri} />
            <h3>{p.emri}</h3>
            <p className="price">{p.cmimi}</p>
            <button className="btn">Shto në Shportë</button>
          </div>
        ))}
      </div>
    </>
  );
}



 
     
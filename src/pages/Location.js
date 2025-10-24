import React, { useRef, useEffect } from "react";
import naverMapIcon from "../images/naver.webp";
import kakaoMapIcon from "../images/kakao.png";

function Location() {
  const mapRef = useRef(null);
  const lat = 37.504038; // latitude
  const lng = 127.042777; // longitude

  useEffect(() => {
    const { naver } = window;
    if (mapRef.current && naver) {
      const location = new naver.maps.LatLng(lat, lng);
      const map = new naver.maps.Map(mapRef.current, {
        center: location,
        zoom: 15, // map zoom level
      });
      new naver.maps.Marker({
        position: location,
        map,
      });
    }
  }, []);

  const gotoNavermap = () => {
    window.location.href = "";
  };

  const gotoKakaomap = () => {
    window.location.href = "";
  };

  return (
    <div className="bc-pastel container">
      <div className="title">Location & Directions</div>
      <div className="location__details">
        <div>Sangnok Art Hall Grand Ballroom</div>
        <div>5F Sangnok Hall, 508 Eonju-ro, Gangnam-gu, Seoul</div>
      </div>
      <div ref={mapRef} className="location__map"></div>
      <div className="location__map-icon-box">
        <div className="location__map-item" onClick={gotoNavermap}>
          <img
            src={naverMapIcon}
            className="location__map-icon"
            alt="naverMap"
          />
          <span>Naver Map</span>
        </div>
        <div className="location__map-item" onClick={gotoKakaomap}>
          <img
            src={kakaoMapIcon}
            className="location__map-icon"
            alt="kakaoMap"
          />
          <span>Kakao Map</span>
        </div>
      </div>
      <div className="location__info">
        <div>580m from Seolleung Station Exit 5</div>
      </div>
    </div>
  );
}

export default Location;

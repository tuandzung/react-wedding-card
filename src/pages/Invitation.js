import React, { useState } from "react";
import flower from "../images/flower.png";
import ContactModal from "../components/ContactModal";

function Invitation() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  function FamilyInfo({ dad, mom, child, relation }) {
    return (
      <div className="invitation__family">
        <div className="invitaion__parent">
          <div>
            {dad}·{mom}
          </div>
        </div>
        <div>{relation}</div>
        <div className="invitation__child">{child}</div>
      </div>
    );
  }
  return (
    <div className="bc-pink container">
      <img src={flower} className="flower" alt="flower" />
      <div className="invitation__title">You're Invited</div>
      <div className="invitation__content">
        <div>Khoảnh khắc thấy em trên lễ đường</div>
        <div>Cùng ánh mắt, bóng dáng thân thương</div>
        <div>Nhiều năm ấy chớp mắt trôi qua để ta giờ đây về chung một nhà</div>
        <div>Và anh hứa yêu em suốt đời</div>
        <div>Lời thiêng liêng anh hứa với trời</div>
        <div>
          Dù đau ốm, nghèo khó, sóng gió, tổn thương thì anh vẫn luôn ở đây
        </div>
        <div>Mình già đi cùng nhau, có nhau</div>
      </div>
      <FamilyInfo
        dad="Kim Dad"
        mom="Park Mom"
        child="Kim Groom"
        relation="Second Son"
      />
      <FamilyInfo
        dad="Lee Dad"
        mom="Woo Mom"
        child="Lee Bride"
        relation="First Daughter"
      />
      <button className="invitation__btn-contact" onClick={openModal}>
        Contact Us
      </button>
      {isModalOpen && <ContactModal closeModal={closeModal} />}
    </div>
  );
}

export default Invitation;

import React, { useState } from "react";
import flower from "../images/flower.png";
// import { MdOutlinePhoneIphone } from "react-icons/md";
import { FaMoneyCheck } from "react-icons/fa6";
import Modal from "../components/Modal";
import "../css/Modal.css";

function ContactButton({ person, account, kakaopay }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="contact__box">
        <span>{person}</span>
        <div className="contact__icons">
          <button onClick={openModal} className="contact__btn">
            <FaMoneyCheck size="1.5em" />
          </button>
        </div>
      </div>
      {isModalOpen && (
        <Modal
          closeModal={closeModal}
          who={person}
          account={account}
          kakaopay={kakaopay}
        />
      )}
    </>
  );
}

function Account() {
  const groom_contact = [
    {
      person: "Groom Kim Shin-rang",
      account: "Woori Bank 1002-123-456789",
      kakaopay: "",
    },
    {
      person: "Father Kim Dad",
      account: "Woori Bank 0123456789",
      kakaopay: "",
    },
    { person: "Mother Park Mom", account: "NH Bank 0123456789", kakaopay: "" },
  ];

  const bride_contact = [
    {
      person: "Bride Lee Shin-bu",
      account: "Toss Bank 1000-0123-4567",
      kakaopay: "",
    },
    { person: "Father Lee Dad", account: "IBK Bank 0123456789", kakaopay: "" },
    { person: "Mother Woo Mom", account: "KB Bank 0123456789", kakaopay: "" },
  ];

  return (
    <div className="bc-pastel container">
      <img src={flower} className="flower" alt="flower" />
      <div className="contact__title">Gift Information</div>
      <div className="contact__boxes">
        {groom_contact.map((contact, index) => (
          <ContactButton
            key={index}
            person={contact.person}
            account={contact.account}
            kakaopay={contact.kakaopay}
          />
        ))}
      </div>
      <div className="contact__boxes">
        {bride_contact.map((contact, index) => (
          <ContactButton
            key={index}
            person={contact.person}
            account={contact.account}
            kakaopay={contact.kakaopay}
          />
        ))}
      </div>
      <div className="contact__guide-text">
        Click the icon to view account information.
      </div>
    </div>
  );
}

export default Account;

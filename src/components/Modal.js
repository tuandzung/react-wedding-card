import React from 'react'

function Modal({ closeModal, who, account, kakaopay }) {

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        alert("Account number has been copied.");
      })
      .catch((err) => {
        console.error('An error occurred while copying to clipboard: ', err);
      });
  };

  return (
      <div className="modal">
        <div className="modal__content">
          <div className='modal__account'>Account Information</div>
          <div className='atext'>Click the copy button to copy the account number.</div>
          <div className='modal__details'>
              <div className='modal_line'>{who}</div>
              <div>{account}</div>
          </div>
          <a href={kakaopay} className='modal__pay-link' role="button">
           Send via KakaoPay</a>
          <div className='modal__buttons'>
              <button className='modal__btn-copy' onClick={() => copyToClipboard(account)}>Copy</button>
              <button className='modal_btn_close' onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>
    );
}

export default Modal

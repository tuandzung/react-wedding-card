import React, {useState} from 'react'
import db from '../firebase-config'; // Adjust the path as necessary
import { collection, addDoc } from 'firebase/firestore';

function SurveyModal({ closeModal }) {
  const [side, setSide] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [attendance, setAttendance] = useState('Attending');
  const [guests, setGuests] = useState(1);
  const [meal, setMeal] = useState('Attending');
  const [agree, setAgree] = useState(false);

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (agree === false) {
      alert("Please agree to the personal information usage.");
      return;
    }
     if (side === '' || name === '' || attendance === '') {
      alert("Please fill in all fields.");
      return;
    }

    // Replace '-' characters with spaces
    const formattedContact = contact.replace(/-/g, '');

     // Form submission logic to be added
     addDoc(collection(db, "surveyItem"), {
      side: side,
      name: name,
      contact: formattedContact,
      attendance: attendance,
      guests: guests,
      meal: meal,
      date: new Date(),
    });

    alert('Your attendance response has been submitted.');
    closeModal();
   
  };

  return (
     <div className="survey">
      <div className="survey__content">
      <button onClick={closeModal} className="survey__btn-close">&times;</button>
      <div className='survey__title'>Submit Attendance Response</div>
        <form onSubmit={handleSubmit}>
          <div className='survey__input'>
            <label>Side</label>
            <button type='button' onClick={()=>setSide('Groom\'s Side')} className={`survey__btn-side ${side === 'Groom\'s Side' ? 'groom' : ''}`}>Groom's Side</button>
            <button type='button' onClick={()=>setSide('Bride\'s Side')} className={`survey__btn-side ${side ===  'Bride\'s Side'? `bride` : ''}`}>Bride's Side</button>
          </div>
          <div className='survey__input'>
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className='survey__input'>
            <label>Contact Number</label>
            <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} />
          </div>
          <div className='survey__input'>
            <label>Attendance Status</label>
                <select value={attendance} onChange={(e) => setAttendance(e.target.value)}>
                    <option value="Attending">Attending</option>
                    <option value="Not Attending">Not Attending</option>
                    <option value="Undecided">Undecided</option>
                </select>
          </div>
          <div className='survey__input'>
            <label>Number of Guests</label>
            <input type="number" min="1" value={guests} placeholder='Total number of guests including yourself' onChange={(e) => setGuests(e.target.value)} />
          </div>
          <div className='survey__input'>
            <label>Meal Participation</label>
            <select value={meal} onChange={(e) => setMeal(e.target.checked)}>
                    <option value="Attending">Will have meal</option>
                    <option value="Not Attending">Will not have meal</option>
                    <option value="Undecided">Undecided</option>
            </select>
          </div>
          <div className='survey__agree'>
            <div className='survey__agree_title'>
              <input type='checkbox' value={agree} onChange={(e) => setAgree(!agree)}>
              </input>Personal Information Collection and Usage Agreement (Required)
            </div>
            <div className='survey__agree_content'>
              <div>Items: Name, Contact Number</div>
              <div>Retention Period: Until wedding invitation service ends</div>
            </div>
          </div>
          <button type="submit" className='survey__btn-submit' onClick={handleSubmit}>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default SurveyModal

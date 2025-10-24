import React from 'react'

function Submit({openModal}) {
  return (
    <div className='submit'>
      <div className='submit__title'>RSVP Response</div>
        <div className='submit__text'>
            <div>To all who are attending with congratulations</div>
            <div>To properly prepare for all our guests</div>
            <div>Please let us know your attendance intention.</div>
        </div>
        <button onClick={openModal} className='submit__btn'>Submit Response</button>
    </div>
  )
}

export default Submit

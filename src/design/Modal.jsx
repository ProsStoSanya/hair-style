import React, { useState } from 'react';
import '../index.css'; // CSS для класу "active"

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <button onClick={openModal} className='mt-2 ml-3 md:text-2xl sm:text-xl'>
        Poniedziałek - Piątek: 08:00 - 17:00 <br />
        Sobota: 08:00 - 14:00 <br />
        Niedziela: zamknięte <br />
        <span className='font-bold hover:underline'>Naciśnij</span>
        </button>

      {isOpen && (
        <div
          className={`modal-overlay ${isOpen ? 'active' : ''}`}
          onClick={(e) => {
            if (e.target.classList.contains('modal-overlay')) {
              closeModal();
            }
          }}
        >
          <div className="modal-content">
            <ul className='w-[100%] font-bold text-xl'>
              <li className='bg-gray-300 border-[1px] border-black p-3 flex justify-between'> <span>Poniedziałek</span> <span> 08:00-17:00</span></li>           
              <li className='bg-gray-300 border-[1px] border-black p-3 flex justify-between'><span>Wtorek</span> <span> 08:00-17:00</span></li>              
              <li className='bg-gray-300 border-[1px] border-black p-3 flex justify-between'><span>Środa</span> <span>08:00-17:00</span></li>              
              <li className='bg-gray-300 border-[1px] border-black p-3 flex justify-between'><span>Czwartek</span> <span>08:00-17:00</span></li>             
              <li className='bg-gray-300 border-[1px] border-black p-3 flex justify-between'><span>Sobota</span><span> 08:00-14:00</span></li>              
              <li className='bg-gray-400 border-[1px] border-black p-3 flex justify-between font-normal'><span>Niedziela</span><span>Zamknięte</span></li>
            </ul>
            <div className='flex flex-1 justify-center'>
              <button onClick={closeModal} className='text-xl font-bold p-3 hover:underline hover:text-white transition-all w-full hover:bg-gray-400'>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

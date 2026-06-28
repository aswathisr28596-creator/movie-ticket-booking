import { Button } from 'react-bootstrap';
import './SeatSelector.css'
import ButtonBtn from './ButtonBtn';

const SeatSelector = ({ onCancel, onConfirm, onSelect, selectedSeats }) => {
    return (
        <>

            <div className='popup'>
                <div className='popup-box'>
                    <h2>Select Number of Seats</h2>

                    <div className='seat-grid '>

                        {[...Array(10)].map((_, i) => {  //(_, i)  ===> ignore value, use index
                            const seatNumber = i + 1;
                            return (
                                <Button
                                    key={i}
                                    onClick={() => onSelect(seatNumber)}
                                    className='.seat-btn'
                                    variant={selectedSeats === seatNumber ? "danger" : "secondary"}
                                >
                                    {seatNumber}
                                </Button>
                            );
                        })}
                    </div>

                    <p className="mt-3">
                        Selected Seats: {selectedSeats || "None"}
                    </p>

                    <div className='d-flex gap-5 justify-content-center'>
                       
                            <ButtonBtn
                                text="Confirm"
                                onClick={onConfirm}
                                disabled={!selectedSeats}
                            />

                            <ButtonBtn
                                text="Cancel"
                                onClick={onCancel}
                            />
                    </div>
                </div>
            </div>


        </>
    );
};
export default SeatSelector;




// const SeatSelector = ({ onClose, onSelect }) => {
//   return (
//     <div className="popup-overlay">
//       <div className="popup-box">

//         <h2>Select Number of Seats</h2>

//         <div className="seat-grid">
//           {[...Array(10)].map((_, i) => (
//             <button
//               key={i}
//               onClick={() => onSelect(i + 1)}
//               className="x"
//             >
//               {i + 1}
//             </button>
//           ))}
//         </div>

//         <button className="cancel-btn" onClick={onClose}>
//           Cancel
//         </button>

//       </div>
//     </div>
//   );
// };

// export default SeatSelector;
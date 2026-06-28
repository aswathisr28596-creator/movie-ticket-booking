import { Button, Modal } from "react-bootstrap";
import ButtonBtn from "./ButtonBtn";
import { useNavigate, useParams } from "react-router-dom";


const TermsConditionModal = ({ show, setShow, bookingData }) => {

    const navigate = useNavigate()
    const { id } = useParams

    const handleCancel = () => {
        navigate("/");
    }

    const handleAccept = () => {
        navigate(`/payment/${bookingData.movieId}`, {
            state: { bookingData }
        })
    }

    if (!show) return null;
    return (
        <>

            <Modal
                show={show}
                onHide={() => setShow(false)}>

                <Modal.Header closeButton>
                    <Modal.Title>
                        Terms and Conditions
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <section style={{ color: "grey", fontSize: "12px" }}>
                        <p>Cinema reserves the right to cancel or modify showtimes without prior notice due to low occupancy, technical issues, or other operational reasons.</p>

                        <p>1. Ticket is mandatory for 3 years+ aged children.</p>
                        <p>2. Person below 18 years cannot be admitted for A certified movies.</p>
                        <p>4. Items like carrying bags, eatables, helmets, and handbags are strictly prohibited inside the theatre and should be deposited at the baggage counter of the cinema.</p>
                        <p>5. 3D movie ticket price includes 3D glass usage charges.</p>
                        <p>6. Outside food & beverages are not allowed on the cinema premises.</p>
                        <p>7. Purchased tickets cannot be cancelled, exchanged, or refunded.</p>
                        <p>8. Patrons under the influence of alcohol or drugs will not be allowed inside the cinema premises.</p>
                        <p>9. Pre-booked food & beverage needs to be collected from F&B counter.</p>

                    </section>
                </Modal.Body>

                <Modal.Footer>

                    <div className="d-flex  gap-5">

                        <Button
                            onClick={handleCancel}
                            style={{ background: "white", color: "purple" }}
                        >
                            Cancel
                        </Button>

                        <ButtonBtn
                            text="Accept"
                            onClick={handleAccept}
                        />

                    </div>

                </Modal.Footer>

            </Modal>



        </>
    )
}
export default TermsConditionModal;
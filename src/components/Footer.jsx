import { Container, Row, Col, Image } from "react-bootstrap";
import movielogo from '../assets/images/movielogo.png';
import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaGithub,
  FaWhatsapp
} from "react-icons/fa";

const Footer = ()=>{
    return (
        <>
        <Container fluid>
                <Row>

                   
                    <Col className="bg-secondary py-3 text-light mt-4 text-center">
                        <Image src={movielogo} />
                  
                    {/* <Col className="bg-secondary py-3 text-light mt-4 text-center"> */}
                        
                        <p>Copyright  2026 © Bigtree Entertainment Pvt. Ltd. All Rights Reserved. <br />
                        The content and images used on this site are copyright protected and copyrights vests with the respective owners. The usage of the content and images on this website is intended to promote the works and no endorsement of the artist shall be implied. Unauthorized use is prohibited and punishable by law.
                        </p>
                  
                    {/* <Col className="bg-body-tertiary py-3 text-darkmt-4 text-center"> */}  
                       <div className="d-flex justify-content-center gap-3">
      <FaInstagram size={35} color="white"/>
      <FaFacebook size={35} color="white"/>
      <FaYoutube  size={35} color="white"/>
      <FaGithub size={35} color="white"/>
      <FaWhatsapp size={35} color="white"/>
    </div>
                      
                    </Col>
                  
                  
                  
                </Row>
            </Container>
        </>
    )
}
export default Footer;
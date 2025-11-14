import React from 'react'
import { Container,Row,Col,Form,InputGroup ,FloatingLabel } from 'react-bootstrap'

const Comments = () => {
  return (
 <section id='contacts' 
 className='bg-light' py-3  style={ { marginTop: '50px' }} > 
 <div className="text-center my-2 py-3" data-aos="flip-left" >
        <h2 className="  ">
            
           Comments
            &nbsp;<i className="bi bi-chat-left-heart"></i>
        </h2>
        <Container>
            <Row className='justify-content-center'>
                <Col md={6}>
                   <Form>
                    <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon1">
        <i className="bi bi-envelope-paper-heart"></i>
        </InputGroup.Text>
         <FloatingLabel
            controlId="floatingInput"
            label="Email address"
           
             >
            <Form.Control type="email" placeholder="name@example.com" />
         </FloatingLabel>
        </InputGroup>


                       <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon1">
        <i className="bi bi-person-fill"></i>
        </InputGroup.Text>
         <FloatingLabel
            controlId="floatingInput"
            label="Name"
           
             >
            <Form.Control type="text" placeholder=" Name" />
         </FloatingLabel>
        </InputGroup>


         <FloatingLabel
        controlId="floatingTextarea"
        label="Comments"
        className="mb-3"
      >
        <Form.Control as="textarea"
         placeholder="Leave a comment here" />
      </FloatingLabel>
       

                   </Form>
           
                </Col>
            </Row>
        </Container>


</div>
 </section>
  )
}

export default Comments

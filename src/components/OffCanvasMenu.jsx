import { useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import SidebarMenu from "./SidebarMenu";

export default function OffCanvasMenu() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setShow(true)} className="m-3">
        ☰
      </Button>

      <Offcanvas
        style={{ width: "300px", padding: 1 }}
        show={show}
        onHide={() => setShow(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body style={{ width: "300px" }}>
          <SidebarMenu />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Login.css";
import { FcCalendar } from "react-icons/fc";
import { MdOutlineEventNote } from "react-icons/md";
import { FaTicket } from "react-icons/fa6";
import { MdPeopleAlt } from "react-icons/md";

export default function Eventhubimage() {
  return (
    <>
      <div className="image-overlay">
        <h4 className="mb-4">{<FcCalendar />} EventHub</h4>

        <h2 className="fw-bold mb-5">
          Bringing people together <br />
          through unforgettable <br />
          experiences in Oman.
        </h2>

        <div className="mt-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="feature-icon">
              {<MdOutlineEventNote color="#0866ff" />}
            </div>
            <div>
              <h6 className="mb-1 fw-bold">Discover amazing events</h6>
              <small>Find experiences that match your interests.</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="feature-icon">{<FaTicket />}</div>
            <div>
              <h6 className="mb-1 fw-bold">Book with ease</h6>
              <small>Reserve your spot in just a few clicks.</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="feature-icon">{<MdPeopleAlt />}</div>
            <div>
              <h6 className="mb-1 fw-bold">Be part of a vibrant community</h6>
              <small>Meet people who share your passions.</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

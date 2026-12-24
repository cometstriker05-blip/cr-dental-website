import { services } from "@/content/site";
import { AppointmentForm } from "./AppointmentForm";
import { Slot } from "./Slot";

export function Appointment() {
  return (
    <section className="appointment" id="appointment" aria-labelledby="appointment-title">
      {/* Links such as #book-implants land here with that treatment already chosen. */}
      {services.map((s) => <span key={s.id} id={`book-${s.id}`} className="landing" />)}
      <div className="appointment-row">
        <div className="appointment-form">
          <h2 id="appointment-title">Request an appointment</h2>
          <AppointmentForm />
        </div>
        <Slot
          name="treatment-room" what="A dentist with a patient, or the treatment room" size="1400 × 1600"
          alt="A white dental chair in a bright treatment room" sizes="(max-width: 960px) 100vw, 50vw" className="appointment-picture"
        />
      </div>
    </section>
  );
}

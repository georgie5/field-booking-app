import { ThemeToggle } from "@components/common/ThemeToggle";
import AppointmentSection from "@components/client/AppointmentSection";
import { Footer } from "../components/common/Footer";
import ReservedAppointments from "../components/client/ReservedAppointments";

const ClientHome = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <header className="my-8" id="hero">
        <h1 className="text-3xl md:text-4xl font-bold text-greenheading mb-2">Falcon Field Booking</h1>
        <p className="text-foreground">Select available time slots to book the field</p>
      </header>
      <main className="p-4">
        <AppointmentSection />
        <ReservedAppointments />
      </main>
      <Footer />
    </div>
  );
};

export default ClientHome;

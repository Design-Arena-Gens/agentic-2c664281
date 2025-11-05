"use client";

import { useState } from "react";
import BookingForm from "./components/BookingForm";
import VehicleSelector from "./components/VehicleSelector";
import BookingConfirmation from "./components/BookingConfirmation";

export type Vehicle = {
  id: string;
  name: string;
  type: string;
  capacity: number;
  price: number;
  image: string;
  features: string[];
};

export type Booking = {
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  vehicle: Vehicle;
  totalPrice: number;
};

export default function Home() {
  const [step, setStep] = useState<"booking" | "vehicle" | "confirmation">("booking");
  const [bookingData, setBookingData] = useState<Partial<Booking>>({});
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleBookingSubmit = (data: {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    pickupTime: string;
    passengers: number;
  }) => {
    setBookingData(data);
    setStep("vehicle");
  };

  const handleVehicleSelect = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    const finalBooking: Booking = {
      ...bookingData as any,
      vehicle,
      totalPrice: vehicle.price,
    };
    setBookingData(finalBooking);
    setStep("confirmation");
  };

  const handleNewBooking = () => {
    setBookingData({});
    setSelectedVehicle(null);
    setStep("booking");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {step === "booking" && <BookingForm onSubmit={handleBookingSubmit} />}
      {step === "vehicle" && (
        <VehicleSelector
          passengers={bookingData.passengers || 1}
          onSelect={handleVehicleSelect}
          onBack={() => setStep("booking")}
        />
      )}
      {step === "confirmation" && (
        <BookingConfirmation
          booking={bookingData as Booking}
          onNewBooking={handleNewBooking}
        />
      )}
    </main>
  );
}

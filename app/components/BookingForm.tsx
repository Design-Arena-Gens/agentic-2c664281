"use client";

import { useState, useEffect } from "react";
import { addHours, format } from "date-fns";

type BookingFormProps = {
  onSubmit: (data: {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    pickupTime: string;
    passengers: number;
  }) => void;
};

export default function BookingForm({ onSubmit }: BookingFormProps) {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [error, setError] = useState("");
  const [minDateTime, setMinDateTime] = useState({ date: "", time: "" });

  useEffect(() => {
    const now = new Date();
    const minBookingTime = addHours(now, 4);
    setMinDateTime({
      date: format(minBookingTime, "yyyy-MM-dd"),
      time: format(minBookingTime, "HH:mm"),
    });
  }, []);

  const validateDateTime = (date: string, time: string): boolean => {
    if (!date || !time) return false;

    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    const minAllowedTime = addHours(now, 4);

    return selectedDateTime >= minAllowedTime;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!pickupLocation || !dropoffLocation || !pickupDate || !pickupTime) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateDateTime(pickupDate, pickupTime)) {
      setError("Pickup time must be at least 4 hours from now");
      return;
    }

    onSubmit({
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      passengers,
    });
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gold-400 mb-2">
          LuxRide
        </h1>
        <p className="text-gray-400 text-sm md:text-base">Premium Luxury Transportation</p>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-2xl p-6 md:p-8 border border-gold-900/30">
          <h2 className="text-2xl font-semibold mb-6 text-center">Book Your Ride</h2>

          <div className="mb-6 p-4 bg-gold-900/20 border border-gold-700/50 rounded-lg">
            <p className="text-xs md:text-sm text-gold-300 text-center">
              ⏰ Advance booking required: Minimum 4 hours before pickup
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Pickup Location
              </label>
              <input
                type="text"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder="Enter pickup address"
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-gold-500 text-white placeholder-gray-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Dropoff Location
              </label>
              <input
                type="text"
                value={dropoffLocation}
                onChange={(e) => setDropoffLocation(e.target.value)}
                placeholder="Enter destination address"
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-gold-500 text-white placeholder-gray-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={minDateTime.date}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-gold-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Pickup Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-gold-500 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Number of Passengers
              </label>
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:outline-none focus:border-gold-500 text-white"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Passenger" : "Passengers"}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-900/30 border border-red-700/50 rounded-lg">
                <p className="text-sm text-red-300 text-center">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-black font-semibold py-4 rounded-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-lg hover:shadow-gold-500/50 touch-manipulation"
            >
              Continue to Vehicle Selection
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

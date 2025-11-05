"use client";

import { Booking } from "../page";
import { format } from "date-fns";

type BookingConfirmationProps = {
  booking: Booking;
  onNewBooking: () => void;
};

export default function BookingConfirmation({ booking, onNewBooking }: BookingConfirmationProps) {
  const bookingRef = `LR${Date.now().toString().slice(-8)}`;

  const formatDateTime = (date: string, time: string) => {
    try {
      const dateTime = new Date(`${date}T${time}`);
      return format(dateTime, "EEEE, MMMM d, yyyy 'at' h:mm a");
    } catch {
      return `${date} at ${time}`;
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gold-900/30 overflow-hidden">
          <div className="bg-gradient-to-r from-gold-600 to-gold-500 p-6 text-center">
            <div className="text-5xl mb-3">✓</div>
            <h2 className="text-2xl md:text-3xl font-bold text-black">Booking Confirmed!</h2>
            <p className="text-black/80 mt-2 text-sm md:text-base">Your luxury ride is reserved</p>
          </div>

          <div className="p-6 md:p-8">
            <div className="bg-black/50 rounded-lg p-4 mb-6 text-center">
              <p className="text-xs text-gray-400 mb-1">Booking Reference</p>
              <p className="text-2xl font-mono font-bold text-gold-400 tracking-wider">
                {bookingRef}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gold-400 mb-4">Trip Details</h3>
                <div className="space-y-3">
                  <div className="flex">
                    <div className="w-24 text-gray-400 text-sm">From:</div>
                    <div className="flex-1 text-white">{booking.pickupLocation}</div>
                  </div>
                  <div className="flex">
                    <div className="w-24 text-gray-400 text-sm">To:</div>
                    <div className="flex-1 text-white">{booking.dropoffLocation}</div>
                  </div>
                  <div className="flex">
                    <div className="w-24 text-gray-400 text-sm">When:</div>
                    <div className="flex-1 text-white">
                      {formatDateTime(booking.pickupDate, booking.pickupTime)}
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-24 text-gray-400 text-sm">Passengers:</div>
                    <div className="flex-1 text-white">{booking.passengers}</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <h3 className="text-lg font-semibold text-gold-400 mb-4">Vehicle Details</h3>
                <div className="bg-black/30 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-4">{booking.vehicle.image}</span>
                    <div>
                      <div className="text-white font-semibold">{booking.vehicle.name}</div>
                      <div className="text-sm text-gold-400">{booking.vehicle.type}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-700">
                    {booking.vehicle.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-300">
                        <span className="text-gold-500 mr-1">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Base Fare</span>
                  <span className="text-white">${booking.totalPrice}</span>
                </div>
                <div className="flex items-center justify-between text-xl font-bold pt-3 border-t border-gray-800">
                  <span className="text-gold-400">Total</span>
                  <span className="text-gold-400">${booking.totalPrice}</span>
                </div>
              </div>

              <div className="bg-gold-900/20 border border-gold-700/50 rounded-lg p-4 mt-6">
                <p className="text-xs text-gold-300 text-center leading-relaxed">
                  📧 A confirmation email has been sent to your registered email address with all the details.
                  Our chauffeur will arrive 10 minutes before your scheduled pickup time.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                onClick={onNewBooking}
                className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-black font-semibold py-4 rounded-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-lg hover:shadow-gold-500/50 touch-manipulation"
              >
                Book Another Ride
              </button>
              <button
                onClick={() => window.print()}
                className="w-full bg-gray-800 text-white font-semibold py-4 rounded-lg hover:bg-gray-700 transition-all duration-300 border border-gray-700 touch-manipulation"
              >
                Print Confirmation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

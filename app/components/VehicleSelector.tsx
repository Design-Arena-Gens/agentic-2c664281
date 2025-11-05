"use client";

import { Vehicle } from "../page";

type VehicleSelectorProps = {
  passengers: number;
  onSelect: (vehicle: Vehicle) => void;
  onBack: () => void;
};

const vehicles: Vehicle[] = [
  {
    id: "luxury-sedan",
    name: "Luxury Sedan",
    type: "Executive Class",
    capacity: 4,
    price: 150,
    image: "🚗",
    features: ["Leather seats", "Climate control", "Premium sound", "Wi-Fi"],
  },
  {
    id: "luxury-suv",
    name: "Luxury SUV",
    type: "First Class",
    capacity: 6,
    price: 250,
    image: "🚙",
    features: ["Spacious cabin", "Privacy glass", "Entertainment system", "Mini bar"],
  },
  {
    id: "executive-van",
    name: "Executive Van",
    type: "Business Class",
    capacity: 7,
    price: 300,
    image: "🚐",
    features: ["Conference seating", "Work tables", "Power outlets", "Privacy partition"],
  },
  {
    id: "limousine",
    name: "Stretch Limousine",
    type: "VIP Class",
    capacity: 8,
    price: 500,
    image: "🚕",
    features: ["Bar service", "Mood lighting", "Premium audio", "Privacy divider"],
  },
];

export default function VehicleSelector({ passengers, onSelect, onBack }: VehicleSelectorProps) {
  const availableVehicles = vehicles.filter((v) => v.capacity >= passengers);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-gold-400 hover:text-gold-300 transition-colors touch-manipulation"
        >
          <span className="mr-2">←</span> Back to booking details
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gold-400 mb-2">Select Your Vehicle</h2>
          <p className="text-gray-400">Choose from our premium fleet</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {availableVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gold-900/30 hover:border-gold-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/10"
            >
              <div className="p-6">
                <div className="text-6xl text-center mb-4">{vehicle.image}</div>

                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {vehicle.name}
                  </h3>
                  <p className="text-sm text-gold-400">{vehicle.type}</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Capacity:</span>
                    <span className="text-white">Up to {vehicle.capacity} passengers</span>
                  </div>

                  <div className="border-t border-gray-800 pt-3">
                    <p className="text-xs text-gray-400 mb-2">Premium features:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {vehicle.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs text-gray-300">
                          <span className="text-gold-500 mr-1">✓</span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Base fare:</span>
                    <span className="text-2xl font-bold text-gold-400">
                      ${vehicle.price}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSelect(vehicle)}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-black font-semibold py-3 rounded-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-lg hover:shadow-gold-500/50 touch-manipulation"
                >
                  Select {vehicle.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

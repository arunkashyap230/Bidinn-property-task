import { Property } from "@/types/property";

interface Props {
  properties: Property[];
}

export default function PropertyList({
  properties,
}: Props) {

  return (
    <div>

      <h2 className="text-2xl font-semibold mb-4">
        Properties
      </h2>

      <div className="space-y-4">

        {properties.map((property) => (

          <div
            key={property.id}
            className="border border-gray-300 rounded-xl p-4 shadow-sm bg-white"
          >

            <h3 className="text-xl font-bold">
              {property.name}
            </h3>

            <p className="text-gray-600">
              📍 {property.city}
            </p>

            <p className="mt-2 font-medium">
              ₹{property.pricePerNight} / night
            </p>

            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                property.isActive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >

              {property.isActive
                ? "Active"
                : "Inactive"}

            </span>

          </div>

        ))}

      </div>

    </div>
  );
}
"use client";

import { useState } from "react";
import { api } from "@/services/api";

interface Props {
  fetchProperties: () => void;
}

export default function PropertyForm({
  fetchProperties,
}: Props) {

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [pricePerNight, setPricePerNight] =
    useState("");

  const [isActive, setIsActive] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setError("");

    if (!name || !city || !pricePerNight) {
      setError("All fields are required");
      return;
    }

    try {

      setLoading(true);

      await api.post("/properties", {
        name,
        city,
        pricePerNight: Number(pricePerNight),
        isActive,
      });

      setName("");
      setCity("");
      setPricePerNight("");

      fetchProperties();

    } catch (err) {

      setError("Failed to create property");

    } finally {

      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >

      <h2 className="text-2xl font-semibold">
        Add Property
      </h2>

      <input
        type="text"
        placeholder="Property Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        className="w-full border border-gray-300 p-3 rounded-lg bg-white text-black"
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
        className="w-full border border-gray-300 p-3 rounded-lg bg-white text-black"
      />

      <input
        type="number"
        placeholder="Price Per Night"
        value={pricePerNight}
        onChange={(e) =>
          setPricePerNight(e.target.value)
        }
        className="w-full border border-gray-300 p-3 rounded-lg bg-white text-black"
      />

      <label className="flex items-center gap-2">

        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) =>
            setIsActive(e.target.checked)
          }
        />

        Active Property

      </label>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
      >

        {loading
          ? "Adding..."
          : "Add Property"}

      </button>

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

    </form>
  );
}
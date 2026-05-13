"use client";

import { useEffect, useState } from "react";

import { api } from "@/services/api";

import { Property } from "@/types/property";

import PropertyForm from "@/components/PropertyForm";
import PropertyList from "@/components/PropertyList";

export default function Home() {

  const [properties, setProperties] =
    useState<Property[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const fetchProperties = async () => {

    try {

      setLoading(true);

      const res =
        await api.get("/properties");

      setProperties(res.data.data);

    } catch (err) {

      setError("Failed to fetch properties");

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return (
    <main className="min-h-screen bg-white text-black p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Property Management System
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-gray-100 p-6 rounded-xl shadow-md">

            <PropertyForm
              fetchProperties={fetchProperties}
            />

          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow-md">

            {loading && (
              <p className="text-blue-500">
                Loading...
              </p>
            )}

            {error && (
              <p className="text-red-500">
                {error}
              </p>
            )}

            <PropertyList
              properties={properties}
            />

          </div>

        </div>

      </div>

    </main>
  );
}
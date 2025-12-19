"use client";

import { useEffect, useState } from "react";
import type { Advocate } from "@/db/schema";
import { SearchBar } from "@/components/SearchBar";
import { AdvocatesTable } from "@/components/AdvocatesTable";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    fetch("/api/advocates").then((response) => {
      response.json().then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      });
    });
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredAdvocates(advocates);
      return;
    }

    const filtered = advocates.filter((a) => {
      const values = [
        a.firstName,
        a.lastName,
        a.city,
        a.degree,
        String(a.yearsOfExperience),
        ...a.specialties,
      ]
        .join(" ")
        .toLowerCase();

      return values.includes(searchTerm);
    });

    setFilteredAdvocates(filtered);
  }, [searchTerm, advocates]);

  const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toString());
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <main style={{ margin: "24px" }}>
      <header className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Solace Advocates
        </h1>
        <p className="text-sm text-slate-600">
          Browse and search licensed mental health advocates
        </p>
      </header>
      <SearchBar
        value={searchTerm}
        onChange={onSearchChange}
        onClear={clearSearch}
      />
      <AdvocatesTable
        advocates={filteredAdvocates}
        pageSize={10}
        resetKey={searchTerm}
      />
    </main>
  );
}

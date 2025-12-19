"use client";

import React from "react";

type SearchBarProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
};

export function SearchBar({ value, onChange, onClear }: SearchBarProps) {
  return (
    <div className="space-y-3">
      <form
        role="search"
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
        onSubmit={(e) => e.preventDefault()}
      >
        <label htmlFor="advocate-search" className="sr-only">
          Search advocates
        </label>

        <input
          id="advocate-search"
          type="search"
          value={value}
          onChange={onChange}
          placeholder="Search by name, city, degree, specialty, years..."
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          autoComplete="off"
        />

        <button
          type="button"
          onClick={onClear}
          disabled={!value.trim()}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear
        </button>
      </form>

      <div>
        {value ? (
          <p className="text-sm text-slate-600">
            Searching for:
            <span className="font-medium text-slate-900">
              {value.trim() ? value : ""}
            </span>
          </p>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

interface DateInputDMYProps {
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
  className?: string;
  placeholder?: string;
}

function isoToDmy(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function dmyToIso(dmy: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dmy);
  if (!match) return null;
  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
    return null;
  }
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null;
  }
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function DateInputDMY({
  value,
  onChange,
  className = "",
  placeholder = "DD/MM/YYYY",
}: DateInputDMYProps) {
  const [text, setText] = useState(() => isoToDmy(value));

  useEffect(() => {
    const formatted = isoToDmy(value);
    if (formatted && formatted !== text) {
      setText(formatted);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    setText(formatted);

    if (formatted.length === 10) {
      const iso = dmyToIso(formatted);
      if (iso) onChange(iso);
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={10}
      value={text}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
    />
  );
}

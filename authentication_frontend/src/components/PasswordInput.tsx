"use client";

import React from "react";

type Props = {
  id?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  show: boolean;
  setShow: (s: boolean) => void;
};

// PUBLIC_INTERFACE
export function PasswordInput({ id, value, onChange, placeholder, show, setShow }: Props) {
  /** Password input with show/hide toggle. */
  return (
    <div className="password-wrap">
      <input
        id={id}
        className="input pr-12"
        type={show ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="current-password"
      />
      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        className="password-toggle"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

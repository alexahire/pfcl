import { useEffect, useRef, useState } from "react";

/**
 * Comma-separated list input.
 * Keeps the raw text locally while typing so commas and spaces are not
 * stripped by re-joining the parsed array on every keystroke (which used
 * to corrupt values like "Dewas, Indore" into "DewasIndore").
 * The parent always receives the parsed array of separate items.
 */
export default function CommaListInput({
  value,
  onChange,
  className,
  placeholder,
}: {
  value: string[];
  onChange: (items: string[]) => void;
  className?: string;
  placeholder?: string;
}) {
  const parse = (text: string) =>
    text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const [text, setText] = useState(() => value.join(", "));
  const focusedRef = useRef(false);

  // Sync from parent only when the change did not come from typing here
  // (e.g. form reset / data reload), never while the user is typing.
  useEffect(() => {
    if (focusedRef.current) return;
    const joined = value.join(", ");
    if (joined !== parse(text).join(", ")) {
      setText(joined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <input
      type="text"
      value={text}
      placeholder={placeholder}
      className={className}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={() => {
        focusedRef.current = false;
        const items = parse(text);
        setText(items.join(", "));
        onChange(items);
      }}
      onChange={(e) => {
        setText(e.target.value);
        onChange(parse(e.target.value));
      }}
    />
  );
}

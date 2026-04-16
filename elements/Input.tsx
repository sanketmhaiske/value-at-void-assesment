export default function Input({
  type = "text",
  name,
  placeholder,
  onChange
}: {
  type: string;
  name?: string;
  placeholder: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-4 py-2 border border-(--border) rounded-md focus:outline-none"
      name={name}
      onChange={onChange}
    />
  );
}
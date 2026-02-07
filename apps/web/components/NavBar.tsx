import Link from "next/link";

export default function NavBar() {
  return (
    <div
      style={{
        padding: "10px 20px",
        borderBottom: "1px solid #ddd",
        marginBottom: 20,
        display: "flex",
        gap: 20
      }}
    >
      <Link href="/">Home</Link>
      <Link href="/billing">Billing</Link>
      <Link href="/stock">Stock</Link>
    </div>
  );
}

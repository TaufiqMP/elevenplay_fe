//Dirender ulang setiap pindah halaman, jadi setiap halaman muncul dengan animasi masuk yang halus
export default function Template({ children }) {
  return <div className="animate-enter">{children}</div>;
}

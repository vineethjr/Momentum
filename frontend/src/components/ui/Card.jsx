function Card({ children }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      {children}
    </div>
  );
}

export default Card;

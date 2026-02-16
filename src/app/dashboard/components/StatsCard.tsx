const StatsCard = ({ title, value }:{title:string,value:number}) => {
  return (
    <div className="bg-[#151517] rounded-2xl p-6 hover:bg-[#1f1f24] transition">
      <p className="text-sm text-gray-200 mb-2">{title}</p>
      <h2 className="text-3xl font-semibold">{value}</h2>
    </div>
  );
};

export default StatsCard;

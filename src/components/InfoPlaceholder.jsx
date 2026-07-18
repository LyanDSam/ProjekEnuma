const InfoPlaceholder = ({ type, text, className }) => {
  let color, icon;
  switch (type) {
    case "warning":
      color = "bg-red-200 font-black text-red-700";
      icon = "/icon/mark_14090276.png";
      break;
    case "info":
      color = "bg-blue-500 font-black";
      icon = "/icon/information_11086161.png";
      break;

    default:
      color = "bg-blue-800 font-semibold";
      icon = "/icon/information_11086161.png";
      break;
  }
  return (
    <div
      className={`fixed bottom-3 left-1/2 -translate-x-1/2
                  flex items-center gap-2
                  rounded-2xl p-2 px-4 
                  ${color} ${className}`}
    >
      <img src={icon} alt="" className="w-5 h-5" />
      <span>{text}</span>
    </div>
  );
};
export default InfoPlaceholder;

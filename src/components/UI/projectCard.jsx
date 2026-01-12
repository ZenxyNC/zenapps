import _blank from "../../assets/appPreview/_blank.webp"
import { IoShareOutline } from "react-icons/io5";

export default function ProjectCard({
  title,
  description,
  image,
  icon,
  techStack,
  liveUrl,
  docsUrl
}) {
  function handleOpen(url) {
    window.open(url, "_blank");
  }

  function handleCopy(url) {
    navigator.clipboard.writeText(url);
  }

  return (
    <div className="
      bg-primary-transparent rounded-outerradius border border-border backdrop-blur-md overflow-hidden transition-all duration-300 ease-in-out cursor-pointer relative p-4 flex flex-col h-full
      md:p-5
      hover:border-accent-hover
    ">
      <img src={image || _blank} alt={title} className="w-full object-cover rounded-innerradius border border-border mb-4" />
      <div className="flex items-center gap-4 mb-3">
        <img src={icon} alt={`${title} icon`} className="w-[60px] aspect-square object-cover rounded-innerradius border border-border" />
        <h2 className="text-[24px] font-black text-font">{title}</h2>
      </div>
      <p className="mb-3">{description}</p>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        {techStack.map((tech, index) => (
          <span key={index} className="bg-primary-transparent rounded-full border border-border px-3 py-1 text-[14px] font-medium text-font">{tech}</span>
        ))}
      </div>

      <div className="flex items-center gap-3 relative mt-auto">
        <button 
          className="
            w-[calc(50%-12px-25px)] h-[50px] bg-accent rounded-innerradius border border-border px-2 py-1 text-[16px] font-bold text-font cursor-pointer transition-all duration-400 ease-[cubic-bezier(.20,2,.41,.8)]
            active:scale-95
          "
          onClick={() => handleOpen(liveUrl)}
        >
          Open App
        </button>
        <button 
          className="
            w-[calc(50%-12px-25px)] h-[50px] bg-secondary-transparent rounded-innerradius border border-border px-2 py-1 text-[16px] font-bold text-font cursor-pointer transition-all duration-400 ease-[cubic-bezier(.20,2,.41,.8)]
            active:scale-95
          "
          onClick={() => handleOpen(docsUrl)}
        >
          View Docs
        </button>
        <button 
          className="
            w-[50px] h-[50px] bg-secondary-transparent rounded-innerradius border border-border px-2 py-1 text-[16px] font-bold text-font flex items-center justify-center cursor-pointer transition-all duration-400 ease-[cubic-bezier(.20,2,.41,.8)]
            active:scale-95
            "
          onClick={() => handleCopy(liveUrl)}
        >
          <IoShareOutline size={24} />
        </button>
      </div>
    </div>
  )
}
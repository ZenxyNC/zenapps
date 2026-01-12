import Projects from "./UI/projects";
import Statistic from "./UI/statistic";
import Title from "./UI/title";


// Previews
import _blank from "../assets/appPreview/_blank.webp"
import zendocspreview from "../assets/appPreview/zendocs.png"
import zencorepreview from "../assets/appPreview/zencore.png"
import githelperpreview from "../assets/appPreview/githelper.png"
import zenclockpreview from "../assets/appPreview/zenclock.png"
import zenenginepreview from "../assets/appPreview/zenengine.png"
import zenguardpreview from "../assets/appPreview/zenguard.png"
import zenappspreview from "../assets/appPreview/zenapps.png"


export default function Main() {


  const projectsData = [
    {
      id: 1,
      title: "ZenCore",
      description: "ZenApps grew quickly. Installing and putting them in home screen is just massive space-wasting and time-wasting. ZenCore is the hero here, by centralizing all ZenApps in a single app.",
      image: zencorepreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zencore.png",
      techStack: ["React", "JavaScript"],
      liveUrl: "https://zenxync.github.io/zencore/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zencore"
    },
    {
      id: 2,
      title: "ZenEngine",
      description: "Making all same functions and feature for each project might be tiring and time wasting. Let ZenEngine fix that. Providing light, efficient, and powerful module.",
      image: zenenginepreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zenengine.png",
      techStack: ["React", "JavaScript"],
      liveUrl: "https://zenxync.github.io/zenengine/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zenengine"
    },
    {
      id: 2,
      title: "ZenClock",
      description: "Need a screen saver and clock at the same time? ZenClock is perfect. It is a clock app with multiple unique backgrounds you can choose. Find cool ui and features at once in ZenClock.",
      image: zenclockpreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zenclock.png",
      techStack: ["React", "JavaScript"],
      liveUrl: "https://zenxync.github.io/zenclock/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zenclock"
    },
    {
      id: 3,
      title: "GitHelper",
      description: "Most common GitHub problem is 404 error, a lot of deploying and committing commands. With GitHelper, you can fix these issues with only copy-paste.",
      image: githelperpreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/githelper.png",
      techStack: ["React", "JavaScript"],
      liveUrl: "https://zenxync.github.io/githelper/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/githelper"
    },
    {
      id: 4,
      title: "ZenDocs",
      description: "ZenDocs is an image of taking coding documentation to the next level. ZenDocs contains full documentation of all ZenApps.",
      image: zendocspreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zendocs.png",
      techStack: ["React", "JavaScript", "Vite"],
      liveUrl: "https://zenxync.github.io/zendocs/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zendocs"
    },
    {
      id: 5,
      title: "ZenGuard",
      description: "ZenGuard, ZenEcosystem main security protocol. Explore the latest security technology and secure your information seamlessly with ZenGuard. Being protected in seamless by ZenGuard.",
      image: zenguardpreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zenguard.png",
      techStack: ["React", "JavaScript", "Vite", "Python"],
      liveUrl: "https://zenxync.github.io/zenguard/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zenguard"
    },
    {
      id: 6,
      title: "ZenApps",
      description: "Built from real-world everyday problems, designed for real-world solutions.",
      image: zenappspreview,
      icon: "https://raw.githubusercontent.com/ZenxyNC/zendocs/refs/heads/main/public/resources/AppIcon/zenapps.png",
      techStack: ["React", "JavaScript", "Vite", "Tailwind"],
      liveUrl: "https://zenxync.github.io/zenapps/",
      docsUrl: "https://zenxync.github.io/zendocs/docs/zenapps"
    }
  ]

  const projectsAmount = {
    publishedAmount: projectsData.length,
    upcomingAmount: 1,
  }

  return (
    <>
      <div className="
        fixed z-0
      ">
        <div className="
          w-[200px] aspect-square bg-accent rounded-full blur-[140px] fixed top-[20px] left-[20px] animate-float
          md:w-[200px] md:blur-[140px]
          lg:w-[300px] lg:blur-[180px] lg:opacity-70
        "></div>
        <div className="
          w-[300px] aspect-square bg-accent rounded-full blur-[160px] fixed bottom-[-200px] right-[-100px] animate-float
          md:w-[300px] md:blur-[160px] md:bottom-[-200px] md:right-0
          lg:w-[400px] lg:blur-[180px] lg:bottom-[-250px] lg:right-0 lg:opacity-70
        "></div>
      </div>

      <div className="
        w-dvw max-w-[460px] h-max relative z-1 left-[50%] translate-x-[-50%] top-0px p-[64px_32px_0px_32px]
        md:w-[calc(100%-200px)] md:max-w-none md:p-0 md:pt-[80px]
        lg:max-w-[1400px]
      ">
        <Title>ZenApps</Title>

        <p id="subtitle" className="
          text-[16px] font-medium text-font text-center mt-5
          md:text-[20px]
        ">
          Built from real-world everyday <span className="font-bold">problems</span>,<br />designed for real-world <span className="font-bold">solutions</span>.
        </p>

        <Statistic publishedAmount={projectsAmount.publishedAmount} upcomingAmount={projectsAmount.upcomingAmount} />

        <Projects
          projectsData={projectsData}
        />
      </div>
    </>
  )
}
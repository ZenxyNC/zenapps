

export default function Statistic({ publishedAmount, upcomingAmount }) {
  return (
    <div className="
      flex flex-row gap-4 items-center justify-center px-5 w-max max-w-full h-[112px] bg-primary-transparent rounded-outerradius m-auto border border-border mt-7
      md:min-w-[400px] md:gap-7 md:rounded-[28px]
    ">
      <div className="flex flex-col justify-center items-center pb-2 font-black text-[40px] w-max h-full text-center p-0 m-0">
        {publishedAmount}
        <span className="text-[16px] font-medium text-font-transparent p-0 m-0">Published Projects</span>
      </div>
      <div className="w-0.5 h-[calc(112px-32px)] bg-border rounded-full"></div>
      <div className="flex flex-col justify-center items-center pb-2 font-black text-[40px] w-max h-full text-center p-0 m-0">
        {upcomingAmount}
        <span className="text-[16px] font-medium text-font-transparent p-0 m-0">Upcoming Projects</span>
      </div>
    </div>
  )
}
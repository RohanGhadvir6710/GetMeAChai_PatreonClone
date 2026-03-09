import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center text-white h-[40vh]  items-center gap-4">
        <div className="font-bold text-5xl flex gap-3 justify-center items-center">Buy Me a Chai <span><img className="invertImg" width={88} src="images/tea.gif" alt="" /></span></div>  
        <p>
      <span className="mx-4 text-lg"> 
        A crowdfunding platform for creators — discover projects, support makers, and help ideas become reality.
      </span>
        </p>
        <div>
         <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>

         <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
        </div>

      </div>
      <div className="bg-white h-1 opacity-10">sfg</div>

        <div className="text-white container mx-auto pb-32 pt-14">
          <h2 className="text-3xl font-bold text-center mb-14">
             Your Fans can buy you a Chai
          </h2>
          <div className="flex gap-5 justify-around ">
                <div className="item space-y-3 flex flex-col   justify-center items-center">
                  <img className="bg-slate-400 rounded-full p-2" width={88} src="images/man.gif" alt="" />
                  <p className="font-bold">Fans want to help</p>
                  <p>Your Fans are available for you to help you </p>
                </div> <div className="item space-y-3 flex flex-col   justify-center items-center">
                  <img className="bg-slate-400 rounded-full p-2" width={88} src="images/coin.gif" alt="" />
                  <p className="font-bold">Fans want to help</p>
                  <p>Your Fans are available for you to help you </p>
                </div> <div className="item space-y-3 flex flex-col   justify-center items-center">
                  <img className="bg-slate-400 rounded-full p-2" width={88} src="images/group.gif" alt="" />
                  <p className="font-bold">Fans want to help</p>
                  <p>Your Fans are available for you to help you </p>
                </div>
          </div>
        </div>

          <div className="bg-white h-1 opacity-10">sfg</div>

        <div className="text-white container mx-auto pb-32 pt-14 flex flex-col justify-center items-center">
          <h2 className="text-3xl font-bold text-center mb-14">
             Learn more about us 
          </h2>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/QtaorVNAwbI?si=Ribt_fnvueUiuju5" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
         
        </div>
    </>
  );
}

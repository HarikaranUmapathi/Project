

export default function AmazonHeader2() {

  const HomeElement=["All","Today's Deal","Registy","Prime Video","Gift Cards","Customer Service","Sell"];
  return (
    <div> 
      <div className="bg-gray-800 w-full h-[60px] flex gap-3 fit-content">
        <div className="  pt-4 ml-5">
          <div className="h-1 w-6 bg-slate-50 mb-[3px]"></div>
          <div className="h-1 w-6 bg-slate-50 my-[3px]"></div>
          <div className="h-1 w-6 bg-slate-50 my-[3px]"></div>
        </div>

      <div className="text-white flex gap-4 mt-4">
        {HomeElement.map((element,index)=>(
           <h1  height="2"className="hover:border-2 mb-3 p-1 hover:border-purple-800" key={index}>{element}</h1>
        )


      )}
      </div>
      </div>
    </div>
  )
}

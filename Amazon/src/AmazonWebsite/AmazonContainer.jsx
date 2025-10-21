import ContainerImage1 from './AmazonPicters/ContainerImage1.png';
import  ContainerImage2 from './AmazonPicters/ContainerImage2.png';
import  ContainerImage3 from './AmazonPicters/ContainerImage3.png';
import  ContainerImage4 from './AmazonPicters/ContainerImage4.png';
import  ContainerImage5 from './AmazonPicters/ContainerImage5.png';
import  ContainerImage6 from './AmazonPicters/ContainerImage6.png';
import  ContainerImage7 from './AmazonPicters/ContainerImage7.png';
import  ContainerImage8 from './AmazonPicters/ContainerImage8.png';
import  ContainerImage9 from './AmazonPicters/ContainerImage9.png';
import  ContainerImage10 from './AmazonPicters/ContainerImage10.png';
import  ContainerImage11 from './AmazonPicters/ContainerImage11.png';


export default function AmazonContainer() {
  const Container=[{Title:"Get your game on", Image:ContainerImage1 ,About:"Shop Gaming"},
                  {Ttile:"Home essentials", Image:ContainerImage2,About:"Discover more"},
                  {Title:"Dressing Table", Image:ContainerImage3,About:"Keep more Dress"},
                  {Title:"Dressing CLothes", Image:ContainerImage4,About:"Treding Dresses"},
                  {Title:"Kitchen Appliances", Image:ContainerImage5,About:"Touch with Kitchen"},
                  {Title:"Mobile gadgets", Image:ContainerImage6,About:"latest mobile"},
                  {Title:"School essentials", Image:ContainerImage7,About:"Kids bags"},
                  {Title:"Trending Watch", Image:ContainerImage8,About:"Keep Watching"},
                  {Title:"Zevo", Image:ContainerImage9,About:"Zevo Product"},
                  {Title:"Riding cycle", Image:ContainerImage10,About:"Keep on riding"},
                  {Title:"New home arrivals ", Image:ContainerImage11,About:"Shop the latest"}
  ]
    
  return (
    <div className='flex flex-row flex-wrap gap-[65px] max-w-[90rem] h-[1120px] w-full bg-slate-500 bg-opacity-15 ml-[55px] absolute top-[80%] z-10 mb-[30rem]'>
      {Container.map((card,index)=>(
        <div className='w-[300px] h-[300px] flex bg-white  flex-wrap  text-blue-800 border-1 p-2 border-white'> 
          <h1 className='text-2xl flex justify-center'>{card.Title}</h1>
          <img src={card.Image} className='w-[250px] h-[200px] flex pl-5 justify-center'/>
          <p className='text-2xl flex justify-center' > {card.About}</p>
      </div>
      ))}
    </div>
  )
}

import { useEffect } from 'react'
import Wrapper from '../Component/Wrapper'
import { useMyContext } from '../ContextApi'

const News = ({ className }) => {


     const {News,setNews,fechNews} = useMyContext();
     

     
     

     useEffect(()=>{
          (async ()=>{
               const data = await fechNews();
               setNews(data.articles)
               return;
          })()
     },[])


     return (
          <Wrapper className={`grid grid-cols-3 max-[560px]:grid-cols-2 max-[400px]:grid-cols-1 gap-3 ${className}`}>
               {
                    News.map((News)=>{
                        return <Card News={News}/>
                    })
               }
          </Wrapper>
     )
}

const Card = ({News}) => {
     if(!News.urlToImage)return;
     return (
          <>
               <div className="card bg-base-200">
                    <figure>
                         <img
                         className='aspect-video object-contain  w-full  '
                              src={News?.urlToImage}
                              alt="Shoes" />
                    </figure>
                    <div className="card-body">
                         <h2 className="card-title line-clamp-2 text-[tomato]">{News?.title}</h2>

                         <p className='line-clamp-3 overflow-ellipsis '>{News?.description}</p>

                         <div className="card-actions justify-end">
                              <button className="btn " onClick={window.open(News.url)}>read more</button>
                         </div>
                    </div>
               </div>
          </>
     )
}


export default News
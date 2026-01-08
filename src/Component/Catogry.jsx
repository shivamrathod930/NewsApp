import React from 'react'
import Wrapper from './Wrapper'
import { useMyContext } from '../ContextApi'


const Catogry = ({className}) => {

     const Catograys = ["general", 'world', 'nation', 'business', 'technology', 'entertainment', 'sports', 'science','health']
     const {setNews,fechNews} = useMyContext();

     const  hendalclick = async (e)=>{
          const data = await fechNews(`/everything?q=${e.target.innerText}`);
              setNews(data.articles)
              console.log(data.articles)
     }

     return (
          <div className={className}>

          <Wrapper>
               <div className={`scrolbar-none max-w-full w-fit m-auto flex overflow-scroll overflow-x-auto overflow-y-hidden px-4 `}>
               {
                    Catograys.map((catogriy) => {
                         return (

                              <button
                              onClick={(e)=>{hendalclick(e)}}
                               key={catogriy}
                                className="btn btn-primary m-1">{catogriy}</button>

                         )
                    })
               }
          </div>
          </Wrapper >
          </div>
     )
}

export default Catogry
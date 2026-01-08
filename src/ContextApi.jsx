import { createContext, useContext , useState } from "react";
import api from './Axios'

const MyContext = createContext()

const useMyContext = () => {
     return useContext(MyContext)
}

const ContextProvider = ({ children }) => {

     const [News , setNews] = useState([]);
     
     const fechNews = async (url='/everything?q=india')=>{
          try {
               const respons = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`);
               return respons.data   
          } catch (error) {
               console.log(error)
          }
     }
      
     const value = {
          News,
          setNews,
          fechNews
     }


     return <MyContext.Provider value={value}>
          {children}
     </MyContext.Provider>
}

export { useMyContext , ContextProvider }
import axios from 'axios';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const CX = import.meta.env.VITE_GOOGLE_CX;



export async function fetchSearchResults(query: string, start = 1){
  try {
    const res = await axios.get('https://www.googleapis.com/customsearch/v1', {
      params: {
        key: API_KEY,
        cx: CX,
        q: query,
        start,
        num: 10,
      },
    });

    console.log(res.data)
    return res.data
    
  } catch (error) {
    console.log(error)
    throw error;
  }

}
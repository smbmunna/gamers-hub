import axios from "axios";


export default axios.create({
    params: {
        key: 'a1038004060e47c09682fe8da620ff75'
    }, 
    baseURL: "https://api.rawg.io/api"
}); 
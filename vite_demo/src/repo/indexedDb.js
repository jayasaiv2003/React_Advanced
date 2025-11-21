import {openDB} from "idb"
import {LOG_DATABASE,  LOG_STORE}

export const  initDb= async()=>
{
    return openDB('myDB',1,{

    });
}
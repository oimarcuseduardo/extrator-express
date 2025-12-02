import { HttpStatusCode } from "axios";

const health =  () => {
    console.log('ok');
    return {
        status: HttpStatusCode.Ok,
        datetime: new Date(),
    }    
};

export { health };
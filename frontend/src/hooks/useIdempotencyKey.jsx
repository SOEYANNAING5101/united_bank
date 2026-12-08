import { useRef } from "react";

export function useIdempotencyKey(){
    const ref = useRef(null)
    if (ref.current === null) ref.current = crypto.randomUUID();
    return{
        get: () =>ref.current,
        rotate: ()=>{
            ref.current = crypto.randomUUID();
        }
    }
}
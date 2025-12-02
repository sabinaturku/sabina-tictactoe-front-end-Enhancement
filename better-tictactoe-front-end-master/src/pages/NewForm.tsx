import { useEffect, useState } from 'react';
import { BaseResponse } from '../interfaces';
import '../style.css';

export function NewForm(){
     const [status, setStatus] = useState<'INITIAL' | 'SEND_DATA' | 'SENDING_DATA' | 'DATA_SENDED' | 'ERROR'>();
        //campi
        const [name, setName]=useState<string>('');
        const [age,setAge]=useState<number | "">("");
        const [dateOfBirth, setDateOfBirth]=useState("");
        const [married, setMarried]= useState("");
        const [data, setData]=useState<BaseResponse>();
        const [formError, setFromError]=useState("");
        
    {
       
        useEffect(()=>{

            if(status === "SEND_DATA"){
                setStatus("SENDING_DATA");
                
                fetch ("http://localhost:3001/validate/newForm", {
                    method: "POST",
                    headers:{
                        "Content-Type": "application/json",
                    },
                    
                    body:JSON.stringify({
                        name,
                        age,
                        dateOfBirth,
                        married,
                    }),
                })
                .then ((rowResponse) =>{
                    if([200,201].includes(rowResponse.status)){
                        return rowResponse.json();
                    } else {
                        throw new Error();
                    }
                })
                .then ((response: BaseResponse)=> {
                    setStatus("DATA_SENDED");
                    setData(response);
                })
                .catch(()=>{
                    setStatus("ERROR");
                });
               
            }
           
        }, [status, name, age, dateOfBirth, married]);
        
        
    }
   

    if(status === "SEND_DATA" || status==="SENDING_DATA"){
        return (
            <div>
                <h1>Invio in corso...</h1>
                <button onClick={()=> setStatus("INITIAL")}>ANNULLA</button>
            </div>
        )

    }

    if(status === 'DATA_SENDED') {
    return (<div>
        {data?.success === true && <h1>DATI INVIATI VALIDI</h1>}
        {data?.success === false && <h1>DATI INVIATI NON VALIDI</h1>}
        <button onClick={() => setStatus('INITIAL')}>INVIA UN ALTRO VALORE</button>
    </div>)
  }

    




    //errore nel invio dei dati
    if (status === 'ERROR'){
        return (
            <div>
                <h1>ERRORE INVIO DATI</h1>
                <button   onClick={() => setStatus('INITIAL')}>RIPROVA</button>
            </div>
        );
    }

    const mustSelectMarried = age > "18" && !married;
    const isSubmitDisabled=!name || !age || !dateOfBirth || mustSelectMarried;
    return(
        <div className="form-container">
            <label id="nome">Name:  </label>
            <input type="text" value={name} onChange={(e)=> setName(e.target.value)}></input>

            <br></br>
            <label id="age">Age:  </label>
            <input type="number" value={age} onChange={(e)=>{const val=e.target.value; setAge(val === "" ? "": Number(val))}}></input>
            

            <form>
                <label id="birth" >Date of birth:  </label>
                <input type="date" value={dateOfBirth} onChange={(e)=>setDateOfBirth(e.target.value)}></input>
            </form>

           
            
                 <div className="mb-3" id="state">
                    <label>Married:</label>
                        <select className="form-control" value={married} onChange={(e)=> setMarried (e.target.value)} required>
                            <option label="---"></option>
                            <optgroup label="seleziona ">
                                <option value="married">married</option>
                                <option value="single">single</option>
                            </optgroup>
                        </select>
                </div>
            
                
            {mustSelectMarried && (
                <p style={{color:"red"}}>
                    se hai più di 18 anni devi selezionare married
                </p>
            )}
                

                <button  onClick={()=>{
                    if(isSubmitDisabled){
                        setFromError("Devi compilare tutti i campi obbligatori");
                        return;
                    }
                 
                    setFromError("");
                    setStatus("SEND_DATA")}
                     
                     
                }>INVIA</button>
                {formError && <p style={{color: "red"}}>{formError}</p>}     
            
            </div> 

            
    )
        
    
   
}
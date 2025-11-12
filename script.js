let form=document.getElementById("converterForm")
const amount=document.getElementById("amount");
const fromCurrency=document.getElementById("fromCurrency");
const converteAmount=document.getElementById("convertedAmount");
const toCurrency=document.getElementById("toCurrency");
const loading=document.querySelector(".loading");
const result=document.querySelector(".result");
const error=document.querySelector(".error");

const API_URL="https://api.exchangerate-api.com/v4/latest/";

 async function convertertMoney(){

    loading.style.display="block";

    error.style.display="none";
    result.style.display="none";

    //tentar
    try{
        const response=await fetch(API_URL+fromCurrency.value);
        const data= await response.json();
        const rate=data.rates[toCurrency.value];
        const convertedValue=(amount.value*rate).toFixed(2);

        convertedAmount.value=convertedValue;

          error.style.display="none";
         result.style.display="block";

        result.innerHTML=`
         <div style="font-size:1.4rem>
             ${amount.value} ${fromCurrency.value} = ${convertedValue} ${toCurrency.value}
         </div>

         <div style="font-size:0.8rem opacity:0.8> 
            Taxa:1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
        `
        


    }
    catch(err){
        error.style.display="block";
        error.innerHTML=` Falha ao converter moeda! Tente novamente`;
    }
     loading.style.display="none";
     
 }
form.addEventListener("submit" ,function(e){
    e.preventDefault()
  convertertMoney()

})
    
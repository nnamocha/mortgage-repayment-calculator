document.addEventListener('DOMContentLoaded', ()=>{
function clearAll(){
location.reload()
}
const formElement = document.querySelector('form')
const mortgageAmount = document.getElementById('mortgage')
const mortgageTerm = document.getElementById('year')
const rate = document.getElementById('interest')
const radio = document.getElementsByName('only')
const calculate = document.getElementsByClassName('calculate')
const result = document.getElementById('amount')
const repay = document.getElementById('repay')
const complete = document.querySelector('.completed')
const empty = document.querySelector('.empty')

formElement.addEventListener('submit', (event) => {
    event.preventDefault();

const mortgageAmountValue = mortgageAmount.value.trim()
const mortgageTermValue = mortgageTerm.value.trim()
const rateValue = rate.value.trim()

//if radio is checked
 let isRadioCheck = false

radio.forEach((radio) => {
    if(radio.checked){
        isRadioCheck = true;
        console.log('is true');
        
    }

})

//error message

const mortgageError = document.querySelector('.mortgageError')
const termError = document.querySelector('.termError')
const rateError = document.querySelector('.rateError')
const radioError = document.querySelector('.radioError')

let error = false
if(isRadioCheck == false){
    radioError.style.display = 'inline'
    error = true
}
else{
   radioError.style.display='none'
}

if(!mortgageAmountValue ){
    mortgageError.style.display = 'inline'
    mortgageAmount.style.border = '1px solid red'

    error = true
}
else{
    mortgageError.style.display='none'
    mortgageAmount.style.border = '1px solid black'

    
}
if(!mortgageTermValue){
    termError.style.display = 'inline'
    mortgageTerm.style.border = '1px solid red'
    error = true
}
else{
    termError.style.display = 'none'
        mortgageTerm.style.border = '1px solid black'

}
if(!rateValue){
    rateError.style.display = 'inline'
    rate.style.border='1px solid red'
    error = true
}
else{
    rateError.style.display= 'none'
    rate.style.border='1px solid black'

}




if(error == false  ){
complete.style.display='inline'
empty.style.display='none'

 
    const r = rateValue/100/12;
    const n = mortgageTermValue *12

    payment =(mortgageAmountValue*r*Math.pow(1 +r,n))/(Math.pow(1+r,n)-1)

    interestPayment = payment*n;

   result.textContent =(' £'+parseFloat( payment.toFixed(2)));

   repay.textContent =('£'+ parseFloat(+interestPayment.toFixed(2)));
}
else{
    return;
}

})

})

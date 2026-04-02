const scriptURL = 'https://script.google.com/macros/s/AKfycbyNMDYSTHrp_kfhq5dpJ7OZc0VoLAel0WaPkUET7j9sEAcgGJkO14mYK9FPBNKqWJO9Bg/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("msg");

form.addEventListener('submit', e => {
    e.preventDefault()
    
    fetch(scriptURL, {
        method: 'POST',
        body: new FormData(form)
    })~
    .then(response => {
        msg.innerHTML = "Thank You For Subscribing!"
        setTimeout( function (){
            msg.innerHTML = ""
        },5000)
        form.reset()
      
    })
    .catch(error => {
        console.log('Error!', error.message)
        alert("Something went wrong ❌")
    })
})
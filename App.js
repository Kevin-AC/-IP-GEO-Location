
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '6f04666531msh476b0c0d08600a1p12042ejsnafd600cb405c',
        'x-rapidapi-host': 'ip-geo-location10.p.rapidapi.com'
    }
};

const fetchData = ip => {
    return fetch(`https://ip-geo-location10.p.rapidapi.com/ip?ip=${ip}`, options)
        .then(response => response.json())
        //.then(data => console.log(data))
        .catch(err => console.error(err));

}

const $form = document.querySelector('#formulario');
const $input = document.querySelector('#input');
const $submit = document.querySelector('#submit');
const $result = document.querySelector('#results');

$form.addEventListener('submit',async (e)=>{
    e.preventDefault();
    const {value} = $input;
    if(!value) return
    $submit.setAttribute('disabled','');
    $submit.setAttribute('aria-busy','true');

    const ipInfo = await fetchData(value);
    if(ipInfo){
        $result.innerHTML = JSON.stringify(ipInfo,null,2);
    

    }
    $submit.removeAttribute('disabled');
    $submit.removeAttribute('aria-busy','true');

});
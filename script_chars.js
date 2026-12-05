//  const urlParams = new URLSearchParams(window.location.search);
// const id = urlParams.get('id');
// let url = 'https://raw.githubusercontent.com/cheeseburger4252/lesson-10/main/db.json'
// let gaemsArray

var settings = {
  "async": true,
  "crossDomain": true,
  "url": "https://databas-d819.restdb.io/rest/personaji",
  "method": "GET",
  "headers": {
    "content-type": "application/json",
    "x-apikey": "<6b143f236a73864ea8effdd2>",
    "cache-control": "no-cache"
  }
}
$.ajax(settings).done(function (response) {
  console.log(response);
});
// $("#tog").attr('disabled', true);
// $.ajax(settings).done(function(result)
//         {
//             console.log(result);
//             result.forEach(char => {
//                 $('.char').append(`
//                     <div class="game">
//                         <h3>${char.name}</h3>
//                         <img src="${char.photo_url}" alt="">
//                         <p><b>Game:</b> ${char.game}</p>
//                         <p><b>Price:</b> ${char.price}</p>
//                         <p><b>Description:</b>${char.description}</p>
//                         <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">Buy</a>
//                     </div>`);  
//             });
//         })

// steps
// 1. need to check the browser is it navigation is there or not (browsers)
// 2. register

// check the condition whether service worker is there or not
if(navigator.serviceWorker){

    navigator.serviceWorker.register('./sw.js').then(()=>{
        console.log('service worker registerd successfully');
    })
    .catch((err)=>{
        console.log('error in registering service worker',err);
    })
}

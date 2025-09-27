let speech= new SpeechSynthesisUtterance(); //built-in function convert text-to-speech
let voices=[]; //array empty inital
let voiceSelect=document.querySelector("select"); //access the select html tag in js
window.speechSynthesis.onvoiceschanged=()=>{  //window speech synthesis built in text-to-speech //onvoicechanged voice load to work 
    voices=window.speechSynthesis.getVoices();//Browser se sari available  (voices) ki list le kar voices naam ke variable mein daal di gayi hai.


    speech.voice=voices[0];//default set 1 value in the list
    voices.forEach((voice,i)=>(voiceSelect.options[i]=new Option(voice.name,i)));
    //Har ek voice ke liye ek option ban raha hai aur dropdown (select) box mein add ho raha hai.

};

voiceSelect.addEventListener("change",()=>{
    speech.voice=voices[voiceSelect.value];//Us selected voice ko speech.voice mein set kar diya jata hai.
});

document.querySelector("button").addEventListener("click",()=>{
    speech.text=document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);//Phir window.speechSynthesis.speak(speech) ke through browser us text ko bolta hai.
});
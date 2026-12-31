// Portrait Breathing Animation
//----------------------------------------------------
/*
Listening for the animation completion event of the
.heroimge element, a class attribute of 'idle'
is added to this element after 3000 milliseconds. 
Reference the CSS styles.css file containing aa
'.idle' class selector for the styling declaration.
*/
const portrait = document.querySelector('.heroImage');
       
portrait.addEventListener('animationend', (event) => { 
    if (event.animationName === 'portraitIntro') {
        setTimeout(function() {
            portrait.classList.add('idle');
        }, 3000);
    }
});
    
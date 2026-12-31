const heroVideo = document.getElementById('hero-video');

heroVideo.addEventListener('loadedmetadata', () => {
    heroVideo.playbackRate = 1;
});
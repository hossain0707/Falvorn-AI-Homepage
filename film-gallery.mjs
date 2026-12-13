// Every film is independent. Native autoplay/loop/muted attributes apply to future films.
export function setupFilmGallery(gallery,doc,reduced){
 const videos=[...gallery.querySelectorAll('video')];
 for(const video of videos){
  const button=video.parentElement.querySelector('.film-fullscreen');
  video.defaultMuted=true;
  video.loop=true;
  // Respect explicit device accessibility preference. Manual playback remains available.
  if(reduced?.matches){video.autoplay=false;video.pause()}
  if(button&&((doc.fullscreenEnabled&&typeof video.requestFullscreen==='function')||typeof video.webkitEnterFullscreen==='function')){
   button.hidden=false;
   button.addEventListener('click',async()=>{try{if(doc.fullscreenEnabled&&video.requestFullscreen){await video.requestFullscreen()}else video.webkitEnterFullscreen()}catch{try{if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()}catch{ /* Native controls remain available. */ }}});
  }
 }
 reduced?.addEventListener?.('change',e=>{if(e.matches)for(const video of videos){video.autoplay=false;video.pause()}});
 // No cross-player pause, forced resume, or scroll-based interruption.
}
if(typeof document!=='undefined'){
 const gallery=document.querySelector('#opportunity .film-gallery');
 if(gallery)setupFilmGallery(gallery,document,matchMedia('(prefers-reduced-motion: reduce)'));
}

const gallery=document.querySelector('#opportunity .film-gallery');
if(gallery){
 const videos=[...gallery.querySelectorAll('video')];
 for(const video of videos){
  const button=video.parentElement.querySelector('.film-fullscreen');
  video.addEventListener('play',()=>{for(const other of videos)if(other!==video)other.pause()});
  if(document.fullscreenEnabled&&typeof video.requestFullscreen==='function'||typeof video.webkitEnterFullscreen==='function'){
   button.hidden=false;
   button.addEventListener('click',async()=>{try{if(document.fullscreenEnabled&&video.requestFullscreen){await video.requestFullscreen()}else video.webkitEnterFullscreen()}catch{try{if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()}catch{ /* Native playback controls remain available. */ }}});
  }
 }
}

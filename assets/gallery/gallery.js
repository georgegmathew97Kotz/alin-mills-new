const galleryPhotos=[
  ['gallery-1.jpg','Al Ain Mills event display','gallery-1-full.jpg'],['gallery-2.jpg','Visitors at the Al Ain Mills exhibition'],['gallery-3.jpg','Visitors at the exhibition stand'],
  ['gallery-4.jpg','Al Ain Mills team at the event'],['gallery-5.jpg','Guests visiting the Al Ain Mills stand'],['gallery-6.jpg','Al Ain Mills event display'],
  ['gallery-7.jpg','Guests at the Al Ain Mills event'],['gallery-8.jpg','Al Ain Mills team meeting visitors'],['gallery-9.jpg','Visitors at the Al Ain Mills exhibition']
];
const additionalPhotos=[['mill-exterior.jpg','Al Ain Mills facility'],['product-display.jpg','Al Ain Mills product display'],['wheat-harvest.png','Wheat harvest']];
const videoThumbnails=[
  'video-thumb-1.jpg','video-thumb-2.jpg','video-thumb-3.jpg',
  'video-thumb-4.jpg','video-thumb-5.jpg','video-thumb-6.jpg',
  'video-thumb-7.jpg','video-thumb-8.jpg','video-thumb-9.jpg'
];
const moreVideoThumbnails=['wheat-poster.jpg','mill-exterior.jpg','wheat-harvest.png'];
const grid=document.querySelector('#gallery-grid');
const more=document.querySelector('#gallery-more');
const tabs=[...document.querySelectorAll('[data-gallery-tab]')];
const lightbox=document.querySelector('#gallery-lightbox');
const lightboxImage=document.querySelector('#gallery-lightbox-image');
const lightboxVideo=document.querySelector('#gallery-lightbox-video');
const lightboxCaption=document.querySelector('#gallery-lightbox-caption');
const lightboxClose=document.querySelector('#gallery-lightbox-close');
let mode='images',visible=9;
let activePhotoButton=null;
function photoCard([image,caption,full],index){return `<figure class="gallery-item"><button class="gallery-open" type="button" data-full="assets/gallery/${full||image}" data-caption="${caption}" aria-label="Open photo: ${caption}"><img class="gallery-photo" src="assets/gallery/${image}" alt="${caption}" loading="lazy"></button><figcaption>Al Ain Mills · ${String(index+1).padStart(2,'0')}</figcaption></figure>`}
function videoCard(image,index){return `<figure class="gallery-item"><button class="gallery-video-open" type="button" data-video="1" aria-label="Play gallery video ${index+1}"><img class="gallery-video-thumb" src="assets/gallery/${image}" alt="" loading="lazy"></button><figcaption>Title goes here</figcaption></figure>`}
function render(){
  if(mode==='videos'){
    const videos=[...videoThumbnails,...moreVideoThumbnails];
    grid.innerHTML=videos.slice(0,visible).map(videoCard).join('');
    more.hidden=visible>=videos.length;
    return;
  }
  const photos=[...galleryPhotos,...additionalPhotos];
  grid.innerHTML=photos.slice(0,visible).map(photoCard).join('');
  more.hidden=visible>=photos.length;
}
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  mode=tab.dataset.galleryTab;
  tabs.forEach(item=>{const active=item===tab;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});
  visible=9;
  render();
}));
more.addEventListener('click',()=>{visible+=3;render();});
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxVideo.pause();lightboxVideo.currentTime=0;document.body.style.overflow='';if(activePhotoButton)activePhotoButton.focus();}
grid.addEventListener('click',event=>{
  const button=event.target.closest('.gallery-open');
  const videoButton=event.target.closest('.gallery-video-open');
  if(!button&&!videoButton)return;
  activePhotoButton=button;
  if(button){
    lightboxVideo.hidden=true;
    lightboxImage.hidden=false;
    lightboxImage.src=button.dataset.full;
    lightboxImage.alt=button.dataset.caption;
  }else{
    activePhotoButton=videoButton;
    lightboxImage.hidden=true;
    lightboxVideo.hidden=false;
    lightboxVideo.load();
    lightboxVideo.play().catch(()=>{});
  }
  lightboxCaption.textContent='Title goes here';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  lightboxClose.focus();
});
lightboxClose.addEventListener('click',closeLightbox);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&lightbox.classList.contains('open'))closeLightbox();});
render();

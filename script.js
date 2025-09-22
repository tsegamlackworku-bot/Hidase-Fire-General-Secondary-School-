document.addEventListener('DOMContentLoaded',()=>{
  const lightbox = document.createElement('div');
  lightbox.id='lightbox';
  Object.assign(lightbox.style,{position:'fixed',top:0,left:0,width:'100%',height:'100%',background:'rgba(0,0,0,0.85)',display:'none',justifyContent:'center',alignItems:'center',zIndex:9999});
  const img = document.createElement('img');
  Object.assign(img.style,{maxWidth:'92%',maxHeight:'92%',borderRadius:'8px'});
  lightbox.appendChild(img);
  document.body.appendChild(lightbox);
  lightbox.addEventListener('click',()=>lightbox.style.display='none');
  document.querySelectorAll('.news-item img, .gallery-item img').forEach(i=>{
    i.style.cursor='pointer';
    i.addEventListener('click',e=>{
      img.src = e.target.getAttribute('src');
      lightbox.style.display='flex';
    });
  });
});
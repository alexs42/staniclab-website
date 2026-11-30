// Move the actual live view so its controls and decoded video state are retained.
export function openMediaView(view,title){
 if(view.closest('dialog'))return;
 const marker=document.createComment('media location'),dialog=document.createElement('dialog');dialog.className='media-dialog';
 view.before(marker);dialog.innerHTML='<div class="dialog-bar"><strong></strong><button type="button">Close ✕</button></div><p class="media-zoom-hint">On a phone, scroll within the view to inspect the full scene; landscape gives a wider view.</p><div class="media-dialog-scroll"></div>';
 dialog.querySelector('strong').textContent=title;marker.parentElement.append(dialog);dialog.querySelector('.media-dialog-scroll').append(view);
 const previous=document.activeElement,overflow=document.body.style.overflow;document.body.style.overflow='hidden';
 dialog.addEventListener('close',()=>{marker.replaceWith(view);dialog.remove();document.body.style.overflow=overflow;previous?.focus({preventScroll:true});},{once:true});dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.showModal();
}

const shapes={
 pencil:'<path d="m4 16 12-12q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 sound:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
 gear:'<path fill="currentColor" stroke-width="1.3" fill-rule="evenodd" d="M10 2h4l.8 2.4 2 .9 2.4-1.1 2.2 3.5-1.8 2 .3 2.1 2.1 1.6-1.3 3.9-2.7-.1-1.6 1.5-.2 2.6-4 1-1.4-2.1-2.3-.4-2 1.3-3.2-2.5 1.1-2.5-.9-2L1.3 13l.5-4 2.6-.5 1.4-1.8L5.2 4 9 2.8z M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 1 0 0-8.8Z"/>',
 play:'<path fill="currentColor" d="M6 4q0-1 1.6-.3l13 7.6q1.5.7 0 1.5l-13 7.6Q6 21 6 20z"/>',
 swap:'<path stroke-width="3" d="M4 8h16l-4-4m4 12H4l4 4"/>',
 close:'<path stroke-width="3.5" d="m6 6 12 12m0-12L6 18"/>',
 check:'<path stroke-width="3.5" d="m4 12 5 5L20 6"/>',
 pause:'<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
 full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 jump:'<path d="M5 11l7-7 7 7m-7-6v11M5 20h14" stroke-width="3.2"/>',
 dash:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',
 heart:'<path d="M12 21 4.9 14C-3 6 7 0 12 7 17 0 27 6 19.1 14Z" fill="currentColor"/>',
 retry:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6" stroke-width="3"/>',
 share:'<path d="M12 14V3m0 0 4 4m-4-4L8 7M5 11H3v9h18v-9h-2"/>',
 lock:'<path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/>',
 home:'<path d="M2 11 12 3 22 11M5 9v11h5v-6h4v6h5V9"/>'
}
export function icon(key){
 return '<svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+shapes[key]+'</svg>'
}
export const initIcons=(el=document)=>el.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon))

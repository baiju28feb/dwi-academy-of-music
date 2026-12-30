// Demo only: the "All designs" link. Remove this script from the chosen design at launch.
{const a=document.createElement('a');a.href='../';a.textContent='All designs';
const fly=document.getElementById('world');
a.style.cssText=fly?'position:fixed;left:16px;bottom:16px;z-index:200;padding:10px 18px;border-radius:99px;background:#fff;color:#111;font:600 15px system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 14px #0005'
:'display:block;padding:11px 20px;background:#111;color:#fff;font:600 15px/1.4 system-ui,sans-serif;text-decoration:none';
fly?document.body.append(a):document.body.prepend(a)}
// Make room for the bar so that each opening screen still fits the window.
if(!document.getElementById('world')){const s=document.createElement('style');s.textContent=/stage|instruments/.test(location.pathname)?'#top{height:max(640px,calc(100svh - 43px))!important}':'#top{min-height:calc(100svh - 43px)!important}';document.head.append(s);dispatchEvent(new Event('resize'))}

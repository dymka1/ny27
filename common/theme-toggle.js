// --- theme toggle (вынесено в отдельный файл) ---
const THEME_KEY='nyg-theme'; // dark | light
let theme=localStorage.getItem(THEME_KEY)||'light';

const SUN='<svg class="sunIcon" viewBox="0 0 1024 1024" width="24" height="24" fill="currentColor"><path d="M512 53.333333a32 32 0 0 1 32 32v85.333334a32 32 0 0 1-64 0V85.333333a32 32 0 0 1 32-32z m0 768a32 32 0 0 1 32 32v85.333334a32 32 0 0 1-64 0v-85.333334a32 32 0 0 1 32-32z m0-490.666666a181.333333 181.333333 0 1 0 0 362.666666 181.333333 181.333333 0 0 0 0-362.666666zM266.666667 512a245.333333 245.333333 0 1 1 490.666666 0 245.333333 245.333333 0 0 1-490.666666 0zM85.333333 480a32 32 0 0 0 0 64h85.333334a32 32 0 0 0 0-64H85.333333z m768 0a32 32 0 0 0 0 64h85.333334a32 32 0 0 0 0-64h-85.333334zM169.386667 169.386667a32 32 0 0 1 45.226666 0l64 64a32 32 0 0 1-45.226666 45.226666l-64-64a32 32 0 0 1 0-45.226666z m576 576a32 32 0 0 1 45.226666 0l64 64a32 32 0 1 1-45.226666 45.226666l-64-64a32 32 0 0 1 0-45.226666z m-576 64a32 32 0 1 0 45.226666 45.226666l64-64a32 32 0 1 0-45.226666-45.226666l-64 64z m576-576a32 32 0 0 0 45.226666 45.226666l64-64a32 32 0 0 0-45.226666-45.226666l-64 64z" /></svg>';
const MOON='<svg class="moonIcon" viewBox="0 0 1024 1024" width="24" height="24" fill="currentColor"><path d="M348.501333 278.357333c0-41.514667 6.4-81.621333 18.261334-119.296a378.837333 378.837333 0 0 0 150.656 726.272c155.605333 0 289.28-93.866667 347.477333-228.138666A397.141333 397.141333 0 0 1 348.501333 278.357333z m64 0a333.141333 333.141333 0 0 0 489.770667 294.101334 32 32 0 0 1 46.250667 35.498666c-45.866667 195.626667-221.44 341.376-431.104 341.376-244.522667 0-442.752-198.229333-442.752-442.752 0-209.664 145.749333-385.237333 341.376-431.061333a32 32 0 0 1 35.498666 46.250667 331.52 331.52 0 0 0-39.04 156.586666z" fill="#2A353D" /></svg>';

function applyTheme(){
  document.body.classList.toggle('light',theme==='light');
  const btn=document.getElementById('themeBtn');
  if(btn) btn.innerHTML=(theme==='light'?MOON:SUN);
}

function initThemeToggle(){
  const btn=document.getElementById('themeBtn');
  if(!btn) return;
  btn.addEventListener('click',()=>{
    theme=theme==='dark'?'light':'dark';
    localStorage.setItem(THEME_KEY,theme);
    applyTheme();
  });
  applyTheme();
}

// если DOM уже загружен — вызываем сразу, иначе ждём DOMContentLoaded
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',initThemeToggle);
}else{
  initThemeToggle();
}

// экспортируем для использования из других скриптов
window.themeToggle={applyTheme,get current(){return theme}};

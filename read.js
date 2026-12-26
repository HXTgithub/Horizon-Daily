const root=document.documentElement;
try{root.classList.toggle("dark",localStorage.getItem("horizon-theme")==="dark")}catch{}
document.getElementById("theme").onclick=()=>{
  const dark=root.classList.toggle("dark");
  try{localStorage.setItem("horizon-theme",dark?"dark":"light")}catch{}
};
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries) if(e.isIntersecting){
      document.querySelectorAll("aside a").forEach(a=>a.classList.toggle("current",a.hash==="#"+e.target.id));
    }
  },{rootMargin:"-5% 0px -76% 0px"});
  document.querySelectorAll("article").forEach(a=>observer.observe(a));
}

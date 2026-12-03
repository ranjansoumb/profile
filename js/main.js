document.getElementById('year').textContent=new Date().getFullYear();const t=document.getElementById('navToggle'),n=document.getElementById('navLinks');t.addEventListener('click',()=>n.classList.toggle('open'));n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')));
const planeCopy={
 govern:'Establish ownership, risk tolerance and mandatory AI security controls.',
 architect:'Translate policy into identity, trust, data and platform architecture decisions.',
 enforce:'Apply least privilege, runtime guardrails, authorization and isolation at execution time.',
 assure:'Measure control effectiveness through telemetry, adversarial evaluation and incident response.'
};
document.querySelectorAll('.plane-step').forEach(step=>step.addEventListener('click',()=>{document.querySelectorAll('.plane-step').forEach(x=>x.classList.remove('active'));step.classList.add('active');document.querySelector('#planeDetail strong').textContent=planeCopy[step.dataset.plane];}));

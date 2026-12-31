const projects = {
  "blinkit":{kind:"Quick commerce & FMCG analytics",title:"Blinkit Sales Analytics Dashboard",intro:"A multi-page Power BI dashboard developed in November 2024 to analyse Blinkit grocery sales and support quick-commerce business decisions.",question:"How do outlet performance, city tiers, categories and seasonal demand contribute to grocery sales?",method:["Built a multi-page dashboard with Power BI, DAX and Excel.","Analysed outlet performance, city-tier contributions and FMCG category trends.","Developed month-over-month DAX measures and explored seasonal patterns."],outcome:"Surfaced seasonal and category-level insights relevant to quick-commerce sales strategy.",tags:["Power BI","DAX","Excel","MoM","FMCG"]},
  "bank-loan":{kind:"Financial business intelligence",title:"Bank Loan Portfolio Dashboard",intro:"Three interconnected Power BI dashboards developed between June and October 2024 for loan portfolio analysis.",metric:"3 interconnected dashboards",question:"How can lenders monitor loan portfolio KPIs, application trends and borrower segments in one analytical workflow?",method:["Designed dashboards for loan KPIs, application trends and borrower segmentation.","Used SQL for structured analysis of loan portfolio data.","Created DAX measures for month-to-date (MTD) and month-over-month (MoM) metrics."],outcome:"An interconnected BI solution that enables exploration of key loan performance indicators and borrower trends.",tags:["Power BI","DAX","SQL","MTD","MoM"]},
  "ecommerce":{kind:"E-commerce analytics",title:"Indian E-commerce EDA",intro:"An end-to-end 2024 exploratory data analysis project on Indian e-commerce transactions, using Python and visualisations.",question:"Which categories, regions and monthly sales patterns reveal the strongest demand opportunities?",method:["Cleaned and analysed transaction data using Python and Pandas.","Explored category trends, regional demand and monthly sales cycles.","Created Matplotlib and Seaborn visualisations and produced an HTML analysis report."],outcome:"Actionable findings on top-performing categories and seasonal demand spikes relevant to FMCG and quick-commerce strategy.",tags:["Python","Pandas","Matplotlib","Seaborn","EDA","E-commerce"]},
  "real-estate":{kind:"Business intelligence",title:"India Real Estate Dashboard",intro:"A one-page Power BI dashboard created to help users explore property listings and support buyer decisions.",metric:"1,000 listings in the underlying dataset",question:"How can a buyer compare property value across locations and configurations without reviewing listings one by one?",method:["Created KPIs for median price, price per square foot, median area and total listings.","Designed slicers for city, BHK, bathrooms, furnishing, facing and year-month.","Used charts and filtered views to make the market easier to explore."],outcome:"An interactive dashboard that puts core property metrics in one view, helping users identify trade-offs and compare options.",tags:["Power BI","DAX","Data visualisation"]},
  "retail-funnel":{kind:"Customer analytics",title:"Retail Conversion Funnel",intro:"An analytical project exploring movement through customer journey stages in a large retail session dataset.",metric:"100K+ sessions analysed",question:"Where do shoppers drop away before completing a purchase?",method:["Organised sessions into customer journey stages.","Used SQL and Python to aggregate and explore conversion patterns.","Identified funnel bottlenecks and opportunities for investigation."],outcome:"A clear stage-based analysis that supports prioritising conversion improvements. The visual shown on the project card is a conceptual funnel, not measured stage counts.",tags:["SQL","Python","Exploratory data analysis"]},
  "lead-scoring":{kind:"Predictive analytics",title:"Lead Scoring & Deployment",intro:"A classification and deployment project from ML Zoomcamp 2026, taking a model from analysis through a reproducible API.",metric:"Validation ROC-AUC: 0.729",question:"Can a classification model predict which leads are more likely to convert?",method:["Evaluated logistic regression and model features using train, validation and test splits.","Compared precision, recall and F1; explored classification threshold selection.","Built a DictVectorizer and logistic regression pipeline and containerised a prediction API."],outcome:"A reproducible model evaluation and deployment workflow, with trade-offs measured against validation metrics.",tags:["Python","scikit-learn","Docker","Cross-validation"],link:"https://github.com/select-shubham/ml-zoomcamp-2026",linkLabel:"Open ML Zoomcamp repository"},
  "financial-engineering":{kind:"Ongoing quantitative finance studies",title:"Financial Engineering",intro:"My MSc Financial Engineering journey at WorldQuant University combines financial intuition, data and modelling.",question:"How can mathematics and statistical methods help us understand markets and financial risks?",method:["Studying financial market concepts including the time value of money, bonds, spot and forward rates and leverage.","Exploring financial data, regression, econometrics and time-series modelling.","Creating educational visuals that explain quantitative ideas in accessible language."],outcome:"An ongoing learning portfolio applying financial concepts to practical reasoning without assuming that the degree is complete.",tags:["Financial markets","Python","Econometrics","Time series"],link:"https://github.com/select-shubham",linkLabel:"Explore GitHub profile"},
  "ipl":{kind:"Exploratory data analysis",title:"IPL Data Exploration",intro:"Exploration of cricket data with Python, turning a familiar subject into a practical analytics exercise.",question:"What patterns in IPL data become visible through aggregation and visualisation?",method:["Prepared data for analysis using Python and Pandas.","Explored patterns and summary statistics.","Communicated results through accessible visualisations."],outcome:"A structured exploratory analysis project focused on understanding the data before drawing conclusions.",tags:["Python","Pandas","Visualisation"]},
  "clustering":{kind:"Unsupervised machine learning",title:"Social Media Clustering",intro:"A clustering project focused on exploring group structure in social media data.",question:"Can groups of similar observations be discovered without pre-defined labels?",method:["Prepared features for clustering.","Explored K-means and clustering interpretation.","Connected group patterns to practical segmentation."],outcome:"A project exploring the role of unsupervised learning in discovering meaningful structure.",tags:["Python","Clustering","K-means"]}
};
const modal = document.querySelector("#project-modal");
const resume = document.querySelector("#resume-modal");
const jump = document.querySelector("#jump-modal");
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
function openDialog(d){if(!d.open)d.showModal()}
function projectOpen(key){
  const p=projects[key];if(!p)return;
  const e=escapeHTML;
  document.querySelector("#project-modal-body").innerHTML=`<span class="eyebrow">${e(p.kind)}</span><h2 id="project-modal-title">${e(p.title)}</h2><p>${e(p.intro)}</p>${p.metric?`<div class="case-metric">${e(p.metric)}</div>`:''}<h3>Business question</h3><p>${e(p.question)}</p><h3>Approach</h3><ul>${p.method.map(x=>'<li>'+e(x)+'</li>').join('')}</ul><h3>Outcome</h3><p>${e(p.outcome)}</p><div class="tags">${p.tags.map(x=>'<span>'+e(x)+'</span>').join('')}</div>${p.link?`<div class="modal-links"><a class="btn btn-primary" href="${e(p.link)}" target="_blank" rel="noopener noreferrer">${e(p.linkLabel)}</a></div>`:''}`;
  openDialog(modal);
}
document.querySelectorAll("[data-project]").forEach(b=>b.addEventListener("click",()=>projectOpen(b.dataset.project)));
document.querySelectorAll("[data-resume]").forEach(b=>b.addEventListener("click",e=>{
  if(typeof resume.showModal !== "function")return;
  try { openDialog(resume); e.preventDefault(); } catch { /* The ordinary link remains usable. */ }
}));
const copyStatus=document.getElementById("copy-status");
document.querySelectorAll("[data-copy-link]").forEach(btn=>btn.addEventListener("click",async()=>{
  const a=document.getElementById(btn.dataset.copyLink);
  const value=a.getAttribute("href").replace(/^mailto:/,"");
  try {
    await navigator.clipboard.writeText(value);
    copyStatus.textContent=(btn.dataset.copyLabel||btn.textContent)+" copied.";
  } catch {
    copyStatus.textContent=value;
    const selection=window.getSelection();const range=document.createRange();
    range.selectNodeContents(copyStatus);selection.removeAllRanges();selection.addRange(range);
  }
}));
document.querySelector("#print-resume").addEventListener("click",()=>window.print());
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(d=>{
  d.addEventListener("click",e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
});
const filters=[...document.querySelectorAll(".filter")];
const cards=[...document.querySelectorAll(".project-card[data-category]")];
filters.forEach(b=>b.addEventListener("click",()=>{
  let matches=0;filters.forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",x===b?"true":"false")});
  cards.forEach(c=>{const hide=b.dataset.filter!=="all"&&b.dataset.filter!==c.dataset.category;c.hidden=hide;if(!hide)matches++});
  document.querySelector("#empty-projects").hidden=matches>0;
}));
const sectionLinks = [...document.querySelectorAll(".nav-link")];
const sections = ["home","projects","work","skills","education","contact"].map(id=>document.getElementById(id));
function updateNav(){
  const offset = window.scrollY + 155;
  let id="home";
  sections.forEach(s=>{if(s.offsetTop<=offset)id=s.id});
  sectionLinks.forEach(a=>{const active=a.getAttribute("href")==="#"+id;a.classList.toggle("current",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
}
let ticking=false;window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(()=>{updateNav();ticking=false});ticking=true}},{passive:true});updateNav();
const jumps=[
  {name:"Overview",desc:"About Shubham · location · profile snapshot",id:"home"},
  {name:"Experience",desc:"Flipkart Minutes · SQL · FMCG · KPI monitoring · CRM analytics · Sutherland · Digikull",id:"work"},
  {name:"Projects",desc:"Blinkit · bank loan · Indian e-commerce · case studies and filters",id:"projects"},
  {name:"Skills",desc:"SQL · Python · Power BI · Excel · machine learning",id:"skills"},
  {name:"Education",desc:"MSc Financial Engineering · BCA · certifications · basketball",id:"education"},
  {name:"Contact",desc:"LinkedIn and GitHub",id:"contact"},
  {name:"Résumé",desc:"Printable recruiter-friendly professional overview",action:"resume"},
  ...Object.entries(projects).map(([key,p])=>({name:p.title,desc:p.tags.join(" · "),action:"project",key}))
];
const input=document.querySelector("#jump-input"),results=document.querySelector("#jump-results");
let found=[];
function renderJumps(){
  const q=input.value.trim().toLowerCase();
  found=jumps.filter(x=>(x.name+" "+x.desc).toLowerCase().includes(q));
  results.replaceChildren();
  if(!found.length){const p=document.createElement("p");p.textContent="No results. Try a different search.";results.append(p);return}
  found.forEach(x=>{const btn=document.createElement("button");btn.className="jump-item";
    const t=document.createElement("strong"),s=document.createElement("small");t.textContent=x.name;s.textContent=x.desc;btn.append(t,s);btn.addEventListener("click",()=>chooseJump(x));results.append(btn)
  });
}
function chooseJump(x){jump.close();if(x.id){location.hash=x.id;document.getElementById(x.id).scrollIntoView()}else if(x.action==="resume")openDialog(resume);else if(x.action==="project")projectOpen(x.key)}
function startJump(){if(modal.open||resume.open)return;input.value="";renderJumps();openDialog(jump);input.focus()}
document.querySelector("#jump-open").addEventListener("click",startJump);
input.addEventListener("input",renderJumps);
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&found.length){e.preventDefault();chooseJump(found[0])}});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(jump.open)jump.close();else startJump()}});

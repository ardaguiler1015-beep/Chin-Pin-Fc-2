let players = [
 {number:1,name:"ArKar Naing",position:"Goalkeeper",goals:0,assists:0,apps:6},
 {number:15,name:"Win Zaw Oo",position:"Goalkeeper",goals:0,assists:0,apps:1},
 {number:26,name:"Ye Lwin Oo",position:"Defender",goals:0,assists:0,apps:6},
 {number:126,name:"Ram Bo",position:"Defender",goals:0,assists:0,apps:5},
 {number:2,name:"Myo Khant",position:"Defender",goals:0,assists:0,apps:3},
 {number:6,name:"Ye Naing Tun",position:"Defender",goals:0,assists:0,apps:6},
 {number:3,name:"Myo Min Thant",position:"Defender",goals:0,assists:0,apps:4},
 {number:55,name:"Zin Hein Khant",position:"Defender",goals:0,assists:0,apps:2},
 {number:13,name:"Pyae Gyi",position:"Defender",goals:0,assists:0,apps:2},
 {number:7,name:"Thet Naing",position:"Midfielder",goals:0,assists:0,apps:5},
 {number:14,name:"Phoe Shoine",position:"Midfielder",goals:2,assists:0,apps:6},
 {number:16,name:"Nyein Aye",position:"Midfielder",goals:3,assists:0,apps:6},
 {number:69,name:"Myo Myint Myat",position:"Midfielder",goals:0,assists:0,apps:3},
 {number:8,name:"Zin Nyi Aung",position:"Midfielder",goals:0,assists:0,apps:4},
 {number:67,name:"Nyi Nyi Aye",position:"Midfielder",goals:2,assists:0,apps:4},
 {number:41,name:"Nyein Si Thu",position:"Midfielder",goals:0,assists:0,apps:3},
 {number:17,name:"Zaw Phyo Tun",position:"Midfielder",goals:0,assists:0,apps:2},
 {number:19,name:"Wai Yan Phyoe",position:"Midfielder",goals:0,assists:0,apps:2},
 {number:47,name:"Zin Min Khant",position:"Midfielder",goals:0,assists:0,apps:2},
 {number:10,name:"Nan Wai Phyoe",position:"Forward",goals:0,assists:0,apps:5},
 {number:11,name:"Tin Myo Aung",position:"Forward",goals:5,assists:0,apps:6},
 {number:9,name:"Boto",position:"Forward",goals:0,assists:0,apps:2},
 {number:25,name:"Thin Myat Kaung",position:"Forward",goals:1,assists:0,apps:2},
 {number:30,name:"Ye Ko",position:"Forward",goals:0,assists:0,apps:2},
 {number:77,name:"Zaw Myo Tun",position:"Forward",goals:0,assists:0,apps:5}
];

let matches = [
 {date:"Wed, Jul 29",home:"Chin Pin",away:"Ye Yo",hs:2,as:2,status:"draw"},
 {date:"Fri, Jul 31",home:"NGA FC",away:"Chin Pin",hs:2,as:5,status:"win"},
 {date:"Sat, Aug 8",home:"Myot thit",away:"Chin Pin",hs:0,as:2,status:"win"},
 {date:"Sat, Aug 15",home:"Chin Pin",away:"All Star",hs:4,as:0,status:"win"},
 {date:"Sun, Aug 22",home:"Taung Kone",away:"Chin Pin",hs:0,as:0,status:"draw"},
 {date:"Tue, Aug 24",home:"All Star",away:"Chin Pin",hs:1,as:0,status:"loss"}
];

const firstLineup = [
 {n:11,name:"Tin Myo Aung",x:23,y:16},{n:10,name:"Nan Wai Phyoe",x:51,y:10},{n:77,name:"Zaw Myo Tun",x:78,y:16},
 {n:14,name:"Phoe Shoine",x:17,y:39},{n:8,name:"Zin Nyi Aung",x:50,y:34},{n:16,name:"Nyein Aye",x:83,y:39},
 {n:7,name:"Thet Naing",x:50,y:49},
 {n:6,name:"Ye Naing Tun",x:24,y:70},{n:26,name:"Ye Lwin Oo",x:50,y:70},{n:126,name:"Ram Bo",x:78,y:70},
 {n:1,name:"ArKar Naing",x:50,y:91,keeper:true}
];
const allLineup = [
 {n:11,name:"Tin Myo Aung",x:12,y:12},{n:25,name:"Thin Myat Kaung",x:27,y:16},{n:10,name:"Nan Wai Phyoe",x:44,y:9},{n:9,name:"Boto",x:57,y:12},{n:30,name:"Ye Ko",x:75,y:16},{n:77,name:"Zaw Myo Tun",x:90,y:12},
 {n:19,name:"Wai Yan Phyoe",x:37,y:30},{n:8,name:"Zin Nyi Aung",x:50,y:35},{n:17,name:"Zaw Phyo Tun",x:63,y:30},
 {n:14,name:"Phoe Shoine",x:8,y:48},{n:47,name:"Zin Min Khant",x:23,y:52},{n:67,name:"Nyi Nyi Aye",x:77,y:52},{n:16,name:"Nyein Aye",x:92,y:48},
 {n:7,name:"Thet Naing",x:37,y:65},{n:69,name:"Myo Myint Myat",x:50,y:68},{n:41,name:"Nyein Si Thu",x:63,y:65},
 {n:6,name:"Ye Naing Tun",x:10,y:79},{n:3,name:"Myo Min Thant",x:24,y:84},{n:55,name:"Zin Hein Khant",x:76,y:84},{n:2,name:"Myo Khant",x:90,y:79},
 {n:13,name:"Pyae Gyi",x:38,y:89},{n:26,name:"Ye Lwin Oo",x:50,y:82},{n:126,name:"Ram Bo",x:63,y:89},{n:1,name:"ArKar Naing",x:43,y:97,keeper:true},{n:15,name:"Win Zaw Oo",x:57,y:97,keeper:true}
];

const $ = s => document.querySelector(s);
function crest(name){const initials=name.split(/\s+/).map(x=>x[0]).join("").slice(0,3).toUpperCase();return `<span class="team-badge">${initials}</span>`}
function renderMatches(){
 $("#lastMatches").innerHTML=matches.slice(-5).map(m=>{const clubHome=m.home==="Chin Pin";const scoreClass=m.status;const opp=clubHome?m.away:m.home;const score=clubHome?`${m.hs} - ${m.as}`:`${m.as} - ${m.hs}`;return `<div class="last-item"><div class="score ${scoreClass}">${score}</div><div class="opponent-crest">${opp.slice(0,3).toUpperCase()}</div><div class="opponent-name">${opp}</div></div>`}).join("");
 $("#matchList").innerHTML=[...matches].reverse().map(m=>`<div class="match-row"><div class="match-date">${m.date}</div><div class="team">${m.home==="Chin Pin"?'<span class="team-badge">CP</span>':crest(m.home)}<span>${m.home}</span></div><div class="match-score ${m.status}">${m.hs} - ${m.as}</div><div class="team right"><span>${m.away}</span>${m.away==="Chin Pin"?'<span class="team-badge">CP</span>':crest(m.away)}</div></div>`).join("");
 const wins=matches.filter(m=>m.status==="win").length,draws=matches.filter(m=>m.status==="draw").length,losses=matches.filter(m=>m.status==="loss").length,total=matches.length;
 $("#playedCount").textContent=total;$("#wins").textContent=wins;$("#draws").textContent=draws;$("#losses").textContent=losses;
 $("#winsBar").style.width=`${wins/total*100}%`;$("#drawsBar").style.width=`${draws/total*100}%`;$("#lossesBar").style.width=`${losses/total*100}%`;
}
function renderPlayers(){
 const groups=["Goalkeeper","Defender","Midfielder","Forward"];
 $("#squadGroups").innerHTML=groups.map(g=>`<div class="squad-group"><h2>${g==="Goalkeeper"?"Keepers":g+"s"}</h2><div class="player-grid">${players.filter(p=>p.position===g).map(p=>`<div class="player-line"><b>${p.number}</b><span>${p.name}</span></div>`).join("")}</div></div>`).join("");
 const top=[...players].sort((a,b)=>b.goals-a.goals).filter(p=>p.goals>0).slice(0,3);
 $("#topPerformers").innerHTML=top.map(p=>`<div class="performer"><div class="number">${p.number}</div><div class="name">${p.name.toUpperCase()}</div><div class="goals">${p.goals}<br>Goals</div></div>`).join("");
 $("#scorerList").innerHTML=[...players].filter(p=>p.goals>0).sort((a,b)=>b.goals-a.goals).map(p=>`<div class="scorer-row"><span>#${p.number} &nbsp; ${p.name}</span><strong>${p.goals}</strong></div>`).join("");
 $("#statsTable").innerHTML=[...players].sort((a,b)=>b.goals-a.goals).map(p=>`<tr><td>#${p.number} ${p.name}</td><td>${p.apps}</td><td>${p.goals}</td><td>${p.assists}</td></tr>`).join("");
}
function renderLineup(which="first"){
 const data=which==="all"?allLineup:firstLineup;
 $("#pitch").innerHTML=data.map(p=>`<div class="pitch-player ${p.keeper?"keeper":""}" style="left:${p.x}%;top:${p.y}%"><b>${p.n}</b><small>${p.name.toUpperCase()}</small></div>`).join("");
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));btn.classList.add("active");$("#"+btn.dataset.tab).classList.add("active")}));
document.querySelectorAll(".switch").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".switch").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderLineup(btn.dataset.lineup)}));
renderMatches();renderPlayers();renderLineup();

// Supabase connection is optional for the visual demo. Live CRUD/admin is enabled
// after configuring config.js and running supabase/schema.sql.
(async function connectSupabase(){
 const cfg=window.SUPABASE_CONFIG||{};
 if(!cfg.url||!cfg.anonKey){$("#connectionStatus").textContent="Demo data · Supabase not connected";return}
 try{
   const {createClient}=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
   const supabase=createClient(cfg.url,cfg.anonKey);
   const [playerResult, matchResult]=await Promise.all([
     supabase.from("players").select("*").order("number"),
     supabase.from("matches").select("*").order("id")
   ]);
   if(playerResult.error) throw playerResult.error;
   if(matchResult.error) throw matchResult.error;
   if(playerResult.data?.length) players=playerResult.data;
   if(matchResult.data?.length) matches=matchResult.data.map(m=>({
     date:m.match_date, home:m.home_team, away:m.away_team,
     hs:m.home_score, as:m.away_score, status:m.status
   }));
   renderMatches(); renderPlayers(); renderLineup();
   $("#connectionStatus").textContent="Supabase connected";
 }catch(e){$("#connectionStatus").textContent="Supabase setup required";console.error(e)}
})();
import React,{useMemo,useState} from 'react';

const spaces=[
 {id:'acheteur',label:'Acheteur',icon:'🔎',desc:'Rechercher, visiter et suivre vos acquisitions',modules:['Mes recherches','Mes favoris','Demandes de visite','Mes dossiers','Mes conversations','Mes notifications']},
 {id:'vendeur',label:'Vendeur',icon:'🏡',desc:'Gérer vos biens, contacts et ventes',modules:['Mes annonces','Demandes reçues','Visites à organiser','Dossiers de vente','Mes conversations','Commissions']},
 {id:'professionnel',label:'Professionnel',icon:'👷',desc:'Présenter vos services et répondre aux opportunités',modules:['Mon profil professionnel','Mes services','Appels d’offres','Demandes de devis','Mes propositions','Partenariats et financements']},
 {id:'representant',label:'Représentant',icon:'📍',desc:'Suivre les missions et visites sur votre secteur',modules:['Ma candidature','Ma zone d’intervention','Missions attribuées','Comptes rendus de visite','Mes dossiers']},
 {id:'moderateur',label:'Modération',icon:'🛡️',desc:'Contrôler les contenus et traiter les signalements',modules:['Annonces à examiner','Signalements','Demandes de correction','Contenus suspendus','Dossiers transmis']},
 {id:'administration',label:'Administration',icon:'⚙️',desc:'Piloter la plateforme et les équipes',modules:['Tableau de bord','Utilisateurs et rôles','Annonces et catégories','Vérifications KYC','Dossiers et visites','Messages et groupes','Commissions et paiements','Publicités','Représentants','Journal des actions']}
];
const common=['Messagerie','Notifications','Centre d’aide'];
const categories=['Parcelles','Immobilier','Chantiers','Travaux & services','Matériaux','Professionnels'];
export default function StructurePanel({user}){
 const [space,setSpace]=useState('acheteur'),[module,setModule]=useState(''),[query,setQuery]=useState('');
 const active=spaces.find(x=>x.id===space)||spaces[0];
 const visible=useMemo(()=>active.modules.filter(x=>x.toLowerCase().includes(query.toLowerCase())),[active,query]);
 return <section style={{margin:'28px auto',padding:22,border:'1px solid #dce5dc',borderRadius:18,background:'#fff',boxShadow:'0 12px 34px rgba(20,50,30,.06)'}}>
  <div style={{display:'flex',justifyContent:'space-between',gap:16,flexWrap:'wrap',alignItems:'center'}}>
   <div><span className="eyebrow dark">VOTRE ESPACE MON CHANTIER</span><h2 style={{margin:'7px 0',color:'#173b2b'}}>Tous vos services, au même endroit</h2><p style={{margin:0,color:'#647267'}}>Choisissez un espace pour découvrir son organisation. Les écrans sont en cours de construction.</p></div>
   <span style={{background:'#edf4ec',color:'#245438',padding:'8px 12px',borderRadius:30,fontSize:12,fontWeight:700}}>APERÇU DES ESPACES</span>
  </div>
  <div style={{display:'flex',gap:8,overflowX:'auto',padding:'18px 0 12px'}}>
   {spaces.map(s=><button key={s.id} onClick={()=>{setSpace(s.id);setModule('')}} style={{whiteSpace:'nowrap',border:space===s.id?'1px solid #174b36':'1px solid #e1e8e1',background:space===s.id?'#174b36':'#f8faf7',color:space===s.id?'#fff':'#31463a',borderRadius:10,padding:'10px 13px',fontWeight:700,cursor:'pointer'}}>{s.icon} {s.label}</button>)}
  </div>
  <div style={{background:'#f5f8f3',borderRadius:14,padding:18}}>
   <div style={{display:'flex',gap:12,alignItems:'center'}}><span style={{fontSize:30}}>{active.icon}</span><div><h3 style={{margin:0,color:'#173b2b'}}>{active.label}</h3><p style={{margin:'4px 0 0',color:'#657368',fontSize:13}}>{active.desc}</p></div></div>
   <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un module dans cet espace…" style={{margin:'16px 0',width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #dce5dc',borderRadius:9,background:'#fff'}}/>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:10}}>
    {visible.map((m,i)=><button key={m} onClick={()=>setModule(m)} style={{textAlign:'left',padding:14,borderRadius:11,border:module===m?'1px solid #174b36':'1px solid #e0e8df',background:module===m?'#eaf2e9':'#fff',cursor:'pointer',color:'#253c2d'}}><span style={{fontSize:11,color:'#7a897c'}}>MODULE {String(i+1).padStart(2,'0')}</span><strong style={{display:'block',marginTop:5}}>{m}</strong><span style={{display:'block',fontSize:11,color:'#718075',marginTop:6}}>Ouvrir l’aperçu →</span></button>)}
   </div>
   {module&&<div style={{marginTop:14,padding:16,background:'#fff',border:'1px solid #dce5dc',borderRadius:11}}><strong>{module}</strong><p style={{margin:'6px 0',fontSize:13,color:'#647267'}}>Cet écran sera relié aux données et aux autorisations MON CHANTIER après validation de la structure et déploiement des règles propres au projet.</p><button onClick={()=>setModule('')} style={{border:0,background:'transparent',color:'#174b36',fontWeight:700,cursor:'pointer'}}>Fermer l’aperçu</button></div>}
  </div>
  <div style={{marginTop:18}}><strong style={{fontSize:13,color:'#425649'}}>Catégories de la plateforme</strong><div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:9}}>{categories.map(c=><span key={c} style={{fontSize:12,padding:'7px 10px',background:'#f0f4ef',borderRadius:20,color:'#43594a'}}>{c}</span>)}</div></div>
  <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:14}}>{common.map(c=><span key={c} style={{fontSize:12,color:'#647267'}}>✓ {c}</span>)}</div>
 </section>;
}

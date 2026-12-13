import React from "react";
import { LISTING_FIELD_GROUPS } from "./listing-field-schema";
export default function ListingFields({category,values={},onChange}) {
 const group=LISTING_FIELD_GROUPS[category]; if(!group)return null;
 const set=(key,value)=>onChange({...values,[key]:value});
 return <section className="listing-fields"><h3>{group.title}</h3><p className="formnote">Renseignez les caractéristiques et cochez toutes les options applicables.</p><div className="listing-fields-grid">{group.fields.map(([key,label,type,options])=><div className="listing-field" key={key}><label>{label}{type==="checks"?<div className="listing-checks">{options.map(option=><label className="listing-check" key={option}><input type="checkbox" checked={(values[key]||[]).includes(option)} onChange={e=>set(key,e.target.checked?[...(values[key]||[]),option]:(values[key]||[]).filter(x=>x!==option))}/><span>{option}</span></label>)}</div>:type==="select"?<select value={values[key]||""} onChange={e=>set(key,e.target.value)}><option value="">Sélectionner</option>{options.map(x=><option key={x}>{x}</option>)}</select>:<input type={type==="number"?"number":"text"} min={type==="number"?"0":undefined} value={values[key]||""} onChange={e=>set(key,e.target.value)} placeholder="À renseigner"/>}</label></div>)}</div></section>;
}

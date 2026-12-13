import React from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { LISTING_FIELD_GROUPS } from './listing-field-schema';
export default function ListingFields({category,values={},onChange,styles}) {
 const group=LISTING_FIELD_GROUPS[category];if(!group)return null;
 const set=(key,value)=>onChange({...values,[key]:value});
 return <View style={{gap:10,marginVertical:10}}><Text style={styles.formTitle}>{group.title}</Text><Text style={styles.notice}>Renseignez les caractéristiques et cochez toutes les options applicables.</Text>{group.fields.map(([key,label,type,options])=><View key={key} style={{gap:7}}><Text style={styles.city}>{label}</Text>{type==='checks'?<View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>{options.map(option=>{const checked=(values[key]||[]).includes(option);return <Pressable key={option} onPress={()=>set(key,checked?(values[key]||[]).filter(x=>x!==option):[...(values[key]||[]),option])} style={[styles.chip,checked&&styles.selected]}><Text style={styles.chipText}>{checked?'☑':'□'} {option}</Text></Pressable>;})}</View>:type==='select'?<View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>{options.map(option=><Pressable key={option} onPress={()=>set(key,option)} style={[styles.chip,values[key]===option&&styles.selected]}><Text style={styles.chipText}>{values[key]===option?'●':'○'} {option}</Text></Pressable>)}</View>:<TextInput keyboardType={type==='number'?'numeric':'default'} style={styles.input} placeholder={label} value={values[key]||''} onChangeText={v=>set(key,v)}/>}</View>)}</View>;
}

import { useState } from 'react'
import './App.css'

function App() {
  const[country,setCountry]=useState("");
  const[state,setState]=useState("");
  const[district,setDistrict]=useState("");
  
  const countries=["India","USA","Canada","Australia","Japan"] ;
  const states={
    India:["TamilNadu","Kerala","AndraPradesh","Karnataka","Delhi"],
    USA:["California","Texas","Florida","NewYork","Illinois"],
    Canada:["Alberta","BritishColumbia","Manitoba","Ontario","Quebec"],
    Australia:["New South","Queensland","SouthAustralia","Victoria","Western Australia"],
    Japan:["Hokkaido", "Tohoku","Kanto","Chubu","Kansai"],
  };
   const districts={
    TamilNadu:["Chennai","Coimbatore","Tirupur","Erode","Salem"],
    Kerala:["Thiruvananthapuram","Kollam","Ernakulam","Kozhikode","Kasaragod"],
    AndraPradesh:["Anantapur","Chittoor","Guntur","Visakhapatnam","Kurnool"],
    Karanataka:["Bangalore","Mysore","Hassan","Chikkamagalur","Chitradurga"],
    Delhi:["NorthDelhi","North West Delhi","East Delhi","South Delhi","Central Delhi"],
   
    California:["Los Angeles","San Diego","Fresno","Sacramento City","San Francisco"],
    Texas:["Houston","Dallas","Austin","Fort Worth","Cypres-Fairbanks"],
    Florida:["Miami-Dade","Broward","Orange","Hillsborough","Duval"],
    NewYork:["Rochester","Yonkers" ,"Syracuse","Buffalo" ,"New York City"],
    Illinois:["Chicago","Aurora","Rockford","Naperville","Peoria"],
    
    Alberta:["Calgary","Edmonton","Red Deer","Lethbridge","Fort McMurray"],
    BritishColumbia:["Vancouver", "Victoria","Surrey","Burnaby","Kelowna"],
    Manitoba:["Winnipeg", "Brandon", "Steinbach"," Thompson","Portage la Prairie"],
    Ontario:["Toronto", "Ottawa", "Mississauga", "Hamilton","Kitchener"],
    Quebec:["Montreal"," Quebec City", "Laval","Gatineau","Sherbrooke"],

    NewSouthWales:["Sydney","Newcastle","Wollongong","Central Coast","Coffs Harbour"],
    Queensland:["Brisbane","Gold Coast","Sunshine Coast","Cairns","Townsville"],
    SouthAustralia:["Adelaide","Mount Gambier","Whyalla","Port Lincoln","Gawler"],
    Victoria:["Melbourne","Geelong","Ballarat","Bendigo","Shepparton"],
    WesternAustralia:["Perth","Mandurah","Bunbury","Geraldton","Albany"],
 
    Hokkaido:["Sapporo","Otaru","Asahikawa","Hakodate","Obihiro"],
    Tohoku:["Aomori","Akita","Yamagata","Miyagi","Fukushima"],
    Kanto:["Tokyo","Kanagawa","Chiba","Saitama","Ibaraki"],
    Chubu:["Nagoya","Shizuoka","Niigata","Toyama","Ishikawa"],
    Kansai:["Osaka","Kyoto","Hyogo","Nara","Wakayama"],

   };
   return (
    <div className="empty-container">
      <label for="country">  Country        </label>
      <select onChange={(e)=>{
        setCountry(e.target.value)
        setState("");
        setDistrict("");
        }}>

          <option value=""></option>
        {countries.map((country) => (
          <option key={country} value={country}>{country}</option>
        ))}
        </select>
        
        <label for="state">State</label>
        <select onChange={(e) =>{ 
          setState(e.target.value)
          setDistrict("")
        }}
           >
        <option value=""></option>
        {country && states[country].map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
        </select>

        <label for="district">District</label>
        <select onChange={(e) => setDistrict(e.target.value)} disabled={!state}>
        <option value=""></option>
        {state && districts[state].map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
        </select>
      
    </div>
    
  );
};

export default App

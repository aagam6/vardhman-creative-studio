import {updhanWhatsAppHelp} from '@/lib/updhanWhatsAppHelp';
import UpdhanBrochure from '@/components/UpdhanBrochure';
import {updhanStillSrcSet} from '@/lib/updhanVideoStills';
import React from 'react';
import UpdhanSeoHead from '@/components/UpdhanSeoHead';
import {Link} from 'react-router-dom';
import UpdhanRegistration from '@/components/UpdhanRegistration';
import UpdhanMeasurement,{trackUpdhanClick} from '@/components/UpdhanMeasurement';
import {UpdhanLanguageProvider,UpdhanLanguageButtons,useUpdhanLanguage,localizeUpdhanTree} from '@/components/UpdhanLanguage';
import './UpdhanDesign.css';
import './UpdhanPaperForm.css';

export default function UpdhanRegistrationPage(){return <UpdhanLanguageProvider><RegistrationContent /></UpdhanLanguageProvider>;}
function RegistrationContent(){
 const {language}=useUpdhanLanguage();
 return localizeUpdhanTree(<div className="vp-page vp-form-page" lang={language} onClickCapture={trackUpdhanClick}>
  <UpdhanSeoHead registration/>
  <a className="vp-skip" href="#application">मुख्य जानकारी पर जाएँ</a>
  <div className="vp-utility"><div className="vp-topline"><span>॥ श्री वीतरागाय नमः ॥</span><span>अचलगढ़ · राजस्थान · 2027</span></div><UpdhanLanguageButtons/></div>
  <header className="vp-header"><Link className="vp-brand" to="/vijaypataka-updhan-mahotsav"><span>विजयपताका<small>उपधान महोत्सव · 2027</small></span></Link><Link data-updhan-track="back_programme" className="vp-back-link" to="/vijaypataka-updhan-mahotsav">कार्यक्रम की जानकारी</Link></header>
  <main id="application" className="vp-application-layout">
   <section className="vp-paper-intro"><div className="vp-paper-copy"><p className="vp-kicker">विजयपताका · उपधान महोत्सव 2027</p><h1>{language==='en'?'Your spiritual journey begins here':language==='gu'?'સાધનાની યાત્રાનું પ્રથમ પગલું':'साधना की यात्रा का पहला कदम'}</h1><p className="vp-paper-location">अचलगढ़, राजस्थान</p><dl className="vp-paper-dates"><div><dt>{language==='en'?'First entry':language==='gu'?'પ્રથમ પ્રવેશ':'प्रथम प्रवेश'}</dt><dd>{language==='en'?'25 April 2027':language==='gu'?'૨૫ એપ્રિલ ૨૦૨૭':'25 अप्रैल 2027'}<small>{language==='en'?'Sunday':language==='gu'?'રવિવાર':'रविवार'}</small></dd></div><div><dt>{language==='en'?'Malaropan':language==='gu'?'માલારોપણ':'मालारोपण'}</dt><dd>{language==='en'?'12 June 2027':language==='gu'?'૧૨ જૂન ૨૦૨૭':'12 जून 2027'}<small>{language==='en'?'Saturday':language==='gu'?'શનિવાર':'शनिवार'}</small></dd></div></dl><a data-updhan-track="form_anchor" className="vp-btn" href="#registration-sheet">{language==='en'?'Start application':language==='gu'?'અરજી શરૂ કરો':'फॉर्म भरना शुरू करें'}<span aria-hidden="true">↗</span></a><p className="vp-paper-help">{language==='en'?'Keep your photo and contact details ready.':language==='gu'?'તમારો ફોટો અને સંપર્કની વિગતો તૈયાર રાખો.':'अपना फोटो और संपर्क की जानकारी तैयार रखें।'}</p><details className="vp-form-before"><summary>भरने से पहले</summary><ul><li>{language==='en'?'Keep a JPG, PNG or WEBP photo ready (up to 12 MB); it will be resized before upload.':language==='gu'?'JPG, PNG કે WEBP ફોટો તૈયાર રાખો (12 MB સુધી); મોકલતાં પહેલાં આપમેળે નાનો થશે.':'अपना JPG, PNG या WEBP फोटो तैयार रखें (12 MB तक); भेजने से पहले अपने-आप छोटा होगा।'}</li><li>मोबाइल नंबर और पता तैयार रखें।</li><li>रिफ्रेश करने पर बिना भेजी जानकारी मिट जाएगी।</li></ul><p>आवेदन प्राप्त होना प्रवेश की स्वीकृति नहीं है।</p></details><a className="vp-btn vp-whatsapp-help" data-updhan-track="contact_whatsapp" href={updhanWhatsAppHelp(language)}>{language === "gu" ? "WhatsApp સહાય" : language === "en" ? "WhatsApp Help" : "WhatsApp सहायता"}</a></div><figure><img src="/assets/updhan-video/aerial-03m45s.webp" srcSet={updhanStillSrcSet("/assets/updhan-video/aerial-03m45s.webp")} sizes="(max-width: 760px) 88vw, 29vw" alt={language==='en'?'Achalgarh among the hills':language==='gu'?'પહાડીઓ વચ્ચે અચલગઢ':'पहाड़ियों के बीच अचलगढ़'} width="1920" height="1080"/><figcaption>{language==='en'?'Achalgarh, Rajasthan':language==='gu'?'અચલગઢ, રાજસ્થાન':'अचलगढ़, राजस्थान'}</figcaption></figure></section>
   <UpdhanBrochure />
   <div id="registration-sheet"><UpdhanRegistration/></div>
  </main>
  <UpdhanMeasurement/>
  <footer className="vp-footer"><Link to="/vijaypataka-updhan-mahotsav">कार्यक्रम की जानकारी पर वापस जाएँ</Link><p>Vardhman Creative Studio</p></footer>
 </div>,language);
}

import React from 'react';
import './UpdhanBrochure.css';
import {useUpdhanLanguage} from './UpdhanLanguage';

const contacts = [
  ['अमदावाद', [['विधानभाई','91047 80082'], ['डॉ. मंथनभाई','94272 52655'], ['भाविनभाई','98249 12811']]],
  ['मुंबई', [['संकेतभाई','99875 15583']]],
  ['उंझा', [['चारित्रभाई','97370 77576']]],
  ['सूरत', [['रोनकभाई','82004 32251'], ['कैरवभाई','93131 53795']]],
  ['राजकोट', [['विशालभाई','94269 13642'], ['सिद्धार्थभाई','94282 53025'], ['आशिषभाई','97277 14008']]],
  ['जामनगर', [['जीगरभाई','70433 48538'], ['धन्यभाई','90549 08996']]],
  ['इन्दौर', [['आनंदजी मरडीया','98260 99981'], ['राहुलजी कटारीया','98262 59625'], ['हेमंतजी दोशी','80854 55669']]],
  ['राजगढ', [['अचिव','83198 67759']]],
];

const copy = {
  hi: ['प्रवेशपत्र और बुकिंग की जानकारी', 'प्रवेशपत्र जमा करने की अंतिम तारीख', '20 फ़रवरी 2027', '₹1,000 वापसी योग्य बुकिंग राशि', 'ऑनलाइन और प्रिंट, दोनों तरह के आवेदकों को प्रवेश की स्वीकृति मिलने के बाद यह राशि जमा करनी होगी।', 'प्रवेशपत्र PDF डाउनलोड करें', 'प्रवेशपत्र लेने और जमा करने के लिए शहरवार संपर्क'],
  gu: ['પ્રવેશપત્ર અને બુકિંગની માહિતી', 'પ્રવેશપત્ર જમા કરવાની છેલ્લી તારીખ', '20 ફેબ્રુઆરી 2027', '₹1,000 પરત મળવાપાત્ર બુકિંગ રકમ', 'ઑનલાઇન અને પ્રિન્ટ ફોર્મ ભરનાર બંનેએ પ્રવેશની મંજૂરી મળ્યા પછી આ રકમ જમા કરાવવાની છે.', 'પ્રવેશપત્ર PDF ડાઉનલોડ કરો', 'પ્રવેશપત્ર લેવા અને જમા કરવા માટે શહેરવાર સંપર્ક'],
  en: ['Application and booking information', 'Application form submission deadline', '20 February 2027', '₹1,000 refundable booking deposit', 'Both online and paper applicants must pay this deposit after their admission is approved.', 'Download the application PDF', 'City contacts for collecting and submitting the application form'],
};

export default function UpdhanBrochure({showContacts = false}) {
  const {language} = useUpdhanLanguage();
  const [heading, deadline, date, deposit, terms, download, contactHeading] = copy[language];
  return <section className="vp-brochure vp-section" lang={language}>
    <h2>{heading}</h2>
    <div className="vp-brochure-summary">
    <div className="vp-booking-note"><strong>{deposit}</strong><p>{terms}</p></div>
    <div className="vp-brochure-deadline">
    <dl>
      <div><dt>{deadline}</dt><dd><time dateTime="2027-02-20">{date}</time></dd></div>
    </dl>
    <a className="vp-btn vp-btn-outline" href="/vijaypataka-updhan-2027-brochure.pdf" download>{download}</a>
    </div>
    </div>
    {showContacts && <details>
      <summary>{contactHeading}</summary>
      <div className="vp-brochure-contacts" lang="hi">
        {contacts.map(([city, people]) => <div key={city}>
          <h3>{city}</h3>
          <ul>{people.map(([name, number]) => <li key={number}><span>{name}</span> <a href={'tel:+91' + number.replace(' ', '')}>{number}</a></li>)}</ul>
        </div>)}
      </div>
    </details>}
  </section>;
}

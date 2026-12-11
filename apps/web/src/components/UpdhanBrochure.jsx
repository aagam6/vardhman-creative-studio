import React from 'react';
import './UpdhanBrochure.css';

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

export default function UpdhanBrochure({showContacts = false}) {
  return <section className="vp-brochure vp-section" lang="hi">
    <h2>प्रवेशपत्र और बुकिंग की जानकारी</h2>
    <dl>
      <div><dt>प्रवेशपत्र जमा करने की अंतिम तारीख</dt><dd><time dateTime="2027-02-20">20 फ़रवरी 2027</time></dd></div>
      <div><dt>स्वीकृति के बाद बुकिंग राशि</dt><dd>₹1,000</dd></div>
    </dl>
    <a className="vp-btn vp-btn-outline" href="/vijaypataka-updhan-2027-brochure.pdf" download>प्रवेशपत्र PDF डाउनलोड करें</a>
    {showContacts && <details>
      <summary>प्रवेशपत्र लेने और जमा करने के लिए शहरवार संपर्क</summary>
      <div className="vp-brochure-contacts">
        {contacts.map(([city, people]) => <div key={city}>
          <h3>{city}</h3>
          <ul>{people.map(([name, number]) => <li key={number}><span>{name}</span> <a href={'tel:+91' + number.replace(' ', '')}>{number}</a></li>)}</ul>
        </div>)}
      </div>
    </details>}
  </section>;
}

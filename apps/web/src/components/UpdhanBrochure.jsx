import React from 'react';
import './UpdhanBrochure.css';
import {useUpdhanLanguage} from './UpdhanLanguage';

const copy = {
  hi: ['आवेदन और बुकिंग', 'बुकिंग राशि', 'वापस की जाएगी', 'ऑनलाइन और कागज़ी आवेदन, दोनों के लिए प्रवेश की मंज़ूरी मिलने के बाद राशि जमा करें।', 'आवेदन जमा करने की अंतिम तारीख', '20 फ़रवरी 2027', 'प्रवेशपत्र PDF डाउनलोड करें'],
  gu: ['અરજી અને બુકિંગ', 'બુકિંગ રકમ', 'પરત મળશે', 'ઑનલાઇન અને કાગળની અરજી, બંને માટે પ્રવેશની મંજૂરી મળ્યા પછી રકમ જમા કરો.', 'અરજી જમા કરવાની છેલ્લી તારીખ', '20 ફેબ્રુઆરી 2027', 'પ્રવેશપત્ર PDF ડાઉનલોડ કરો'],
  en: ['Application and booking', 'Booking deposit', 'Refundable', 'For both online and paper applications, pay the deposit after your admission is approved.', 'Application deadline', '20 February 2027', 'Download the application PDF'],
};

export default function UpdhanBrochure() {
  const {language} = useUpdhanLanguage();
  const [heading, deposit, refundable, terms, deadline, date, download] = copy[language];
  const admission = {hi:'प्रवेश शुल्क: ₹0। प्रवेश आयोजक की मंज़ूरी से होगा।',gu:'પ્રવેશ ફી: ₹0. પ્રવેશ આયોજકની મંજૂરીથી મળશે.',en:'Admission fee: ₹0. Admission is subject to organizer approval.'}[language];
  return <section className="vp-brochure vp-section" lang={language}>
    <h2>{heading}</h2>
    <p>{admission}</p>
    <div className="vp-brochure-summary">
      <div className="vp-booking-note">
        <h3>{deposit}</h3>
        <div className="vp-brochure-value"><strong>₹1,000</strong><span>{refundable}</span></div>
        <p>{terms}</p>
      </div>
      <div className="vp-brochure-deadline">
        <h3>{deadline}</h3>
        <time className="vp-brochure-value" dateTime="2027-02-20">{date}</time>
        <a className="vp-btn vp-btn-outline" href="/vijaypataka-updhan-2027-brochure.pdf" download>{download}</a>
      </div>
    </div>
  </section>;
}

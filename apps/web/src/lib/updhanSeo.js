import { getYoutubeEmbedUrl, updhanConfig } from './updhanConfig.js';

export const updhanRegistrationSeo = {
 title: 'आवेदन फॉर्म | विजयपताका उपधान महोत्सव 2027',
 description: 'विजयपताका उपधान महोत्सव 2027 के लिए ऑनलाइन आवेदन करें। फोटो और संपर्क विवरण तैयार रखें। आवेदन की अंतिम तारीख 20 फ़रवरी 2027 है। प्रवेश आयोजक की मंज़ूरी से होगा।',
};
export const updhanVenueMapUrl='https://www.google.com/maps?cid=9450085391679345143';
export const updhanSeo={
 url:'https://vardhmancreativestudio.com/vijaypataka-updhan-mahotsav',
 title:'विजयपताका उपधान महोत्सव 2027 | अचलगढ़, राजस्थान',
 description:'25 अप्रैल–12 जून 2027 · अचलगढ़, राजस्थान। विजयपताका उपधान महोत्सव की साधना, प्रवेश तारीखें और ऑनलाइन आवेदन। आवेदन की अंतिम तारीख 20 फ़रवरी 2027। प्रवेश आयोजक की स्वीकृति से।',
 image:'https://vardhmancreativestudio.com/assets/updhan-video/updhan-share-1200x630.jpg',
 imageAlt:'Vijaypataka Updhan Mahotsav · Achalgarh, Rajasthan · 25 April–12 June 2027',
 organizer:'શ્રી પ્રહલાદ પ્લોટ જૈન યુવક મંડળ, રાજકોટ',
};
export const updhanAnswerFaqs=[
 ['उपधान कहाँ है?','अचलगढ़, राजस्थान में। प्रथम प्रवेश रविवार, 25 अप्रैल 2027 और मालारोपण शनिवार, 12 जून 2027 है।'],
 ['फॉर्म कैसे भरें?','आवेदन फॉर्म खोलें, अपनी जानकारी और फोटो जोड़ें, फिर जानकारी जाँचकर आवेदन भेजें।'],
 ['फॉर्म भरने के बाद क्या होगा?','आपको पंजीकरण नंबर मिलेगा। टीम आवेदन की समीक्षा करेगी और प्रवेश की सूचना अलग से देगी।'],
 ["प्रवेश शुल्क कितना है?", "प्रवेश शुल्क ₹0 है। प्रवेश आयोजक की मंज़ूरी से होगा। आवेदन जमा करने या पंजीकरण नंबर मिलने से प्रवेश की पुष्टि नहीं होती।"],
 ["₹1,000 की बुकिंग राशि कब जमा करनी है?", "ऑनलाइन और कागज़ी आवेदन, दोनों के लिए प्रवेश की मंज़ूरी के बाद ₹1,000 की वापसी योग्य बुकिंग राशि जमा करनी है। यह प्रवेश शुल्क से अलग है। भुगतान और वापसी की प्रक्रिया के लिए आयोजक से संपर्क करें।"],
 ["आवेदन की अंतिम तारीख क्या है?", "आवेदन जमा करने की अंतिम तारीख 20 फ़रवरी 2027 है। अपनी जानकारी और फोटो तैयार रखकर आवेदन भरें।"],
 ["महोत्सव स्थल तक कैसे पहुँचें?", "महोत्सव अचलगढ़, माउंट आबू, राजस्थान में है। नीचे दिए गए Google Maps बटन से आयोजक का दिया हुआ स्थान खोलें, फिर Directions चुनकर अपना शुरुआती स्थान भरें। यात्रा की बुकिंग से पहले प्रवेश की मंज़ूरी और पहुँचने की जानकारी आयोजक से पक्की करें।"],
 ['जानकारी के लिए किससे बात करें?','आशीषभाई उदाणी · +91 97277 14008'],
];
const officialVideoId = 'LbMGhPAhQ3s';
const officialVideoEmbed = getYoutubeEmbedUrl(updhanConfig.youtubeUrl);
const officialVideoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': updhanSeo.url + '#video',
  name: 'विजयपताका उपधान महोत्सव 2027 · महोत्सव का वीडियो',
  description: 'अचलगढ़, राजस्थान में विजयपताका उपधान महोत्सव 2027 का वीडियो।',
  thumbnailUrl: ['https://i.ytimg.com/vi/' + officialVideoId + '/hqdefault.jpg'],
  uploadDate: '2026-12-07T04:46:56-08:00',
  embedUrl: officialVideoEmbed,
};

export function updhanSchemas(){return[
 {'@context':'https://schema.org','@type':'WebPage','@id':updhanSeo.url+'#webpage',url:updhanSeo.url,name:updhanSeo.title,description:updhanSeo.description,inLanguage:['hi','gu','en'],mainEntity:{'@id':updhanSeo.url+'#event'},relatedLink:[updhanSeo.url+'/registration',updhanSeo.url+'/index.md']},
 ...(officialVideoEmbed.endsWith('/' + officialVideoId) ? [officialVideoSchema] : []),
 {'@context':'https://schema.org','@type':'Event','@id':updhanSeo.url+'#event',name:'विजयपताका – उपधान महोत्सव 2027',url:updhanSeo.url,mainEntityOfPage:{'@id':updhanSeo.url+'#webpage'},isAccessibleForFree:true,description:updhanSeo.description,startDate:'2027-04-25',endDate:'2027-06-12',eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',inLanguage:['hi','gu','en'],image:[updhanSeo.image],organizer:{'@type':'Organization',name:updhanSeo.organizer,url:updhanSeo.url+'#organizer'},offers:{'@type':'Offer',url:updhanSeo.url+'/registration',name:'Free admission subject to organizer approval',price:0,priceCurrency:'INR',description:'Online and paper applicants pay a refundable INR 1,000 booking deposit only after organizer approval. Applying or receiving a registration number does not confirm admission.'},location:{'@type':'Place',name:'अचलगढ़, राजस्थान',hasMap:updhanVenueMapUrl,address:{'@type':'PostalAddress',addressLocality:'Achalgarh',addressRegion:'Rajasthan',addressCountry:'IN'}}},
 {'@context':'https://schema.org','@type':'FAQPage','@id':updhanSeo.url+'#faq',url:updhanSeo.url+'#faq',about:{'@id':updhanSeo.url+'#event'},mainEntity:updhanAnswerFaqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
 {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Vardhman Creative Studio',item:'https://vardhmancreativestudio.com/'},{'@type':'ListItem',position:2,name:'विजयपताका उपधान महोत्सव',item:updhanSeo.url}]},
];}

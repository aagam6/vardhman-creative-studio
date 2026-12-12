import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {updhanSeo,updhanRegistrationSeo,updhanAnswerFaqs,updhanSchemas,updhanVenueMapUrl} from '../src/lib/updhanSeo.js';
import {updhanSchedule,formatProgrammeDate} from '../src/lib/updhanSchedule.js';
import {updhanConfig} from '../src/lib/updhanConfig.js';
import {categories} from '../src/lib/updhanRegistration.js';
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const brochure = 'https://vardhmancreativestudio.com/vijaypataka-updhan-2027-brochure.pdf';
const bookingHtml = `<h2>आवेदन और बुकिंग</h2><p>प्रवेश शुल्क ₹0 है। प्रवेश आयोजक की मंज़ूरी से होगा।</p><p>आवेदन जमा करने की अंतिम तारीख <time datetime="2027-02-20">20 फ़रवरी 2027</time> है। ऑनलाइन और कागज़ी आवेदन, दोनों के लिए प्रवेश की मंज़ूरी के बाद ₹1,000 की वापसी योग्य बुकिंग राशि जमा करें।</p><p><a href="${brochure}">प्रवेशपत्र PDF डाउनलोड करें</a></p>`;
const staticFallbackCss = `<style id="updhan-static-fallback-styles">
#root:has(>.updhan-static-fallback){min-height:100vh;background:#f7f5ef;color:#26332d;padding:clamp(28px,6vw,84px) 22px;font-family:Inter,"Noto Sans Devanagari",Arial,sans-serif}
#root>.updhan-static-fallback{box-sizing:border-box;max-width:920px;margin:0 auto;padding:clamp(26px,5vw,64px);background:#fffefa;border:1px solid #e5dfd2;border-radius:18px;box-shadow:0 18px 60px #27372b12;line-height:1.8;font-size:17px}
#root>.updhan-static-fallback h1{margin:0 0 18px;color:#183f34;font-family:Martel,"Noto Sans Devanagari",serif;font-size:clamp(32px,5.4vw,54px);line-height:1.25;letter-spacing:0}
#root>.updhan-static-fallback h2{margin:38px 0 10px;padding-top:18px;border-top:1px solid #e8e1d4;color:#8b5d2a;font-family:Martel,"Noto Sans Devanagari",serif;font-size:clamp(21px,3vw,28px);line-height:1.45}
#root>.updhan-static-fallback h3{margin:24px 0 5px;color:#254b3e;font-size:18px;line-height:1.5}
#root>.updhan-static-fallback p,#root>.updhan-static-fallback li{color:#4c564f}
#root>.updhan-static-fallback a{display:inline-flex;align-items:center;margin:12px 0;padding:10px 18px;border:1px solid #214e40;border-radius:8px;background:#214e40;color:#fff;text-decoration:none;font-weight:700}
#root>.updhan-static-fallback a:hover,#root>.updhan-static-fallback a:focus-visible{background:#163a30;outline:2px solid #b38a4c;outline-offset:3px}
#root>.updhan-static-fallback ul{padding-left:24px}
@media(max-width:600px){#root>.updhan-static-fallback{padding:24px 20px;border-radius:12px;font-size:16px}#root>.updhan-static-fallback h1{font-size:34px}#root>.updhan-static-fallback h2{margin-top:30px}}
</style>`;
export function updhanFactsMarkdown(){return `# Vijaypataka – Updhan Mahotsav 2027\n\n> Jain Updhan aradhana at Achalgarh, Mount Abu, Rajasthan, India. Public programme and application information.\n\n- Programme: 25 April–12 June 2027.\n- First entry: Sunday, 25 April. Second entry: Tuesday, 27 April.\n- Malaropan: Saturday, 12 June 2027.\n- Organizer: ${updhanSeo.organizer}.\n- Application deadline: 20 February 2027.\n- Admission fee: INR 0 (free); admission requires organizer approval.\n- Booking: online and paper applicants pay a refundable ₹1,000 deposit after admission approval.\n- Admission: manual organizer review. Submission and a registration number do not confirm admission.\n- Assistance: Ashishbhai Udani, +91 97277 14008.\n- Venue pin: Achalgarh Jain Temple.\n- Map: ${updhanVenueMapUrl}\n- Public programme: ${updhanSeo.url}\n- Application: ${updhanSeo.url}/registration\n- Application brochure PDF: ${brochure}\n\n## Sadhana dates\n${updhanSchedule.map((s,i)=>`- ${categories[i]}: entry ${s.start}${s.end?`; ${i===0?'Malaropan':'completion'} ${s.end}`:'; completion not announced here'}.`).join('\n')}\n\nDates use India local calendar dates. Programme video: ${updhanConfig.youtubeUrl}.\n\n## Key answers in English\n- What is this event? A Jain Updhan aradhana programme at Achalgarh, Rajasthan, from 25 April to 12 June 2027.\n- Is admission free? The admission fee is INR 0. Organizer approval is required.\n- What is the INR 1,000 amount? A separate refundable booking deposit payable only after admission approval, for both online and paper applications. Contact the organizer for payment and refund instructions.\n- Does a registration number confirm admission? No. Admission is communicated separately after organizer review.\n- When is the application deadline? 20 February 2027.\n- Where is the venue map? ${updhanVenueMapUrl} (Achalgarh Jain Temple).\n\n## Questions and answers in Hindi\n${updhanAnswerFaqs.map(([q,a])=>`### ${q}\n${a}`).join('\n\n')}\n\n## Scope\nOnly public programme facts are included. Applicant records, photographs, health information, internal IDs, admin pages and private APIs are not public content. Check the application form for live intake availability; admissions are organizer decisions.\n`;}
export function renderUpdhanPublic(html, {url,title,description}=updhanSeo){
 const {image,imageAlt,organizer}=updhanSeo;
 const body=`<article class="updhan-static-fallback" lang="hi"><h1>${escape(title)}</h1><p>25 अप्रैल — 12 जून 2027 · अचलगढ़, माउंट आबू, राजस्थान</p><p id="organizer">आयोजक: ${escape(organizer)}</p><a href="${updhanSeo.url}/registration">ऑनलाइन आवेदन</a>${bookingHtml}<section id="directions"><h2>पहुँचने का रास्ता</h2><p>अचलगढ़, माउंट आबू, राजस्थान</p><a href="https://www.google.com/maps?cid=9450085391679345143" target="_blank" rel="noopener noreferrer">Google Maps पर रास्ता देखें</a></section><h2>साधना की तारीखें</h2><ul>${updhanSchedule.map((s,i)=>`<li>${escape(categories[i])}: ${escape(formatProgrammeDate(s.start))}${s.end?' — '+escape(formatProgrammeDate(s.end)):''}</li>`).join('')}</ul>${updhanAnswerFaqs.map(([q,a])=>`<section><h2>${escape(q)}</h2><p>${escape(a)}</p></section>`).join('')}</article>`;
 const tags=`<meta name="description" content="${escape(description)}"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}/index.md"><link rel="describedby" href="${updhanSeo.url}/llms.txt"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Vardhman Creative Studio"><meta property="og:locale" content="hi_IN"><meta property="og:image" content="${image}"><meta property="og:image:secure_url" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escape(imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${escape(imageAlt)}">${updhanSchemas().map(s=>`<script type="application/ld+json">${JSON.stringify(s).replaceAll('<','\\u003c')}</script>`).join('')}`;
 return html.replace(/<html([^>]*?)lang=["'][^"']*["']/i,'<html$1lang="hi"').replace(/<title>[\s\S]*?<\/title>/i,`<title>${escape(title)}</title>`)
 .replace(/<meta\b[^>]*(?:name=["'](?:description|robots)["']|property=["']og:[^"']+["']|name=["']twitter:[^"']+["'])[^>]*>/gi,'')
 .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'')
 .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,tag=>/fbq\(|connect\.facebook\.net/.test(tag)?'':tag)
 .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi,tag=>/facebook\.com\/tr/.test(tag)?'':tag)
 .replace('</head>',staticFallbackCss+tags.replace(/<(meta|link|script)\b/g,'<$1 data-react-helmet="true"')+'</head>').replace(/<div id="root">[\s\S]*?<\/div>/,`<div id="root">${body}</div>`);
}
export function renderUpdhanRegistration(html){
 const url=updhanSeo.url+'/registration';
 const steps = [
  ['व्यक्ति', 'अपना पूरा नाम, उम्र और लिंग दर्ज करें। आवेदक की साफ तस्वीर चुनें। तस्वीर बारह मेगाबाइट तक की हो सकती है और भेजने से पहले उसका आकार अपने आप कम किया जाएगा।'],
  ['संपर्क', 'अपना पता, शहर, राज्य और पिन कोड भरें। संपर्क के लिए मोबाइल और व्हाट्सऐप नंबर तैयार रखें। सही देश कोड चुनें और नंबर दोबारा जाँचें।'],
  ['साधना', 'उपलब्ध विकल्पों में से अपनी साधना चुनें। पिछली तपस्या या परिवार में संयम से जुड़ी जानकारी हो तो भरें। स्वास्थ्य संबंधी जानकारी देना वैकल्पिक है।'],
  ['सहमति', 'जानकारी के उपयोग की सूचना पढ़ें। यदि कोई परिवार का सदस्य साथ आ रहा है तो उसका नाम देना वैकल्पिक है। साथी का नाम जोड़ने से उसका प्रवेश स्वीकृत नहीं होता।'],
  ['समीक्षा', 'आवेदन भेजने से पहले नाम, संपर्क, फोटो और साधना का विकल्प जाँचें। जानकारी गलत हो तो संबंधित चरण पर लौटकर सुधारें। आवेदन मिलने पर पंजीकरण क्रमांक संभालकर रखें।'],
 ];
 const faqs = [
  ['आवेदन के लिए क्या तैयार रखें?', 'आवेदक का फोटो, पूरा पता, पिन कोड, मोबाइल और व्हाट्सऐप नंबर तैयार रखें। फोटो जेपीजी, पीएनजी या वेबपी में हो सकता है।'],
  ['क्या आवेदन भेजने से प्रवेश निश्चित है?', 'आवेदन प्राप्त होना प्रवेश की स्वीकृति नहीं है। प्रवेश का निर्णय आयोजक आवेदन की समीक्षा के बाद करेंगे।'],
  ['फॉर्म भरने में सहायता कहाँ मिलेगी?', 'आशीषभाई उदाणी से +91 97277 14008 पर संपर्क करें।'],
 ];
 const body = `<article lang="hi"><h1>विजयपताका उपधान महोत्सव · आवेदन फॉर्म</h1>
 <p>25 अप्रैल से 12 जून 2027 · अचलगढ़, माउंट आबू, राजस्थान</p>
 <p><strong>आवेदन ≠ प्रवेश।</strong> प्रवेश की स्वीकृति मिलने के बाद ही आने की योजना बनाएँ।</p>
 ${bookingHtml}
 <h2>आवेदन कैसे भरें</h2><ol>${steps.map(([name,text])=>`<li><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
 <h2>आवेदन से जुड़े सवाल</h2>${faqs.map(([question,answer])=>`<h3>${question}</h3><p>${answer}</p>`).join('')}
 <p>सहायता: <a href="tel:+919727714008">आशीषभाई उदाणी · +91 97277 14008</a></p></article>`;
 const schemas = [
  {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  {'@context':'https://schema.org','@type':'HowTo',name:'उपधान आवेदन कैसे भरें',step:steps.map(([name,text])=>({'@type':'HowToStep',name,text}))},
 ];
 return renderUpdhanPublic(html,{...updhanRegistrationSeo,url}).replace(/<script[^>]*type="application\/ld\+json">[\s\S]*?<\/script>/g,'')
 .replace('</head>',schemas.map(schema=>`<script data-react-helmet="true" type="application/ld+json">${JSON.stringify(schema)}</script>`).join('')+'</head>')
 .replace(/<div id="root">[\s\S]*?<\/div>/,`<div id="root">${body}</div>`);
}
export async function generateUpdhanPublic(root){
 const html=await readFile(path.join(root,'index.html'),'utf8'),target=path.join(root,'vijaypataka-updhan-mahotsav');await mkdir(target,{recursive:true});await writeFile(path.join(target,'index.html'),renderUpdhanPublic(html));
 const registration=path.join(target,'registration');await mkdir(registration,{recursive:true});await writeFile(path.join(registration,'index.html'),renderUpdhanRegistration(html));
 const registrationFacts = `# Vijaypataka Updhan Mahotsav 2027 application

- [Online application](${updhanSeo.url}/registration)
- Admission fee: INR 0 (free); organizer approval is required.
- Deadline: 20 February 2027.
- Prepare a JPG, PNG or WEBP photo (up to 12 MB), address, and contact numbers.
- Review the application before submitting. Admission is decided by the organizer.
- Online and paper applicants pay a refundable ₹1,000 deposit after admission approval.
- Help: Ashishbhai Udani, +91 97277 14008.
- [Printable application](${brochure})
- [Programme facts](${updhanSeo.url}/index.md)
`;
 await writeFile(path.join(registration,'index.md'),registrationFacts);
 const facts=updhanFactsMarkdown();await Promise.all([writeFile(path.join(root,'updhan-facts.md'),facts),writeFile(path.join(target,'index.md'),facts),writeFile(path.join(target,'llms-full.txt'),facts)]);
 const index=`# Vijaypataka Updhan Mahotsav\n\n> Public programme and application information for Achalgarh, Rajasthan, 2027.\n\nBase URL: ${updhanSeo.url}/\n\nThe programme runs from 25 April to 12 June 2027. Admission fee: INR 0. A separate refundable INR 1,000 booking deposit is payable after organizer approval. Applications close on 20 February 2027.\n\n## Programme\n- [Full public context](${updhanSeo.url}/llms-full.txt): Complete public facts, schedule, fees, map and questions.\n- [Programme facts](${updhanSeo.url}/index.md): Dates, organizer, sadhana options, assistance and admission process.\n- [Venue map](${updhanVenueMapUrl}): Organizer-confirmed Achalgarh Jain Temple pin.\n- [Programme page](${updhanSeo.url}): Full public page.\n- [Apply](${updhanSeo.url}/registration): Public application form; submission does not confirm admission.\n- [Application summary](${updhanSeo.url}/registration/index.md): Deadline, photo requirements, deposit and help.\n- [Application brochure PDF](${brochure}): Official printable application and programme information.\n`;
 await writeFile(path.join(target,'llms.txt'),index);
 const llmsPath=path.join(root,'llms.txt');let base=await readFile(llmsPath,'utf8').catch(()=> '# Vardhman Creative Studio\n');
 base=base.split('\n').filter(line=>!(/\]\([^)]*(?:admin|\/api\/|preview|updhan)/i.test(line))).join('\n');if(!/^# /m.test(base))base='# Vardhman Creative Studio\n\n'+base;
 await writeFile(llmsPath,base.trim()+`\n\n## Vijaypataka Updhan Mahotsav 2027\n- [Public programme facts](${updhanSeo.url}/index.md): 25 April–12 June 2027, Achalgarh, Rajasthan.\n- [Programme index](${updhanSeo.url}/llms.txt): Public programme links and context.\n`);
 const sitemap=path.join(root,'sitemap.xml');let xml=await readFile(sitemap,'utf8');for(const url of [updhanSeo.url,updhanSeo.url+'/registration'])if(!xml.includes('<loc>'+url+'</loc>'))xml=xml.replace('</urlset>',`<url><loc>${url}</loc><lastmod>2026-12-11</lastmod></url></urlset>`);await writeFile(sitemap,xml);
}

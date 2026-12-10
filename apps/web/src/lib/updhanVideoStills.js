export const stillSource={url:'https://www.youtube.com/watch?v=oDDk3B1sink',channel:'Suresh Bhai Chennai',series:'Tirth Sparsh · Ep. 36',published:'2020-05-14'};
const frame=(name,seconds,title,alt)=>({src:`/assets/updhan-video/${name}.webp`,seconds,timestamp:`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`,width:1920,height:1080,title,alt});
export const videoStills={
 temple:frame('temple-03m48s',228,{hi:'अचलगढ़ का जिनालय',en:'The jinalay at Achalgarh',gu:'અચલગઢનું જિનાલય'},{hi:'अचलगढ़ के जिनालय का सामने से दृश्य — video frame 03:48',en:'Front view of the Achalgarh jinalay — video frame 03:48',gu:'અચલગઢના જિનાલયનો સામેથી દેખાવ — વીડિયો ફ્રેમ 03:48'}),
 darshan:frame('adinath-04m24s',264,{hi:'श्री आदिनाथ भगवान के दर्शन',en:'Darshan of Shri Adinath Bhagwan',gu:'શ્રી આદિનાથ ભગવાનનાં દર્શન'},{hi:'अचलगढ़ के श्री आदिनाथ भगवान का पूरा दर्शन — video frame 04:24',en:'Full darshan of Shri Adinath Bhagwan at Achalgarh — video frame 04:24',gu:'અચલગઢના શ્રી આદિનાથ ભગવાનનાં સંપૂર્ણ દર્શન — વીડિયો ફ્રેમ 04:24'}),
 aerial:frame('aerial-03m45s',225,{hi:'पहाड़ियों के बीच अचलगढ़',en:'Achalgarh among the hills',gu:'પહાડીઓ વચ્ચે અચલગઢ'},{hi:'पहाड़ियों में स्थित तीर्थ परिसर का हवाई दृश्य — video frame 03:45',en:'Aerial view of the tirth complex in the hills — video frame 03:45',gu:'પહાડીઓમાં આવેલા તીર્થ પરિસરનો હવાઈ દેખાવ — વીડિયો ફ્રેમ 03:45'}),
 pillars:frame('pillars-03m52s',232,{hi:'संगमरमर की नक्काशी',en:'Carved marble details',gu:'સંગમરમરની કોતરણી'},{hi:'जिनालय के नक्काशीदार स्तंभ और प्रवेश का दृश्य — video frame 03:52',en:'Carved pillars and entrance of the jinalay — video frame 03:52',gu:'જિનાલયના કોતરણીવાળા સ્તંભો અને પ્રવેશનો દેખાવ — વીડિયો ફ્રેમ 03:52'}),
 mandap:frame('mandap-05m56s',356,{hi:'मंडप के रंग और रेखाएँ',en:'Colours and detail of the mandap',gu:'મંડપના રંગો અને રેખાઓ'},{hi:'मंदिर के रंगीन मंडप और स्तंभों का दृश्य — video frame 05:56',en:'Colourful temple mandap and pillars — video frame 05:56',gu:'મંદિરના રંગીન મંડપ અને સ્તંભોનો દેખાવ — વીડિયો ફ્રેમ 05:56'}),
};

export function updhanStillSrcSet(src) {
 return [320, 480, 640, 800, 1200, 1600]
  .map(width => src.replace(/\.webp$/, `-${width}.webp`) + ` ${width}w`).join(', ');
}

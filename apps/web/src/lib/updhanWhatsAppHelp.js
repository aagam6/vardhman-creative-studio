const messages = {
  hi: 'जय जिनेन्द्र। मुझे विजयपताका उपधान महोत्सव 2027 के आवेदन के बारे में सहायता चाहिए। कृपया मार्गदर्शन करें।',
  gu: 'જય જિનેન્દ્ર. મને વિજયપતાકા ઉપધાન મહોત્સવ 2027ની અરજી વિશે મદદ જોઈએ છે. કૃપા કરીને માર્ગદર્શન આપશો.',
  en: 'Jai Jinendra. I need help with my application for Vijaypataka Updhan Mahotsav 2027. Could you please guide me?',
};

export function updhanWhatsAppHelp(language) {
  return 'https://wa.me/919727714008?text=' + encodeURIComponent(messages[language] ?? messages.hi);
}

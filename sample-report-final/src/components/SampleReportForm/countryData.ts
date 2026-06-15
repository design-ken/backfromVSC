export interface CountryCode {
  code: string;
  country: string;
  flag: string;
  minLen: number;
  maxLen: number;
  region: string;
}

export type Region = 
  | "Popular"
  | "Americas"
  | "Europe"
  | "Asia Pacific"
  | "Middle East"
  | "Africa"
  | "Caribbean"
  | "Oceania";

export const REGIONS: Region[] = [
  "Popular",
  "Americas",
  "Europe",
  "Asia Pacific",
  "Middle East",
  "Africa",
  "Caribbean",
  "Oceania",
];

export const COUNTRY_CODES: CountryCode[] = [
  // Popular
  { code: "+1", country: "United States", flag: "🇺🇸", minLen: 10, maxLen: 10, region: "Popular" },
  { code: "+1", country: "Canada", flag: "🇨🇦", minLen: 10, maxLen: 10, region: "Popular" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧", minLen: 10, maxLen: 11, region: "Popular" },
  { code: "+91", country: "India", flag: "🇮🇳", minLen: 10, maxLen: 10, region: "Popular" },
  { code: "+86", country: "China", flag: "🇨🇳", minLen: 11, maxLen: 11, region: "Popular" },
  { code: "+81", country: "Japan", flag: "🇯🇵", minLen: 10, maxLen: 11, region: "Popular" },
  { code: "+49", country: "Germany", flag: "🇩🇪", minLen: 10, maxLen: 11, region: "Popular" },
  { code: "+33", country: "France", flag: "🇫🇷", minLen: 9, maxLen: 9, region: "Popular" },
  { code: "+61", country: "Australia", flag: "🇦🇺", minLen: 9, maxLen: 9, region: "Popular" },
  { code: "+55", country: "Brazil", flag: "🇧🇷", minLen: 10, maxLen: 11, region: "Popular" },
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪", minLen: 9, maxLen: 9, region: "Popular" },
  { code: "+65", country: "Singapore", flag: "🇸🇬", minLen: 8, maxLen: 8, region: "Popular" },

  // Americas
  { code: "+54", country: "Argentina", flag: "🇦🇷", minLen: 10, maxLen: 10, region: "Americas" },
  { code: "+591", country: "Bolivia", flag: "🇧🇴", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+56", country: "Chile", flag: "🇨🇱", minLen: 9, maxLen: 9, region: "Americas" },
  { code: "+57", country: "Colombia", flag: "🇨🇴", minLen: 10, maxLen: 10, region: "Americas" },
  { code: "+506", country: "Costa Rica", flag: "🇨🇷", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+593", country: "Ecuador", flag: "🇪🇨", minLen: 9, maxLen: 9, region: "Americas" },
  { code: "+503", country: "El Salvador", flag: "🇸🇻", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+594", country: "French Guiana", flag: "🇬🇫", minLen: 9, maxLen: 9, region: "Americas" },
  { code: "+502", country: "Guatemala", flag: "🇬🇹", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+592", country: "Guyana", flag: "🇬🇾", minLen: 7, maxLen: 7, region: "Americas" },
  { code: "+504", country: "Honduras", flag: "🇭🇳", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+52", country: "Mexico", flag: "🇲🇽", minLen: 10, maxLen: 10, region: "Americas" },
  { code: "+505", country: "Nicaragua", flag: "🇳🇮", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+507", country: "Panama", flag: "🇵🇦", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+595", country: "Paraguay", flag: "🇵🇾", minLen: 9, maxLen: 9, region: "Americas" },
  { code: "+51", country: "Peru", flag: "🇵🇪", minLen: 9, maxLen: 9, region: "Americas" },
  { code: "+597", country: "Suriname", flag: "🇸🇷", minLen: 6, maxLen: 7, region: "Americas" },
  { code: "+598", country: "Uruguay", flag: "🇺🇾", minLen: 8, maxLen: 8, region: "Americas" },
  { code: "+58", country: "Venezuela", flag: "🇻🇪", minLen: 10, maxLen: 10, region: "Americas" },
  { code: "+501", country: "Belize", flag: "🇧🇿", minLen: 7, maxLen: 7, region: "Americas" },

  // Europe
  { code: "+355", country: "Albania", flag: "🇦🇱", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+376", country: "Andorra", flag: "🇦🇩", minLen: 6, maxLen: 9, region: "Europe" },
  { code: "+43", country: "Austria", flag: "🇦🇹", minLen: 10, maxLen: 11, region: "Europe" },
  { code: "+375", country: "Belarus", flag: "🇧🇾", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+32", country: "Belgium", flag: "🇧🇪", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+387", country: "Bosnia and Herzegovina", flag: "🇧🇦", minLen: 8, maxLen: 9, region: "Europe" },
  { code: "+359", country: "Bulgaria", flag: "🇧🇬", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+385", country: "Croatia", flag: "🇭🇷", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+357", country: "Cyprus", flag: "🇨🇾", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+420", country: "Czech Republic", flag: "🇨🇿", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+45", country: "Denmark", flag: "🇩🇰", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+372", country: "Estonia", flag: "🇪🇪", minLen: 7, maxLen: 8, region: "Europe" },
  { code: "+298", country: "Faroe Islands", flag: "🇫🇴", minLen: 6, maxLen: 6, region: "Europe" },
  { code: "+358", country: "Finland", flag: "🇫🇮", minLen: 9, maxLen: 10, region: "Europe" },
  { code: "+995", country: "Georgia", flag: "🇬🇪", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+350", country: "Gibraltar", flag: "🇬🇮", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+30", country: "Greece", flag: "🇬🇷", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+299", country: "Greenland", flag: "🇬🇱", minLen: 6, maxLen: 6, region: "Europe" },
  { code: "+44", country: "Guernsey", flag: "🇬🇬", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+36", country: "Hungary", flag: "🇭🇺", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+354", country: "Iceland", flag: "🇮🇸", minLen: 7, maxLen: 7, region: "Europe" },
  { code: "+353", country: "Ireland", flag: "🇮🇪", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+44", country: "Isle of Man", flag: "🇮🇲", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+39", country: "Italy", flag: "🇮🇹", minLen: 9, maxLen: 10, region: "Europe" },
  { code: "+44", country: "Jersey", flag: "🇯🇪", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+383", country: "Kosovo", flag: "🇽🇰", minLen: 8, maxLen: 9, region: "Europe" },
  { code: "+371", country: "Latvia", flag: "🇱🇻", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+423", country: "Liechtenstein", flag: "🇱🇮", minLen: 7, maxLen: 9, region: "Europe" },
  { code: "+370", country: "Lithuania", flag: "🇱🇹", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+352", country: "Luxembourg", flag: "🇱🇺", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+356", country: "Malta", flag: "🇲🇹", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+373", country: "Moldova", flag: "🇲🇩", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+377", country: "Monaco", flag: "🇲🇨", minLen: 8, maxLen: 9, region: "Europe" },
  { code: "+382", country: "Montenegro", flag: "🇲🇪", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+31", country: "Netherlands", flag: "🇳🇱", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+389", country: "North Macedonia", flag: "🇲🇰", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+47", country: "Norway", flag: "🇳🇴", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+48", country: "Poland", flag: "🇵🇱", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+351", country: "Portugal", flag: "🇵🇹", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+40", country: "Romania", flag: "🇷🇴", minLen: 9, maxLen: 10, region: "Europe" },
  { code: "+7", country: "Russia", flag: "🇷🇺", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+378", country: "San Marino", flag: "🇸🇲", minLen: 6, maxLen: 10, region: "Europe" },
  { code: "+381", country: "Serbia", flag: "🇷🇸", minLen: 9, maxLen: 10, region: "Europe" },
  { code: "+421", country: "Slovakia", flag: "🇸🇰", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+386", country: "Slovenia", flag: "🇸🇮", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+34", country: "Spain", flag: "🇪🇸", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+47", country: "Svalbard and Jan Mayen", flag: "🇸🇯", minLen: 8, maxLen: 8, region: "Europe" },
  { code: "+46", country: "Sweden", flag: "🇸🇪", minLen: 9, maxLen: 10, region: "Europe" },
  { code: "+41", country: "Switzerland", flag: "🇨🇭", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+90", country: "Turkey", flag: "🇹🇷", minLen: 10, maxLen: 10, region: "Europe" },
  { code: "+380", country: "Ukraine", flag: "🇺🇦", minLen: 9, maxLen: 9, region: "Europe" },
  { code: "+379", country: "Vatican City", flag: "🇻🇦", minLen: 10, maxLen: 10, region: "Europe" },

  // Asia Pacific
  { code: "+93", country: "Afghanistan", flag: "🇦🇫", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+374", country: "Armenia", flag: "🇦🇲", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+994", country: "Azerbaijan", flag: "🇦🇿", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+880", country: "Bangladesh", flag: "🇧🇩", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+975", country: "Bhutan", flag: "🇧🇹", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+673", country: "Brunei", flag: "🇧🇳", minLen: 7, maxLen: 7, region: "Asia Pacific" },
  { code: "+855", country: "Cambodia", flag: "🇰🇭", minLen: 8, maxLen: 9, region: "Asia Pacific" },
  { code: "+852", country: "Hong Kong", flag: "🇭🇰", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩", minLen: 9, maxLen: 12, region: "Asia Pacific" },
  { code: "+7", country: "Kazakhstan", flag: "🇰🇿", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+996", country: "Kyrgyzstan", flag: "🇰🇬", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+856", country: "Laos", flag: "🇱🇦", minLen: 8, maxLen: 10, region: "Asia Pacific" },
  { code: "+853", country: "Macau", flag: "🇲🇴", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾", minLen: 9, maxLen: 10, region: "Asia Pacific" },
  { code: "+960", country: "Maldives", flag: "🇲🇻", minLen: 7, maxLen: 7, region: "Asia Pacific" },
  { code: "+976", country: "Mongolia", flag: "🇲🇳", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+95", country: "Myanmar", flag: "🇲🇲", minLen: 8, maxLen: 10, region: "Asia Pacific" },
  { code: "+977", country: "Nepal", flag: "🇳🇵", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+850", country: "North Korea", flag: "🇰🇵", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+92", country: "Pakistan", flag: "🇵🇰", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+63", country: "Philippines", flag: "🇵🇭", minLen: 10, maxLen: 10, region: "Asia Pacific" },
  { code: "+82", country: "South Korea", flag: "🇰🇷", minLen: 9, maxLen: 11, region: "Asia Pacific" },
  { code: "+94", country: "Sri Lanka", flag: "🇱🇰", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+886", country: "Taiwan", flag: "🇹🇼", minLen: 9, maxLen: 10, region: "Asia Pacific" },
  { code: "+992", country: "Tajikistan", flag: "🇹🇯", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+66", country: "Thailand", flag: "🇹🇭", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+670", country: "Timor-Leste", flag: "🇹🇱", minLen: 7, maxLen: 8, region: "Asia Pacific" },
  { code: "+993", country: "Turkmenistan", flag: "🇹🇲", minLen: 8, maxLen: 8, region: "Asia Pacific" },
  { code: "+998", country: "Uzbekistan", flag: "🇺🇿", minLen: 9, maxLen: 9, region: "Asia Pacific" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳", minLen: 9, maxLen: 10, region: "Asia Pacific" },

  // Middle East
  { code: "+973", country: "Bahrain", flag: "🇧🇭", minLen: 8, maxLen: 8, region: "Middle East" },
  { code: "+20", country: "Egypt", flag: "🇪🇬", minLen: 10, maxLen: 10, region: "Middle East" },
  { code: "+98", country: "Iran", flag: "🇮🇷", minLen: 10, maxLen: 10, region: "Middle East" },
  { code: "+964", country: "Iraq", flag: "🇮🇶", minLen: 10, maxLen: 10, region: "Middle East" },
  { code: "+972", country: "Israel", flag: "🇮🇱", minLen: 9, maxLen: 9, region: "Middle East" },
  { code: "+962", country: "Jordan", flag: "🇯🇴", minLen: 9, maxLen: 9, region: "Middle East" },
  { code: "+965", country: "Kuwait", flag: "🇰🇼", minLen: 8, maxLen: 8, region: "Middle East" },
  { code: "+961", country: "Lebanon", flag: "🇱🇧", minLen: 7, maxLen: 8, region: "Middle East" },
  { code: "+218", country: "Libya", flag: "🇱🇾", minLen: 9, maxLen: 10, region: "Middle East" },
  { code: "+968", country: "Oman", flag: "🇴🇲", minLen: 8, maxLen: 8, region: "Middle East" },
  { code: "+970", country: "Palestine", flag: "🇵🇸", minLen: 9, maxLen: 9, region: "Middle East" },
  { code: "+974", country: "Qatar", flag: "🇶🇦", minLen: 8, maxLen: 8, region: "Middle East" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦", minLen: 9, maxLen: 9, region: "Middle East" },
  { code: "+963", country: "Syria", flag: "🇸🇾", minLen: 9, maxLen: 9, region: "Middle East" },
  { code: "+967", country: "Yemen", flag: "🇾🇪", minLen: 9, maxLen: 9, region: "Middle East" },

  // Africa
  { code: "+213", country: "Algeria", flag: "🇩🇿", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+244", country: "Angola", flag: "🇦🇴", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+229", country: "Benin", flag: "🇧🇯", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+267", country: "Botswana", flag: "🇧🇼", minLen: 7, maxLen: 8, region: "Africa" },
  { code: "+226", country: "Burkina Faso", flag: "🇧🇫", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+257", country: "Burundi", flag: "🇧🇮", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+237", country: "Cameroon", flag: "🇨🇲", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+238", country: "Cape Verde", flag: "🇨🇻", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+236", country: "Central African Republic", flag: "🇨🇫", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+235", country: "Chad", flag: "🇹🇩", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+269", country: "Comoros", flag: "🇰🇲", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+243", country: "Congo (DRC)", flag: "🇨🇩", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+242", country: "Congo (Republic)", flag: "🇨🇬", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+225", country: "Côte d'Ivoire", flag: "🇨🇮", minLen: 10, maxLen: 10, region: "Africa" },
  { code: "+253", country: "Djibouti", flag: "🇩🇯", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+240", country: "Equatorial Guinea", flag: "🇬🇶", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+291", country: "Eritrea", flag: "🇪🇷", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+268", country: "Eswatini", flag: "🇸🇿", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+251", country: "Ethiopia", flag: "🇪🇹", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+241", country: "Gabon", flag: "🇬🇦", minLen: 7, maxLen: 8, region: "Africa" },
  { code: "+220", country: "Gambia", flag: "🇬🇲", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+233", country: "Ghana", flag: "🇬🇭", minLen: 9, maxLen: 10, region: "Africa" },
  { code: "+224", country: "Guinea", flag: "🇬🇳", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+245", country: "Guinea-Bissau", flag: "🇬🇼", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+254", country: "Kenya", flag: "🇰🇪", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+266", country: "Lesotho", flag: "🇱🇸", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+231", country: "Liberia", flag: "🇱🇷", minLen: 7, maxLen: 9, region: "Africa" },
  { code: "+261", country: "Madagascar", flag: "🇲🇬", minLen: 9, maxLen: 10, region: "Africa" },
  { code: "+265", country: "Malawi", flag: "🇲🇼", minLen: 7, maxLen: 9, region: "Africa" },
  { code: "+223", country: "Mali", flag: "🇲🇱", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+222", country: "Mauritania", flag: "🇲🇷", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+230", country: "Mauritius", flag: "🇲🇺", minLen: 7, maxLen: 8, region: "Africa" },
  { code: "+262", country: "Mayotte", flag: "🇾🇹", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+212", country: "Morocco", flag: "🇲🇦", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+258", country: "Mozambique", flag: "🇲🇿", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+264", country: "Namibia", flag: "🇳🇦", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+227", country: "Niger", flag: "🇳🇪", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+234", country: "Nigeria", flag: "🇳🇬", minLen: 10, maxLen: 11, region: "Africa" },
  { code: "+262", country: "Réunion", flag: "🇷🇪", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+250", country: "Rwanda", flag: "🇷🇼", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+290", country: "Saint Helena", flag: "🇸🇭", minLen: 4, maxLen: 4, region: "Africa" },
  { code: "+239", country: "São Tomé and Príncipe", flag: "🇸🇹", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+221", country: "Senegal", flag: "🇸🇳", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+248", country: "Seychelles", flag: "🇸🇨", minLen: 7, maxLen: 7, region: "Africa" },
  { code: "+232", country: "Sierra Leone", flag: "🇸🇱", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+252", country: "Somalia", flag: "🇸🇴", minLen: 8, maxLen: 9, region: "Africa" },
  { code: "+27", country: "South Africa", flag: "🇿🇦", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+211", country: "South Sudan", flag: "🇸🇸", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+249", country: "Sudan", flag: "🇸🇩", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+255", country: "Tanzania", flag: "🇹🇿", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+228", country: "Togo", flag: "🇹🇬", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+216", country: "Tunisia", flag: "🇹🇳", minLen: 8, maxLen: 8, region: "Africa" },
  { code: "+256", country: "Uganda", flag: "🇺🇬", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+212", country: "Western Sahara", flag: "🇪🇭", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+260", country: "Zambia", flag: "🇿🇲", minLen: 9, maxLen: 9, region: "Africa" },
  { code: "+263", country: "Zimbabwe", flag: "🇿🇼", minLen: 9, maxLen: 9, region: "Africa" },

  // Caribbean
  { code: "+1684", country: "American Samoa", flag: "🇦🇸", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1264", country: "Anguilla", flag: "🇦🇮", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1268", country: "Antigua and Barbuda", flag: "🇦🇬", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+297", country: "Aruba", flag: "🇦🇼", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1242", country: "Bahamas", flag: "🇧🇸", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1246", country: "Barbados", flag: "🇧🇧", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1441", country: "Bermuda", flag: "🇧🇲", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1284", country: "British Virgin Islands", flag: "🇻🇬", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1345", country: "Cayman Islands", flag: "🇰🇾", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+53", country: "Cuba", flag: "🇨🇺", minLen: 8, maxLen: 8, region: "Caribbean" },
  { code: "+599", country: "Curaçao", flag: "🇨🇼", minLen: 7, maxLen: 8, region: "Caribbean" },
  { code: "+1767", country: "Dominica", flag: "🇩🇲", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1809", country: "Dominican Republic", flag: "🇩🇴", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1473", country: "Grenada", flag: "🇬🇩", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+590", country: "Guadeloupe", flag: "🇬🇵", minLen: 9, maxLen: 9, region: "Caribbean" },
  { code: "+1671", country: "Guam", flag: "🇬🇺", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+509", country: "Haiti", flag: "🇭🇹", minLen: 8, maxLen: 8, region: "Caribbean" },
  { code: "+1876", country: "Jamaica", flag: "🇯🇲", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+596", country: "Martinique", flag: "🇲🇶", minLen: 9, maxLen: 9, region: "Caribbean" },
  { code: "+1664", country: "Montserrat", flag: "🇲🇸", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1670", country: "Northern Mariana Islands", flag: "🇲🇵", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1787", country: "Puerto Rico", flag: "🇵🇷", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+590", country: "Saint Barthélemy", flag: "🇧🇱", minLen: 9, maxLen: 9, region: "Caribbean" },
  { code: "+1869", country: "Saint Kitts and Nevis", flag: "🇰🇳", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1758", country: "Saint Lucia", flag: "🇱🇨", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+590", country: "Saint Martin", flag: "🇲🇫", minLen: 9, maxLen: 9, region: "Caribbean" },
  { code: "+508", country: "Saint Pierre and Miquelon", flag: "🇵🇲", minLen: 6, maxLen: 6, region: "Caribbean" },
  { code: "+1784", country: "Saint Vincent and Grenadines", flag: "🇻🇨", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1721", country: "Sint Maarten", flag: "🇸🇽", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1868", country: "Trinidad and Tobago", flag: "🇹🇹", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1649", country: "Turks and Caicos Islands", flag: "🇹🇨", minLen: 7, maxLen: 7, region: "Caribbean" },
  { code: "+1340", country: "U.S. Virgin Islands", flag: "🇻🇮", minLen: 7, maxLen: 7, region: "Caribbean" },

  // Oceania
  { code: "+246", country: "British Indian Ocean Territory", flag: "🇮🇴", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+682", country: "Cook Islands", flag: "🇨🇰", minLen: 5, maxLen: 5, region: "Oceania" },
  { code: "+500", country: "Falkland Islands", flag: "🇫🇰", minLen: 5, maxLen: 5, region: "Oceania" },
  { code: "+679", country: "Fiji", flag: "🇫🇯", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+689", country: "French Polynesia", flag: "🇵🇫", minLen: 6, maxLen: 6, region: "Oceania" },
  { code: "+686", country: "Kiribati", flag: "🇰🇮", minLen: 5, maxLen: 8, region: "Oceania" },
  { code: "+692", country: "Marshall Islands", flag: "🇲🇭", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+691", country: "Micronesia", flag: "🇫🇲", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+674", country: "Nauru", flag: "🇳🇷", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+687", country: "New Caledonia", flag: "🇳🇨", minLen: 6, maxLen: 6, region: "Oceania" },
  { code: "+64", country: "New Zealand", flag: "🇳🇿", minLen: 9, maxLen: 10, region: "Oceania" },
  { code: "+683", country: "Niue", flag: "🇳🇺", minLen: 4, maxLen: 4, region: "Oceania" },
  { code: "+672", country: "Norfolk Island", flag: "🇳🇫", minLen: 6, maxLen: 6, region: "Oceania" },
  { code: "+680", country: "Palau", flag: "🇵🇼", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+675", country: "Papua New Guinea", flag: "🇵🇬", minLen: 8, maxLen: 8, region: "Oceania" },
  { code: "+685", country: "Samoa", flag: "🇼🇸", minLen: 5, maxLen: 7, region: "Oceania" },
  { code: "+677", country: "Solomon Islands", flag: "🇸🇧", minLen: 7, maxLen: 7, region: "Oceania" },
  { code: "+690", country: "Tokelau", flag: "🇹🇰", minLen: 4, maxLen: 4, region: "Oceania" },
  { code: "+676", country: "Tonga", flag: "🇹🇴", minLen: 5, maxLen: 7, region: "Oceania" },
  { code: "+688", country: "Tuvalu", flag: "🇹🇻", minLen: 5, maxLen: 6, region: "Oceania" },
  { code: "+678", country: "Vanuatu", flag: "🇻🇺", minLen: 5, maxLen: 7, region: "Oceania" },
  { code: "+681", country: "Wallis and Futuna", flag: "🇼🇫", minLen: 6, maxLen: 6, region: "Oceania" },
];

// Helper to get countries grouped by region
export const getCountriesByRegion = () => {
  const grouped: Record<Region, CountryCode[]> = {
    "Popular": [],
    "Americas": [],
    "Europe": [],
    "Asia Pacific": [],
    "Middle East": [],
    "Africa": [],
    "Caribbean": [],
    "Oceania": [],
  };

  COUNTRY_CODES.forEach((country) => {
    grouped[country.region as Region].push(country);
  });

  return grouped;
};

// Storage key for recently used countries
const RECENT_COUNTRIES_KEY = "recent_country_codes";
const MAX_RECENT_COUNTRIES = 5;

// Get recently used countries from localStorage
export const getRecentCountries = (): string[] => {
  try {
    const stored = localStorage.getItem(RECENT_COUNTRIES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Add a country to recently used
export const addRecentCountry = (countryKey: string) => {
  try {
    const recent = getRecentCountries();
    const filtered = recent.filter((c) => c !== countryKey);
    const updated = [countryKey, ...filtered].slice(0, MAX_RECENT_COUNTRIES);
    localStorage.setItem(RECENT_COUNTRIES_KEY, JSON.stringify(updated));
  } catch {
    // Silently fail if localStorage is not available
  }
};

// Get country by unique key (code + country name)
export const getCountryKey = (country: CountryCode): string => {
  return `${country.code}-${country.country}`;
};

// Find country by key
export const findCountryByKey = (key: string): CountryCode | undefined => {
  return COUNTRY_CODES.find((c) => getCountryKey(c) === key);
};

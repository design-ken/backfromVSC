import { useEffect, useState } from "react";

interface CountryInfo {
  country: string;
  countryCode: string;
  phoneCode: string;
  isLoading: boolean;
}

const COUNTRY_PHONE_CODES: Record<string, string> = {
  US: "+1",
  GB: "+44",
  IN: "+91",
  DE: "+49",
  FR: "+33",
  CA: "+1",
  AU: "+61",
  JP: "+81",
  CN: "+86",
  BR: "+55",
  AE: "+971",
  SG: "+65",
  NL: "+31",
  IT: "+39",
  ES: "+34",
  CH: "+41",
  SE: "+46",
  NO: "+47",
  DK: "+45",
  FI: "+358",
  IE: "+353",
  NZ: "+64",
  ZA: "+27",
  MX: "+52",
  KR: "+82",
  SA: "+966",
  MY: "+60",
  ID: "+62",
  TH: "+66",
  PH: "+63",
  VN: "+84",
  PK: "+92",
  BD: "+880",
  NG: "+234",
  EG: "+20",
  KE: "+254",
  IL: "+972",
  TR: "+90",
  PL: "+48",
  AT: "+43",
  BE: "+32",
  PT: "+351",
  GR: "+30",
  CZ: "+420",
  RO: "+40",
  HU: "+36",
  UA: "+380",
  RU: "+7",
  AR: "+54",
  CL: "+56",
  CO: "+57",
  PE: "+51",
  VE: "+58",
};

const COUNTRY_NAMES: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  IN: "India",
  DE: "Germany",
  FR: "France",
  CA: "Canada",
  AU: "Australia",
  JP: "Japan",
  CN: "China",
  BR: "Brazil",
  AE: "United Arab Emirates",
  SG: "Singapore",
  NL: "Netherlands",
  IT: "Italy",
  ES: "Spain",
  CH: "Switzerland",
  SE: "Sweden",
  NO: "Norway",
  DK: "Denmark",
  FI: "Finland",
  IE: "Ireland",
  NZ: "New Zealand",
  ZA: "South Africa",
  MX: "Mexico",
  KR: "South Korea",
  SA: "Saudi Arabia",
  MY: "Malaysia",
  ID: "Indonesia",
  TH: "Thailand",
  PH: "Philippines",
  VN: "Vietnam",
  PK: "Pakistan",
  BD: "Bangladesh",
  NG: "Nigeria",
  EG: "Egypt",
  KE: "Kenya",
  IL: "Israel",
  TR: "Turkey",
  PL: "Poland",
  AT: "Austria",
  BE: "Belgium",
  PT: "Portugal",
  GR: "Greece",
  CZ: "Czech Republic",
  RO: "Romania",
  HU: "Hungary",
  UA: "Ukraine",
  RU: "Russia",
  AR: "Argentina",
  CL: "Chile",
  CO: "Colombia",
  PE: "Peru",
  VE: "Venezuela",
};

export function useCountryDetection(): CountryInfo {
  const [countryInfo, setCountryInfo] = useState<CountryInfo>({
    country: "",
    countryCode: "US",
    phoneCode: "+1",
    isLoading: true,
  });

  useEffect(() => {
    // Try to detect country from timezone
    const detectCountry = () => {
      try {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        
        // Map common timezones to country codes
        const timezoneToCountry: Record<string, string> = {
          "America/New_York": "US",
          "America/Los_Angeles": "US",
          "America/Chicago": "US",
          "America/Denver": "US",
          "Europe/London": "GB",
          "Europe/Paris": "FR",
          "Europe/Berlin": "DE",
          "Europe/Amsterdam": "NL",
          "Europe/Rome": "IT",
          "Europe/Madrid": "ES",
          "Asia/Kolkata": "IN",
          "Asia/Tokyo": "JP",
          "Asia/Shanghai": "CN",
          "Asia/Singapore": "SG",
          "Asia/Dubai": "AE",
          "Asia/Seoul": "KR",
          "Australia/Sydney": "AU",
          "Australia/Melbourne": "AU",
          "Pacific/Auckland": "NZ",
          "America/Toronto": "CA",
          "America/Sao_Paulo": "BR",
          "America/Mexico_City": "MX",
          "Africa/Johannesburg": "ZA",
          "Africa/Lagos": "NG",
          "Africa/Cairo": "EG",
          "Africa/Nairobi": "KE",
          "Asia/Riyadh": "SA",
          "Asia/Jerusalem": "IL",
          "Europe/Istanbul": "TR",
          "Europe/Warsaw": "PL",
          "Europe/Vienna": "AT",
          "Europe/Brussels": "BE",
          "Europe/Lisbon": "PT",
          "Europe/Athens": "GR",
          "Europe/Prague": "CZ",
          "Europe/Bucharest": "RO",
          "Europe/Budapest": "HU",
          "Europe/Kiev": "UA",
          "Europe/Moscow": "RU",
          "Asia/Kuala_Lumpur": "MY",
          "Asia/Jakarta": "ID",
          "Asia/Bangkok": "TH",
          "Asia/Manila": "PH",
          "Asia/Ho_Chi_Minh": "VN",
          "Asia/Karachi": "PK",
          "Asia/Dhaka": "BD",
          "America/Buenos_Aires": "AR",
          "America/Santiago": "CL",
          "America/Bogota": "CO",
          "America/Lima": "PE",
          "America/Caracas": "VE",
        };

        const countryCode = timezoneToCountry[timezone] || "US";
        const country = COUNTRY_NAMES[countryCode] || "United States";
        const phoneCode = COUNTRY_PHONE_CODES[countryCode] || "+1";

        setCountryInfo({ country, countryCode, phoneCode, isLoading: false });
      } catch {
        // Fallback to US if detection fails
        setCountryInfo({
          country: "United States",
          countryCode: "US",
          phoneCode: "+1",
          isLoading: false,
        });
      }
    };

    detectCountry();
  }, []);

  return countryInfo;
}

export { COUNTRY_NAMES, COUNTRY_PHONE_CODES };

// Mock Panchang data for Hindu Calendar 2025
// This contains sample data with all required Panchang elements

const mockPanchangData = {
  // January 2025 samples
  "2025-01-01": {
    tithi: "Krishna Paksha Pratipada",
    nakshatra: "Uttara Ashadha",
    yoga: "Shiva",
    karana: "Bava",
    sunrise: "7:09 AM",
    sunset: "5:42 PM",
    muhurat: ["Abhijit: 12:01-12:49 PM", "Godhuli: 5:54-6:18 PM"],
    festival: "New Year",
    fasting: false
  },
  "2025-01-13": {
    tithi: "Krishna Paksha Chaturdashi",
    nakshatra: "Magha",
    yoga: "Vyatipata",
    karana: "Vishti",
    sunrise: "7:12 AM",
    sunset: "5:51 PM",
    muhurat: ["Brahma: 6:45-7:33 AM"],
    festival: "Makar Sankranti",
    fasting: false
  },
  "2025-01-14": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Magha",
    yoga: "Parigha",
    karana: "Chatushpada",
    sunrise: "7:11 AM",
    sunset: "5:52 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-01-29": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Pushya",
    yoga: "Subha",
    karana: "Balava",
    sunrise: "7:03 AM",
    sunset: "6:05 PM",
    muhurat: ["Abhijit: 12:04-12:52 PM", "Vijaya: 2:28-3:16 PM"],
    festival: "Paush Purnima",
    fasting: false
  },
  
  // February 2025 samples
  "2025-02-12": {
    tithi: "Krishna Paksha Chaturdashi",
    nakshatra: "Hasta",
    yoga: "Shukla",
    karana: "Gara",
    sunrise: "6:52 AM",
    sunset: "6:19 PM",
    muhurat: ["Ravi: 7:21-8:09 AM"],
    festival: "Maha Shivratri",
    fasting: true
  },
  "2025-02-13": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Chitra",
    yoga: "Brahma",
    karana: "Vishti",
    sunrise: "6:51 AM",
    sunset: "6:20 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-02-28": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Uttara Phalguni",
    yoga: "Aindra",
    karana: "Kaulava",
    sunrise: "6:33 AM",
    sunset: "6:33 PM",
    muhurat: ["Abhijit: 12:03-12:51 PM", "Godhuli: 6:45-7:09 PM"],
    festival: "Magha Purnima",
    fasting: false
  },

  // March 2025 samples
  "2025-03-14": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Uttara Bhadrapada",
    yoga: "Vyaghata",
    karana: "Chatushpada",
    sunrise: "6:12 AM",
    sunset: "6:42 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-03-13": {
    tithi: "Krishna Paksha Chaturdashi",
    nakshatra: "Purva Bhadrapada",
    yoga: "Harshana",
    karana: "Vanija",
    sunrise: "6:13 AM",
    sunset: "6:41 PM",
    muhurat: ["Brahma: 6:42-7:30 AM", "Abhijit: 12:02-12:50 PM"],
    festival: "Holi",
    fasting: false
  },
  "2025-03-29": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Hasta",
    yoga: "Shobhana",
    karana: "Bava",
    sunrise: "5:54 AM",
    sunset: "6:51 PM",
    muhurat: ["Abhijit: 12:02-12:50 PM", "Vijaya: 2:38-3:26 PM"],
    festival: "Phalguna Purnima",
    fasting: false
  },

  // April 2025 samples
  "2025-04-13": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Bharani",
    yoga: "Atiganda",
    karana: "Shakuni",
    sunrise: "5:34 AM",
    sunset: "7:01 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-04-14": {
    tithi: "Shukla Paksha Pratipada",
    nakshatra: "Krittika",
    yoga: "Sukarma",
    karana: "Chatushpada",
    sunrise: "5:33 AM",
    sunset: "7:02 PM",
    muhurat: ["Brahma: 6:02-6:50 AM", "Abhijit: 12:02-12:50 PM"],
    festival: "Baisakhi",
    fasting: false
  },
  "2025-04-28": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Swati",
    yoga: "Dhriti",
    karana: "Gara",
    sunrise: "5:18 AM",
    sunset: "7:13 PM",
    muhurat: ["Abhijit: 12:02-12:50 PM", "Godhuli: 7:25-7:49 PM"],
    festival: "Chaitra Purnima",
    fasting: false
  },

  // May 2025 samples
  "2025-05-12": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Rohini",
    yoga: "Shoola",
    karana: "Chatushpada",
    sunrise: "5:06 AM",
    sunset: "7:22 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-05-27": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Jyeshtha",
    yoga: "Gandha",
    karana: "Balava",
    sunrise: "4:59 AM",
    sunset: "7:29 PM",
    muhurat: ["Abhijit: 12:02-12:50 PM", "Vijaya: 2:48-3:36 PM"],
    festival: "Buddha Purnima",
    fasting: false
  },

  // June 2025 samples  
  "2025-06-11": {
    tithi: "Krishna Paksha Amavasya",
    nakshatra: "Ardra",
    yoga: "Vriddhi",
    karana: "Shakuni",
    sunrise: "4:56 AM",
    sunset: "7:33 PM",
    muhurat: [],
    festival: null,
    fasting: true
  },
  "2025-06-26": {
    tithi: "Shukla Paksha Purnima",
    nakshatra: "Uttara Ashadha",
    yoga: "Dhruva",
    karana: "Kaulava",
    sunrise: "4:58 AM",
    sunset: "7:35 PM",
    muhurat: ["Abhijit: 12:02-12:50 PM", "Godhuli: 7:47-8:11 PM"],
    festival: "Jyeshtha Purnima",
    fasting: false
  }
};

// Helper function to get all dates for a year with basic panchang data
export const getAllDatesForYear = (year) => {
  const dates = [];
  const baseData = {
    tithi: "Shukla Paksha Pratipada",
    nakshatra: "Ashwini",
    yoga: "Vishkumbha",
    karana: "Bava",
    sunrise: "6:00 AM",
    sunset: "6:00 PM",
    muhurat: ["Abhijit: 12:00-12:48 PM"],
    festival: null,
    fasting: false
  };

  // Generate dates for the entire year
  for (let month = 0; month < 12; month++) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      // Use mock data if available, otherwise use generated data
      if (mockPanchangData[dateKey]) {
        dates.push({ dateKey, panchangData: mockPanchangData[dateKey] });
      } else {
        // Generate varied data for demonstration
        const dayOfYear = new Date(year, month, day).getDate() + month * 30;
        const tithis = [
          "Shukla Paksha Pratipada", "Shukla Paksha Dwitiya", "Shukla Paksha Tritiya", 
          "Shukla Paksha Chaturthi", "Shukla Paksha Panchami", "Shukla Paksha Shashthi",
          "Krishna Paksha Saptami", "Krishna Paksha Ashtami", "Krishna Paksha Navami"
        ];
        const nakshatras = [
          "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra",
          "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni"
        ];
        const yogas = [
          "Vishkumbha", "Preeti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
          "Sukarma", "Dhriti", "Shoola", "Ganda", "Vriddhi", "Dhruva"
        ];

        const generatedData = {
          ...baseData,
          tithi: tithis[dayOfYear % tithis.length],
          nakshatra: nakshatras[dayOfYear % nakshatras.length],
          yoga: yogas[dayOfYear % yogas.length],
          karana: dayOfYear % 2 === 0 ? "Bava" : "Balava",
          sunrise: `${5 + Math.floor(dayOfYear % 3)}:${String(Math.floor(dayOfYear % 60)).padStart(2, '0')} AM`,
          sunset: `${6 + Math.floor(dayOfYear % 2)}:${String(Math.floor(dayOfYear % 60)).padStart(2, '0')} PM`,
          muhurat: dayOfYear % 3 === 0 ? ["Abhijit: 12:00-12:48 PM", "Vijaya: 2:24-3:12 PM"] : ["Abhijit: 12:00-12:48 PM"],
          fasting: dayOfYear % 15 === 14 // Every 15th day
        };

        dates.push({ dateKey, panchangData: generatedData });
      }
    }
  }
  return dates;
};

// Get panchang data for a specific date
export const getPanchangData = (dateKey) => {
  if (mockPanchangData[dateKey]) {
    return mockPanchangData[dateKey];
  }
  
  // Generate basic data for dates not in mock
  const allDates = getAllDatesForYear(2025);
  const found = allDates.find(item => item.dateKey === dateKey);
  return found ? found.panchangData : null;
};
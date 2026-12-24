export interface AirportDetails {
  city: string;
  airport: string;
  code: string;
}

export interface TripDetail {
  label: string;
  value: string;
}

export interface LayoverDetails {
  duration: string;
  city: string;
  airportCode: string;
  note?: string;
}

export interface FlightSegmentDetails {
  airline: string;
  flightNumber: string;
  aircraft: string;
  cabin: string;
  departureTime: string;
  departureAirport: string;
  departureCode: string;
  arrivalTime: string;
  arrivalAirport: string;
  arrivalCode: string;
  duration: string;
  emissions?: string;
  amenities?: readonly string[];
  delayNote?: string;
  contrail?: string;
  layoverAfter?: LayoverDetails;
}

export interface DemoTrip {
  traveler: string;
  origin: AirportDetails;
  destination: AirportDetails;
  dateLabel: string;
  time?: string;
  fare?: string;
  emissionsSummary?: string;
  emissionsCaption?: string;
  emissionsNote?: string;
  extraDetails?: readonly TripDetail[];
  segments: readonly FlightSegmentDetails[];
}

const DEMO_TRIPS: Readonly<Record<string, DemoTrip>> = {
  "h72389859327": {
    traveler: "Nancy Kelly",
    origin: { city: "New York", airport: "LaGuardia Airport", code: "LGA" },
    destination: { city: "West Palm Beach, Florida", airport: "West Palm Beach Airport", code: "PBI" },
    dateLabel: "Wednesday, Nov. 18, 2026",
    fare: "$228.11",
    emissionsSummary: "165 kg CO₂e",
    emissionsCaption: "Average emissions",
    segments: [
      {
        airline: "Delta",
        flightNumber: "DL 2410",
        aircraft: "Airbus A321",
        cabin: "Economy",
        departureTime: "19:20",
        departureAirport: "LaGuardia Airport",
        departureCode: "LGA",
        arrivalTime: "22:20",
        arrivalAirport: "West Palm Beach Airport",
        arrivalCode: "PBI",
        duration: "3 hrs",
        emissions: "165 kg CO₂e",
        amenities: ["Average legroom (79 cm)", "Free Wi-Fi", "In-seat power and USB outlets", "Live TV"],
        delayNote: "Often delayed by 30+ min",
        contrail: "Medium",
      },
    ],
  },
  "890685545hd4": {
    traveler: "Kinta Cox",
    origin: { city: "Miami", airport: "Miami International Airport", code: "MIA" },
    destination: { city: "Indianapolis", airport: "Indianapolis International Airport", code: "IND" },
    dateLabel: "Sunday, Jan. 17, 2027",
    time: "4:00 🕛",
    fare: "$295.00",
    segments: [
      {
        airline: "American",
        flightNumber: "AA 1779",
        aircraft: "Airbus A319",
        cabin: "Economy",
        departureTime: "07:51",
        departureAirport: "Miami International Airport",
        departureCode: "MIA",
        arrivalTime: "10:51",
        arrivalAirport: "Indianapolis International Airport",
        arrivalCode: "IND",
        duration: "3 hrs",
      },
    ],
  },
  "gh4370868457": {
    traveler: "Donna Langley",
    origin: { city: "Dubai", airport: "Dubai International Airport", code: "DXB" },
    destination: { city: "Phoenix", airport: "Phoenix Sky Harbor International Airport", code: "PHX" },
    dateLabel: "Friday, Dec. 25, 2026",
    time: "11:00 PM",
    fare: "$2,430",
    extraDetails: [
      { label: "Cabin", value: "Business Class" },
      { label: "Takeoff time", value: "09:40" },
      { label: "Drive time", value: "22:15" },
    ],
    segments: [],
  },
  "fh3948598014": {
    traveler: "Linda Anderson",
    origin: { city: "Dubai", airport: "Dubai International Airport", code: "DXB" },
    destination: { city: "Phoenix", airport: "Phoenix Sky Harbor International Airport", code: "PHX" },
    dateLabel: "Friday, Dec. 25, 2026",
    time: "11:00 PM",
    fare: "$2,430",
    extraDetails: [
      { label: "Cabin", value: "Business Class" },
      { label: "Takeoff time", value: "09:40" },
      { label: "Drive time", value: "22:15" },
    ],
    segments: [],
  },
  "qj4260158457": {
    traveler: "Sophie Jane",
    origin: { city: "Dubai", airport: "Dubai International Airport", code: "DXB" },
    destination: { city: "Tampa", airport: "Tampa International Airport", code: "TPA" },
    dateLabel: "Tuesday, Dec. 22, 2026",
    time: "10:45 PM",
    fare: "$4,295",
    emissionsSummary: "1,293 kg CO₂e",
    emissionsCaption: "Average emissions",
    emissionsNote: "+23% emissions",
    segments: [
      {
        airline: "Qatar Airways",
        flightNumber: "QR 1019",
        aircraft: "Airbus A350",
        cabin: "Economy",
        departureTime: "22:50",
        departureAirport: "Dubai International Airport",
        departureCode: "DXB",
        arrivalTime: "23:05",
        arrivalAirport: "Hamad International Airport",
        arrivalCode: "DOH",
        duration: "1 hr 15 min",
        emissions: "66 kg CO₂e",
        amenities: ["Average legroom (79 cm)", "Free-of-charge ultra-fast Wi-Fi", "In-seat power and USB outlets", "On-demand video"],
        contrail: "Low",
        layoverAfter: { duration: "8 hrs 40 min", city: "Doha", airportCode: "DOH", note: "Long stopover" },
      },
      {
        airline: "Qatar Airways",
        flightNumber: "QR 725",
        aircraft: "Boeing 777",
        cabin: "Economy",
        departureTime: "07:45 +1",
        departureAirport: "Hamad International Airport",
        departureCode: "DOH",
        arrivalTime: "14:35 +1",
        arrivalAirport: "Chicago O'Hare International Airport",
        arrivalCode: "ORD",
        duration: "15 hrs 50 min",
        emissions: "1,031 kg CO₂e",
        amenities: ["Average legroom (79 cm)", "Free-of-charge ultra-fast Wi-Fi", "In-seat power and USB outlets", "On-demand video"],
        delayNote: "Often delayed by 30+ min",
        contrail: "Low",
        layoverAfter: { duration: "4 hrs 50 min", city: "Chicago", airportCode: "ORD" },
      },
      {
        airline: "American",
        flightNumber: "AA 1302",
        aircraft: "Airbus A321",
        cabin: "Economy",
        departureTime: "19:25 +1",
        departureAirport: "Chicago O'Hare International Airport",
        departureCode: "ORD",
        arrivalTime: "23:15 +1",
        arrivalAirport: "Tampa International Airport",
        arrivalCode: "TPA",
        duration: "2 hrs 50 min",
        emissions: "196 kg CO₂e",
        amenities: ["Average legroom (76 cm)", "Free Wi-Fi", "In-seat power and USB outlets", "Stream media to your device"],
        contrail: "Medium",
      },
    ],
  },
};

export function findDemoTrip(value: string): DemoTrip | undefined {
  return DEMO_TRIPS[value.trim().toLowerCase()];
}

export function isValidDemoTrackingNumber(value: string): boolean {
  return findDemoTrip(value) !== undefined;
}
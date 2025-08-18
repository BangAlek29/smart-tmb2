import { BusStop } from '@/app/types';

// Fixed passenger counts to avoid hydration mismatch
const INITIAL_PASSENGER_COUNTS = [
  12, 8, 15, 3, 7, 18, 9, 6, 11, 14, 5, 16, 2, 19, 13, 8, 4, 10, 
  17, 7, 20, 1, 9, 22, 6, 13, 8, 11, 15, 4, 18, 7, 12, 5, 9, 16, 
  3, 21, 8, 14, 6, 10, 17, 2, 11, 19
];

export const BUS_STOPS: BusStop[] = [
  { id: 1, name: "Batas Kota Cibereum", coordinates: [107.569561, -6.9112573], passengers: INITIAL_PASSENGER_COUNTS[0], isActive: true },
  { id: 2, name: "PAL Tiga Cigerah", coordinates: [107.5716688, -6.914936], passengers: INITIAL_PASSENGER_COUNTS[1], isActive: true },
  { id: 3, name: "HOLIS 2", coordinates: [107.5749975, -6.9248397], passengers: INITIAL_PASSENGER_COUNTS[2], isActive: true },
  { id: 4, name: "Simpang Tol Pasir Koja", coordinates: [107.5757927, -6.9298719], passengers: INITIAL_PASSENGER_COUNTS[3], isActive: true },
  { id: 5, name: "Sumbersari 2", coordinates: [107.576596, -6.932646], passengers: INITIAL_PASSENGER_COUNTS[4], isActive: true },
  { id: 6, name: "Pasar Induk Caringin 2", coordinates: [107.5830352, -6.9420606], passengers: INITIAL_PASSENGER_COUNTS[5], isActive: true },
  { id: 7, name: "Simpang Kopo Soekarno Hatta 2", coordinates: [107.5902925, -6.9460711], passengers: INITIAL_PASSENGER_COUNTS[6], isActive: true },
  { id: 8, name: "Leuwi Panjang Soekarno Hatta 2", coordinates: [107.5927057, -6.946966], passengers: INITIAL_PASSENGER_COUNTS[7], isActive: true },
  { id: 9, name: "Simpang Cibaduyut Soekarno Hatta 2", coordinates: [107.5946507, -6.9472898], passengers: INITIAL_PASSENGER_COUNTS[8], isActive: true },
  { id: 10, name: "Inhoftank 2", coordinates: [107.602157, -6.947941], passengers: INITIAL_PASSENGER_COUNTS[9], isActive: true },
  { id: 11, name: "Karasak Mohamad Toha 2", coordinates: [107.6072226, -6.9480897], passengers: INITIAL_PASSENGER_COUNTS[10], isActive: true },
  { id: 12, name: "Simpang Mohamad Toha Soekarno Hatta 2", coordinates: [107.6086818, -6.9483609], passengers: INITIAL_PASSENGER_COUNTS[11], isActive: true },
  { id: 13, name: "Pln UP3 Bandung Sriwijaya 2", coordinates: [107.6121121, -6.9486305], passengers: INITIAL_PASSENGER_COUNTS[12], isActive: true },
  { id: 14, name: "Mengger Girang", coordinates: [107.6135754, -6.9487691], passengers: INITIAL_PASSENGER_COUNTS[13], isActive: true },
  { id: 15, name: "PT LEN Industri 2", coordinates: [107.6189754, -6.9491199], passengers: INITIAL_PASSENGER_COUNTS[14], isActive: true },
  { id: 16, name: "PASIRLUYU SELATAN SUKA ATI 2", coordinates: [107.6219904, -6.9493237], passengers: INITIAL_PASSENGER_COUNTS[15], isActive: true },
  { id: 17, name: "LPKIA2", coordinates: [107.6243075, -6.9495478], passengers: INITIAL_PASSENGER_COUNTS[16], isActive: true },
  { id: 18, name: "Parakan", coordinates: [107.6280572, -6.9494653], passengers: INITIAL_PASSENGER_COUNTS[17], isActive: true },
  { id: 19, name: "Simpang Buah batu Soetta 2", coordinates: [107.6322729, -6.9484496], passengers: INITIAL_PASSENGER_COUNTS[18], isActive: true },
  { id: 20, name: "SPBU Simpang Buah batu", coordinates: [107.6352657, -6.9475527], passengers: INITIAL_PASSENGER_COUNTS[19], isActive: true },
  { id: 21, name: "Sekelimus 2", coordinates: [107.6381341, -6.9466229], passengers: INITIAL_PASSENGER_COUNTS[20], isActive: true },
  { id: 22, name: "Simpang Samsat Soekarno Hatta 2", coordinates: [107.6407977, -6.9459843], passengers: INITIAL_PASSENGER_COUNTS[21], isActive: true },
  { id: 23, name: "UNINUS", coordinates: [107.6441106, -6.9448901], passengers: INITIAL_PASSENGER_COUNTS[22], isActive: true },
  { id: 24, name: "Dinas Tenaga Kerja", coordinates: [107.6463989, -6.9442038], passengers: INITIAL_PASSENGER_COUNTS[23], isActive: true },
  { id: 25, name: "Kantor Pos Sebrang UNIBI", coordinates: [107.6506442, -6.9427384], passengers: INITIAL_PASSENGER_COUNTS[24], isActive: true },
  { id: 26, name: "Jembatan Cidurian 2", coordinates: [107.6528504, -6.9421141], passengers: INITIAL_PASSENGER_COUNTS[25], isActive: true },
  { id: 27, name: "Sebrang SMKN 9 Bandung", coordinates: [107.6570077, -6.9407858], passengers: INITIAL_PASSENGER_COUNTS[26], isActive: true },
  { id: 28, name: "MIM Pintu Barat", coordinates: [107.6579713, -6.9404506], passengers: INITIAL_PASSENGER_COUNTS[27], isActive: true },
  { id: 29, name: "MIM Pintu Timur", coordinates: [107.659163, -6.940111], passengers: INITIAL_PASSENGER_COUNTS[28], isActive: true },
  { id: 30, name: "SMKN 7 Kota Bandung", coordinates: [107.6598247, -6.9399551], passengers: INITIAL_PASSENGER_COUNTS[29], isActive: true },
  { id: 31, name: "Rancabolang", coordinates: [107.6633124, -6.9393095], passengers: INITIAL_PASSENGER_COUNTS[30], isActive: true },
  { id: 32, name: "Metro", coordinates: [107.6666254, -6.9390796], passengers: INITIAL_PASSENGER_COUNTS[31], isActive: true },
  { id: 33, name: "RS AL-Islam", coordinates: [107.6693965, -6.9388784], passengers: INITIAL_PASSENGER_COUNTS[32], isActive: true },
  { id: 34, name: "Aria Graha", coordinates: [107.672925, -6.938595], passengers: INITIAL_PASSENGER_COUNTS[33], isActive: true },
  { id: 35, name: "Cipamokolan Riung Bandung", coordinates: [107.6767955, -6.9383199], passengers: INITIAL_PASSENGER_COUNTS[34], isActive: true },
  { id: 36, name: "SMKN 6 Kota Bandung", coordinates: [107.6793524, -6.9381746], passengers: INITIAL_PASSENGER_COUNTS[35], isActive: true },
  { id: 37, name: "BEBEDAHAN", coordinates: [107.684008, -6.9378074], passengers: INITIAL_PASSENGER_COUNTS[36], isActive: true },
  { id: 38, name: "Seberang DAMRI Bandung", coordinates: [107.6857433, -6.9376667], passengers: INITIAL_PASSENGER_COUNTS[37], isActive: true },
  { id: 39, name: "Rancameong Soekarno Hatta", coordinates: [107.6881787, -6.9374281], passengers: INITIAL_PASSENGER_COUNTS[38], isActive: true },
  { id: 40, name: "Simpang Gedebage Soekarno Hatta 2", coordinates: [107.6916309, -6.9372339], passengers: INITIAL_PASSENGER_COUNTS[39], isActive: true },
  { id: 41, name: "Seberang Pasar Induk Gedebage", coordinates: [107.697072, -6.93684], passengers: INITIAL_PASSENGER_COUNTS[40], isActive: true },
  { id: 42, name: "Polda Jabar 2", coordinates: [107.7034344, -6.9363889], passengers: INITIAL_PASSENGER_COUNTS[41], isActive: true },
  { id: 43, name: "CIMINCRANG 2", coordinates: [107.706454, -6.93618], passengers: INITIAL_PASSENGER_COUNTS[42], isActive: true },
  { id: 44, name: "Universitas Bhakti Kencana", coordinates: [107.7099232, -6.9359622], passengers: INITIAL_PASSENGER_COUNTS[43], isActive: true },
  { id: 45, name: "Bumi Panyileukan", coordinates: [107.712191, -6.935784], passengers: INITIAL_PASSENGER_COUNTS[44], isActive: true },
  { id: 46, name: "Bunderan Cibiru", coordinates: [107.7175654, -6.9354245], passengers: INITIAL_PASSENGER_COUNTS[45], isActive: true },
];

export const MAPBOX_ACCESS_TOKEN = "pk.eyJ1IjoibXVoYW1tYWQyMzQyNyIsImEiOiJjbWRrMmhvM2IwdjVkMmtxMTlrN3BuMTRiIn0.kCI8lukNh3S_qy3ncZd-Cw";

export const INITIAL_BUS_POSITION: [number, number] = [-6.9069024, 107.5668251];

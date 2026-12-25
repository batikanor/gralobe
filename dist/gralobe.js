import * as T from "three";
import { OrbitControls as Wn } from "three/examples/jsm/controls/OrbitControls.js";
import { CSS2DRenderer as Xn, CSS2DObject as rr } from "three/examples/jsm/renderers/CSS2DRenderer.js";
const Ce = [
  // Major economies and populous nations
  {
    id: "156",
    code: "CN",
    name: "China",
    population: 1412,
    gdpPerCapita: 21476,
    co2Emissions: 8,
    lifeExpectancy: 78.2,
    humanDevIndex: 0.768,
    internetUsers: 73,
    renewableEnergy: 15,
    urbanPopulation: 64.7,
    healthExpenditure: 5.4,
    educationExpenditure: 3.6,
    forestArea: 23.3,
    accessElectricity: 100
  },
  {
    id: "356",
    code: "IN",
    name: "India",
    population: 1408,
    gdpPerCapita: 8379,
    co2Emissions: 1.9,
    lifeExpectancy: 70.8,
    humanDevIndex: 0.633,
    internetUsers: 47,
    renewableEnergy: 38,
    urbanPopulation: 35.9,
    healthExpenditure: 3,
    educationExpenditure: 4.5,
    forestArea: 24.3,
    accessElectricity: 99.6
  },
  {
    id: "840",
    code: "US",
    name: "United States",
    population: 332,
    gdpPerCapita: 76399,
    co2Emissions: 14.4,
    lifeExpectancy: 77.5,
    humanDevIndex: 0.921,
    internetUsers: 92,
    renewableEnergy: 13,
    urbanPopulation: 83.1,
    healthExpenditure: 18.3,
    educationExpenditure: 6.1,
    forestArea: 33.9,
    accessElectricity: 100
  },
  {
    id: "360",
    code: "ID",
    name: "Indonesia",
    population: 276,
    gdpPerCapita: 14535,
    co2Emissions: 2.3,
    lifeExpectancy: 71.9,
    humanDevIndex: 0.705,
    internetUsers: 62,
    renewableEnergy: 12,
    urbanPopulation: 57.9,
    healthExpenditure: 2.9,
    educationExpenditure: 3.5,
    forestArea: 49.1,
    accessElectricity: 99
  },
  {
    id: "586",
    code: "PK",
    name: "Pakistan",
    population: 225,
    gdpPerCapita: 6470,
    co2Emissions: 1,
    lifeExpectancy: 67.3,
    humanDevIndex: 0.544,
    internetUsers: 21,
    renewableEnergy: 34,
    urbanPopulation: 37.4,
    healthExpenditure: 2.8,
    educationExpenditure: 2.3,
    forestArea: 1.9,
    accessElectricity: 95
  },
  {
    id: "076",
    code: "BR",
    name: "Brazil",
    population: 215,
    gdpPerCapita: 16154,
    co2Emissions: 2.2,
    lifeExpectancy: 76,
    humanDevIndex: 0.754,
    internetUsers: 81,
    renewableEnergy: 47,
    urbanPopulation: 87.6,
    healthExpenditure: 10.3,
    educationExpenditure: 6.3,
    forestArea: 59.4,
    accessElectricity: 100
  },
  {
    id: "566",
    code: "NG",
    name: "Nigeria",
    population: 219,
    gdpPerCapita: 5860,
    co2Emissions: 0.6,
    lifeExpectancy: 53.9,
    humanDevIndex: 0.535,
    internetUsers: 36,
    renewableEnergy: 86,
    urbanPopulation: 53,
    healthExpenditure: 3,
    educationExpenditure: 0.5,
    forestArea: 7.2,
    accessElectricity: 59.5
  },
  {
    id: "050",
    code: "BD",
    name: "Bangladesh",
    population: 167,
    gdpPerCapita: 7066,
    co2Emissions: 0.6,
    lifeExpectancy: 73.2,
    humanDevIndex: 0.661,
    internetUsers: 39,
    renewableEnergy: 3,
    urbanPopulation: 39.4,
    healthExpenditure: 2.3,
    educationExpenditure: 1.8,
    forestArea: 11.2,
    accessElectricity: 99.4
  },
  {
    id: "643",
    code: "RU",
    name: "Russia",
    population: 144,
    gdpPerCapita: 30820,
    co2Emissions: 11.4,
    lifeExpectancy: 72.8,
    humanDevIndex: 0.822,
    internetUsers: 85,
    renewableEnergy: 7,
    urbanPopulation: 75.1,
    healthExpenditure: 5.6,
    educationExpenditure: 3.7,
    forestArea: 49.8,
    accessElectricity: 100
  },
  {
    id: "484",
    code: "MX",
    name: "Mexico",
    population: 130,
    gdpPerCapita: 20824,
    co2Emissions: 3.5,
    lifeExpectancy: 75.1,
    humanDevIndex: 0.758,
    internetUsers: 72,
    renewableEnergy: 9,
    urbanPopulation: 81,
    healthExpenditure: 5.4,
    educationExpenditure: 4.3,
    forestArea: 33.6,
    accessElectricity: 100
  },
  {
    id: "392",
    code: "JP",
    name: "Japan",
    population: 125,
    gdpPerCapita: 45546,
    co2Emissions: 8.5,
    lifeExpectancy: 84.6,
    humanDevIndex: 0.925,
    internetUsers: 93,
    renewableEnergy: 12,
    urbanPopulation: 91.9,
    healthExpenditure: 11,
    educationExpenditure: 3.4,
    forestArea: 68.4,
    accessElectricity: 100
  },
  {
    id: "231",
    code: "ET",
    name: "Ethiopia",
    population: 121,
    gdpPerCapita: 2771,
    co2Emissions: 0.2,
    lifeExpectancy: 66.6,
    humanDevIndex: 0.498,
    internetUsers: 17,
    renewableEnergy: 93,
    urbanPopulation: 22.2,
    healthExpenditure: 3.5,
    educationExpenditure: 4.5,
    forestArea: 12.5,
    accessElectricity: 51.1
  },
  {
    id: "608",
    code: "PH",
    name: "Philippines",
    population: 115,
    gdpPerCapita: 9746,
    co2Emissions: 1.3,
    lifeExpectancy: 72.1,
    humanDevIndex: 0.699,
    internetUsers: 53,
    renewableEnergy: 29,
    urbanPopulation: 47.7,
    healthExpenditure: 5.1,
    educationExpenditure: 3.6,
    forestArea: 27,
    accessElectricity: 97.2
  },
  {
    id: "818",
    code: "EG",
    name: "Egypt",
    population: 106,
    gdpPerCapita: 14927,
    co2Emissions: 2.4,
    lifeExpectancy: 72,
    humanDevIndex: 0.731,
    internetUsers: 72,
    renewableEnergy: 10,
    urbanPopulation: 42.8,
    healthExpenditure: 4.6,
    educationExpenditure: 4,
    forestArea: 0.1,
    accessElectricity: 100
  },
  {
    id: "704",
    code: "VN",
    name: "Vietnam",
    population: 99,
    gdpPerCapita: 12756,
    co2Emissions: 3.5,
    lifeExpectancy: 75.8,
    humanDevIndex: 0.703,
    internetUsers: 70,
    renewableEnergy: 21,
    urbanPopulation: 38.1,
    healthExpenditure: 4.7,
    educationExpenditure: 4.2,
    forestArea: 47.6,
    accessElectricity: 100
  },
  // Europe
  {
    id: "276",
    code: "DE",
    name: "Germany",
    population: 84,
    gdpPerCapita: 58780,
    co2Emissions: 8.1,
    lifeExpectancy: 81.4,
    humanDevIndex: 0.942,
    internetUsers: 93,
    renewableEnergy: 20,
    urbanPopulation: 77.6,
    healthExpenditure: 12.8,
    educationExpenditure: 4.9,
    forestArea: 32.7,
    accessElectricity: 100
  },
  {
    id: "792",
    code: "TR",
    name: "Turkey",
    population: 85,
    gdpPerCapita: 36879,
    co2Emissions: 4.8,
    lifeExpectancy: 78.6,
    humanDevIndex: 0.838,
    internetUsers: 83,
    renewableEnergy: 17,
    urbanPopulation: 76.6,
    healthExpenditure: 4.3,
    educationExpenditure: 3.1,
    forestArea: 28.6,
    accessElectricity: 100
  },
  {
    id: "364",
    code: "IR",
    name: "Iran",
    population: 87,
    gdpPerCapita: 16261,
    co2Emissions: 8.3,
    lifeExpectancy: 76.7,
    humanDevIndex: 0.774,
    internetUsers: 78,
    renewableEnergy: 6,
    urbanPopulation: 76.3,
    healthExpenditure: 5.2,
    educationExpenditure: 3.6,
    forestArea: 6.6,
    accessElectricity: 100
  },
  {
    id: "764",
    code: "TH",
    name: "Thailand",
    population: 70,
    gdpPerCapita: 19169,
    co2Emissions: 3.8,
    lifeExpectancy: 79.3,
    humanDevIndex: 0.8,
    internetUsers: 78,
    renewableEnergy: 15,
    urbanPopulation: 52.2,
    healthExpenditure: 3.8,
    educationExpenditure: 2.9,
    forestArea: 38.8,
    accessElectricity: 100
  },
  {
    id: "826",
    code: "GB",
    name: "United Kingdom",
    population: 68,
    gdpPerCapita: 49675,
    co2Emissions: 4.7,
    lifeExpectancy: 81.8,
    humanDevIndex: 0.929,
    internetUsers: 97,
    renewableEnergy: 15,
    urbanPopulation: 84.2,
    healthExpenditure: 12,
    educationExpenditure: 5.5,
    forestArea: 13.2,
    accessElectricity: 100
  },
  {
    id: "250",
    code: "FR",
    name: "France",
    population: 68,
    gdpPerCapita: 50728,
    co2Emissions: 4.3,
    lifeExpectancy: 82.7,
    humanDevIndex: 0.903,
    internetUsers: 91,
    renewableEnergy: 12,
    urbanPopulation: 81.5,
    healthExpenditure: 12.2,
    educationExpenditure: 5.5,
    forestArea: 31.4,
    accessElectricity: 100
  },
  {
    id: "380",
    code: "IT",
    name: "Italy",
    population: 59,
    gdpPerCapita: 45936,
    co2Emissions: 5.3,
    lifeExpectancy: 83.5,
    humanDevIndex: 0.895,
    internetUsers: 86,
    renewableEnergy: 20,
    urbanPopulation: 71.3,
    healthExpenditure: 8.7,
    educationExpenditure: 4.3,
    forestArea: 32.1,
    accessElectricity: 100
  },
  {
    id: "710",
    code: "ZA",
    name: "South Africa",
    population: 60,
    gdpPerCapita: 15e3,
    co2Emissions: 6.7,
    lifeExpectancy: 65.3,
    humanDevIndex: 0.713,
    internetUsers: 70,
    renewableEnergy: 6,
    urbanPopulation: 68,
    healthExpenditure: 8.1,
    educationExpenditure: 6.6,
    forestArea: 7.6,
    accessElectricity: 85
  },
  {
    id: "834",
    code: "TZ",
    name: "Tanzania",
    population: 63,
    gdpPerCapita: 2990,
    co2Emissions: 0.2,
    lifeExpectancy: 66.2,
    humanDevIndex: 0.549,
    internetUsers: 25,
    renewableEnergy: 85,
    urbanPopulation: 37,
    healthExpenditure: 3.8,
    educationExpenditure: 3.4,
    forestArea: 48.1,
    accessElectricity: 42.7
  },
  {
    id: "404",
    code: "KE",
    name: "Kenya",
    population: 55,
    gdpPerCapita: 5494,
    co2Emissions: 0.4,
    lifeExpectancy: 67,
    humanDevIndex: 0.575,
    internetUsers: 29,
    renewableEnergy: 75,
    urbanPopulation: 28.5,
    healthExpenditure: 4.3,
    educationExpenditure: 5.1,
    forestArea: 7.8,
    accessElectricity: 75
  },
  {
    id: "410",
    code: "KR",
    name: "South Korea",
    population: 52,
    gdpPerCapita: 50071,
    co2Emissions: 11.5,
    lifeExpectancy: 83.7,
    humanDevIndex: 0.925,
    internetUsers: 97,
    renewableEnergy: 4,
    urbanPopulation: 81.4,
    healthExpenditure: 8.4,
    educationExpenditure: 5.1,
    forestArea: 63.4,
    accessElectricity: 100
  },
  {
    id: "170",
    code: "CO",
    name: "Colombia",
    population: 52,
    gdpPerCapita: 17063,
    co2Emissions: 1.8,
    lifeExpectancy: 77.3,
    humanDevIndex: 0.752,
    internetUsers: 73,
    renewableEnergy: 27,
    urbanPopulation: 81.7,
    healthExpenditure: 7.7,
    educationExpenditure: 4.5,
    forestArea: 52.7,
    accessElectricity: 100
  },
  {
    id: "724",
    code: "ES",
    name: "Spain",
    population: 47,
    gdpPerCapita: 42190,
    co2Emissions: 5,
    lifeExpectancy: 83.6,
    humanDevIndex: 0.905,
    internetUsers: 94,
    renewableEnergy: 21,
    urbanPopulation: 81.1,
    healthExpenditure: 10.7,
    educationExpenditure: 4.8,
    forestArea: 37.4,
    accessElectricity: 100
  },
  {
    id: "032",
    code: "AR",
    name: "Argentina",
    population: 46,
    gdpPerCapita: 24678,
    co2Emissions: 3.8,
    lifeExpectancy: 77.1,
    humanDevIndex: 0.842,
    internetUsers: 87,
    renewableEnergy: 13,
    urbanPopulation: 92.2,
    healthExpenditure: 10,
    educationExpenditure: 5,
    forestArea: 10.5,
    accessElectricity: 100
  },
  {
    id: "800",
    code: "UG",
    name: "Uganda",
    population: 48,
    gdpPerCapita: 2566,
    co2Emissions: 0.1,
    lifeExpectancy: 64.4,
    humanDevIndex: 0.525,
    internetUsers: 18,
    renewableEnergy: 89,
    urbanPopulation: 25.6,
    healthExpenditure: 3.8,
    educationExpenditure: 2.7,
    forestArea: 9.7,
    accessElectricity: 46
  },
  {
    id: "012",
    code: "DZ",
    name: "Algeria",
    population: 45,
    gdpPerCapita: 12667,
    co2Emissions: 3.7,
    lifeExpectancy: 77.1,
    humanDevIndex: 0.745,
    internetUsers: 71,
    renewableEnergy: 1,
    urbanPopulation: 74.3,
    healthExpenditure: 5.3,
    educationExpenditure: 5.6,
    forestArea: 0.8,
    accessElectricity: 100
  },
  {
    id: "804",
    code: "UA",
    name: "Ukraine",
    population: 41,
    gdpPerCapita: 14220,
    co2Emissions: 4.5,
    lifeExpectancy: 72.1,
    humanDevIndex: 0.773,
    internetUsers: 75,
    renewableEnergy: 8,
    urbanPopulation: 69.6,
    healthExpenditure: 7,
    educationExpenditure: 5.4,
    forestArea: 16.7,
    accessElectricity: 100
  },
  {
    id: "368",
    code: "IQ",
    name: "Iraq",
    population: 43,
    gdpPerCapita: 10474,
    co2Emissions: 4,
    lifeExpectancy: 71.1,
    humanDevIndex: 0.686,
    internetUsers: 75,
    renewableEnergy: 3,
    urbanPopulation: 71.1,
    healthExpenditure: 4.6,
    educationExpenditure: 4.7,
    forestArea: 1.9,
    accessElectricity: 100
  },
  {
    id: "616",
    code: "PL",
    name: "Poland",
    population: 38,
    gdpPerCapita: 40343,
    co2Emissions: 8,
    lifeExpectancy: 78.7,
    humanDevIndex: 0.876,
    internetUsers: 87,
    renewableEnergy: 17,
    urbanPopulation: 60,
    healthExpenditure: 6.5,
    educationExpenditure: 4.6,
    forestArea: 30.9,
    accessElectricity: 100
  },
  {
    id: "124",
    code: "CA",
    name: "Canada",
    population: 39,
    gdpPerCapita: 54966,
    co2Emissions: 14.3,
    lifeExpectancy: 82.4,
    humanDevIndex: 0.936,
    internetUsers: 93,
    renewableEnergy: 18,
    urbanPopulation: 81.8,
    healthExpenditure: 12.8,
    educationExpenditure: 5.3,
    forestArea: 38.7,
    accessElectricity: 100
  },
  {
    id: "504",
    code: "MA",
    name: "Morocco",
    population: 37,
    gdpPerCapita: 9339,
    co2Emissions: 1.9,
    lifeExpectancy: 77,
    humanDevIndex: 0.683,
    internetUsers: 84,
    renewableEnergy: 13,
    urbanPopulation: 64.6,
    healthExpenditure: 5.3,
    educationExpenditure: 6.8,
    forestArea: 12.8,
    accessElectricity: 100
  },
  {
    id: "682",
    code: "SA",
    name: "Saudi Arabia",
    population: 36,
    gdpPerCapita: 56817,
    co2Emissions: 15.3,
    lifeExpectancy: 76.9,
    humanDevIndex: 0.875,
    internetUsers: 98,
    renewableEnergy: 0,
    urbanPopulation: 84.7,
    healthExpenditure: 6.4,
    educationExpenditure: 5.1,
    forestArea: 0.5,
    accessElectricity: 100
  },
  {
    id: "604",
    code: "PE",
    name: "Peru",
    population: 34,
    gdpPerCapita: 14225,
    co2Emissions: 1.6,
    lifeExpectancy: 77.4,
    humanDevIndex: 0.762,
    internetUsers: 71,
    renewableEnergy: 25,
    urbanPopulation: 78.6,
    healthExpenditure: 5.2,
    educationExpenditure: 4,
    forestArea: 57.3,
    accessElectricity: 97
  },
  {
    id: "036",
    code: "AU",
    name: "Australia",
    population: 26,
    gdpPerCapita: 59934,
    co2Emissions: 15,
    lifeExpectancy: 84,
    humanDevIndex: 0.951,
    internetUsers: 96,
    renewableEnergy: 12,
    urbanPopulation: 86.4,
    healthExpenditure: 10.7,
    educationExpenditure: 6.1,
    forestArea: 17.4,
    accessElectricity: 100
  },
  {
    id: "458",
    code: "MY",
    name: "Malaysia",
    population: 34,
    gdpPerCapita: 33550,
    co2Emissions: 7.6,
    lifeExpectancy: 76.9,
    humanDevIndex: 0.803,
    internetUsers: 90,
    renewableEnergy: 8,
    urbanPopulation: 78,
    healthExpenditure: 3.8,
    educationExpenditure: 3.9,
    forestArea: 57.7,
    accessElectricity: 100
  },
  {
    id: "288",
    code: "GH",
    name: "Ghana",
    population: 33,
    gdpPerCapita: 6754,
    co2Emissions: 0.6,
    lifeExpectancy: 64.9,
    humanDevIndex: 0.632,
    internetUsers: 53,
    renewableEnergy: 42,
    urbanPopulation: 58,
    healthExpenditure: 3.4,
    educationExpenditure: 4,
    forestArea: 34.5,
    accessElectricity: 85.9
  },
  {
    id: "524",
    code: "NP",
    name: "Nepal",
    population: 30,
    gdpPerCapita: 4199,
    co2Emissions: 0.5,
    lifeExpectancy: 71.7,
    humanDevIndex: 0.602,
    internetUsers: 48,
    renewableEnergy: 86,
    urbanPopulation: 21,
    healthExpenditure: 4.4,
    educationExpenditure: 4.2,
    forestArea: 25.4,
    accessElectricity: 90
  },
  {
    id: "862",
    code: "VE",
    name: "Venezuela",
    population: 29,
    gdpPerCapita: 7045,
    co2Emissions: 3.1,
    lifeExpectancy: 72.1,
    humanDevIndex: 0.691,
    internetUsers: 72,
    renewableEnergy: 68,
    urbanPopulation: 88.3,
    healthExpenditure: 3.9,
    educationExpenditure: 6.9,
    forestArea: 52.1,
    accessElectricity: 99.9
  },
  {
    id: "450",
    code: "MG",
    name: "Madagascar",
    population: 29,
    gdpPerCapita: 1724,
    co2Emissions: 0.2,
    lifeExpectancy: 67,
    humanDevIndex: 0.501,
    internetUsers: 10,
    renewableEnergy: 68,
    urbanPopulation: 39.5,
    healthExpenditure: 3.9,
    educationExpenditure: 2.9,
    forestArea: 21.4,
    accessElectricity: 34
  },
  {
    id: "120",
    code: "CM",
    name: "Cameroon",
    population: 28,
    gdpPerCapita: 3977,
    co2Emissions: 0.4,
    lifeExpectancy: 60.3,
    humanDevIndex: 0.576,
    internetUsers: 34,
    renewableEnergy: 74,
    urbanPopulation: 58.4,
    healthExpenditure: 3.3,
    educationExpenditure: 3.2,
    forestArea: 45.6,
    accessElectricity: 65
  },
  // Nordic & small high-HDI
  {
    id: "528",
    code: "NL",
    name: "Netherlands",
    population: 18,
    gdpPerCapita: 64654,
    co2Emissions: 8.1,
    lifeExpectancy: 82.3,
    humanDevIndex: 0.941,
    internetUsers: 98,
    renewableEnergy: 13,
    urbanPopulation: 92.5,
    healthExpenditure: 11.2,
    educationExpenditure: 5.3,
    forestArea: 11.2,
    accessElectricity: 100
  },
  {
    id: "152",
    code: "CL",
    name: "Chile",
    population: 19,
    gdpPerCapita: 28526,
    co2Emissions: 4.3,
    lifeExpectancy: 80.7,
    humanDevIndex: 0.855,
    internetUsers: 88,
    renewableEnergy: 27,
    urbanPopulation: 87.9,
    healthExpenditure: 9.3,
    educationExpenditure: 5.4,
    forestArea: 24.4,
    accessElectricity: 100
  },
  {
    id: "752",
    code: "SE",
    name: "Sweden",
    population: 10,
    gdpPerCapita: 60239,
    co2Emissions: 3.5,
    lifeExpectancy: 83.2,
    humanDevIndex: 0.947,
    internetUsers: 96,
    renewableEnergy: 56,
    urbanPopulation: 88.2,
    healthExpenditure: 11.4,
    educationExpenditure: 7.6,
    forestArea: 68.9,
    accessElectricity: 100
  },
  {
    id: "578",
    code: "NO",
    name: "Norway",
    population: 5,
    gdpPerCapita: 82236,
    co2Emissions: 7.5,
    lifeExpectancy: 83.2,
    humanDevIndex: 0.961,
    internetUsers: 98,
    renewableEnergy: 72,
    urbanPopulation: 83.4,
    healthExpenditure: 11.4,
    educationExpenditure: 7.9,
    forestArea: 33.2,
    accessElectricity: 100
  },
  {
    id: "702",
    code: "SG",
    name: "Singapore",
    population: 6,
    gdpPerCapita: 116527,
    co2Emissions: 8.9,
    lifeExpectancy: 84.1,
    humanDevIndex: 0.939,
    internetUsers: 96,
    renewableEnergy: 2,
    urbanPopulation: 100,
    healthExpenditure: 6.1,
    educationExpenditure: 2.9,
    forestArea: 22.5,
    accessElectricity: 100
  },
  {
    id: "554",
    code: "NZ",
    name: "New Zealand",
    population: 5,
    gdpPerCapita: 48249,
    co2Emissions: 6.8,
    lifeExpectancy: 82.5,
    humanDevIndex: 0.937,
    internetUsers: 95,
    renewableEnergy: 40,
    urbanPopulation: 86.7,
    healthExpenditure: 9.7,
    educationExpenditure: 6.3,
    forestArea: 38.6,
    accessElectricity: 100
  },
  {
    id: "372",
    code: "IE",
    name: "Ireland",
    population: 5,
    gdpPerCapita: 106998,
    co2Emissions: 7.3,
    lifeExpectancy: 82.8,
    humanDevIndex: 0.945,
    internetUsers: 94,
    renewableEnergy: 14,
    urbanPopulation: 64.2,
    healthExpenditure: 7.1,
    educationExpenditure: 3.5,
    forestArea: 11,
    accessElectricity: 100
  },
  {
    id: "376",
    code: "IL",
    name: "Israel",
    population: 9,
    gdpPerCapita: 52170,
    co2Emissions: 6.9,
    lifeExpectancy: 83.5,
    humanDevIndex: 0.919,
    internetUsers: 90,
    renewableEnergy: 6,
    urbanPopulation: 92.8,
    healthExpenditure: 7.5,
    educationExpenditure: 7.1,
    forestArea: 7.6,
    accessElectricity: 100
  },
  {
    id: "784",
    code: "AE",
    name: "United Arab Emirates",
    population: 10,
    gdpPerCapita: 77272,
    co2Emissions: 20.7,
    lifeExpectancy: 78.7,
    humanDevIndex: 0.911,
    internetUsers: 100,
    renewableEnergy: 1,
    urbanPopulation: 87.4,
    healthExpenditure: 5,
    educationExpenditure: 3.9,
    forestArea: 4.5,
    accessElectricity: 100
  },
  {
    id: "756",
    code: "CH",
    name: "Switzerland",
    population: 9,
    gdpPerCapita: 81867,
    co2Emissions: 4,
    lifeExpectancy: 84,
    humanDevIndex: 0.962,
    internetUsers: 96,
    renewableEnergy: 28,
    urbanPopulation: 74,
    healthExpenditure: 11.3,
    educationExpenditure: 5,
    forestArea: 31.9,
    accessElectricity: 100
  },
  {
    id: "040",
    code: "AT",
    name: "Austria",
    population: 9,
    gdpPerCapita: 58013,
    co2Emissions: 6.8,
    lifeExpectancy: 82,
    humanDevIndex: 0.916,
    internetUsers: 93,
    renewableEnergy: 36,
    urbanPopulation: 59,
    healthExpenditure: 10.4,
    educationExpenditure: 5.4,
    forestArea: 47.3,
    accessElectricity: 100
  },
  {
    id: "620",
    code: "PT",
    name: "Portugal",
    population: 10,
    gdpPerCapita: 38147,
    co2Emissions: 4,
    lifeExpectancy: 82.6,
    humanDevIndex: 0.866,
    internetUsers: 85,
    renewableEnergy: 34,
    urbanPopulation: 66.8,
    healthExpenditure: 10.6,
    educationExpenditure: 5,
    forestArea: 36.1,
    accessElectricity: 100
  },
  {
    id: "300",
    code: "GR",
    name: "Greece",
    population: 10,
    gdpPerCapita: 33393,
    co2Emissions: 5.3,
    lifeExpectancy: 81.4,
    humanDevIndex: 0.887,
    internetUsers: 79,
    renewableEnergy: 22,
    urbanPopulation: 80.1,
    healthExpenditure: 7.8,
    educationExpenditure: 4.4,
    forestArea: 32.5,
    accessElectricity: 100
  },
  {
    id: "203",
    code: "CZ",
    name: "Czech Republic",
    population: 11,
    gdpPerCapita: 45499,
    co2Emissions: 9.3,
    lifeExpectancy: 79.4,
    humanDevIndex: 0.889,
    internetUsers: 88,
    renewableEnergy: 17,
    urbanPopulation: 74.1,
    healthExpenditure: 9.2,
    educationExpenditure: 4.4,
    forestArea: 34.7,
    accessElectricity: 100
  },
  {
    id: "056",
    code: "BE",
    name: "Belgium",
    population: 12,
    gdpPerCapita: 55521,
    co2Emissions: 8,
    lifeExpectancy: 82.2,
    humanDevIndex: 0.937,
    internetUsers: 94,
    renewableEnergy: 13,
    urbanPopulation: 98.1,
    healthExpenditure: 11.1,
    educationExpenditure: 6.4,
    forestArea: 22.8,
    accessElectricity: 100
  },
  {
    id: "348",
    code: "HU",
    name: "Hungary",
    population: 10,
    gdpPerCapita: 37935,
    co2Emissions: 4.6,
    lifeExpectancy: 77,
    humanDevIndex: 0.846,
    internetUsers: 89,
    renewableEnergy: 14,
    urbanPopulation: 72.3,
    healthExpenditure: 6.4,
    educationExpenditure: 4.6,
    forestArea: 22.9,
    accessElectricity: 100
  },
  {
    id: "246",
    code: "FI",
    name: "Finland",
    population: 6,
    gdpPerCapita: 53654,
    co2Emissions: 6.5,
    lifeExpectancy: 82.2,
    humanDevIndex: 0.94,
    internetUsers: 96,
    renewableEnergy: 44,
    urbanPopulation: 85.5,
    healthExpenditure: 9.6,
    educationExpenditure: 6.3,
    forestArea: 73.7,
    accessElectricity: 100
  },
  {
    id: "208",
    code: "DK",
    name: "Denmark",
    population: 6,
    gdpPerCapita: 67803,
    co2Emissions: 4.4,
    lifeExpectancy: 81.6,
    humanDevIndex: 0.948,
    internetUsers: 98,
    renewableEnergy: 40,
    urbanPopulation: 88.2,
    healthExpenditure: 10.5,
    educationExpenditure: 6.9,
    forestArea: 14.7,
    accessElectricity: 100
  },
  {
    id: "352",
    code: "IS",
    name: "Iceland",
    population: 0.4,
    gdpPerCapita: 68727,
    co2Emissions: 9.7,
    lifeExpectancy: 83.1,
    humanDevIndex: 0.959,
    internetUsers: 99,
    renewableEnergy: 85,
    urbanPopulation: 93.9,
    healthExpenditure: 8.9,
    educationExpenditure: 7.7,
    forestArea: 0.5,
    accessElectricity: 100
  },
  // Africa
  {
    id: "180",
    code: "CD",
    name: "DR Congo",
    population: 99,
    gdpPerCapita: 1099,
    co2Emissions: 0.04,
    lifeExpectancy: 60.7,
    humanDevIndex: 0.479,
    internetUsers: 9,
    renewableEnergy: 97,
    urbanPopulation: 46.2,
    healthExpenditure: 3.3,
    educationExpenditure: 1.5,
    forestArea: 67.3,
    accessElectricity: 19.1
  },
  {
    id: "729",
    code: "SD",
    name: "Sudan",
    population: 46,
    gdpPerCapita: 4232,
    co2Emissions: 0.5,
    lifeExpectancy: 66.1,
    humanDevIndex: 0.508,
    internetUsers: 31,
    renewableEnergy: 62,
    urbanPopulation: 35.6,
    healthExpenditure: 4.5,
    educationExpenditure: 2.2,
    forestArea: 9.7,
    accessElectricity: 55.5
  },
  {
    id: "024",
    code: "AO",
    name: "Angola",
    population: 35,
    gdpPerCapita: 6938,
    co2Emissions: 0.8,
    lifeExpectancy: 62,
    humanDevIndex: 0.586,
    internetUsers: 36,
    renewableEnergy: 55,
    urbanPopulation: 68.1,
    healthExpenditure: 2.6,
    educationExpenditure: 2.4,
    forestArea: 46.3,
    accessElectricity: 46
  },
  {
    id: "508",
    code: "MZ",
    name: "Mozambique",
    population: 33,
    gdpPerCapita: 1346,
    co2Emissions: 0.2,
    lifeExpectancy: 60.9,
    humanDevIndex: 0.456,
    internetUsers: 10,
    renewableEnergy: 79,
    urbanPopulation: 38,
    healthExpenditure: 7.5,
    educationExpenditure: 5.5,
    forestArea: 48.2,
    accessElectricity: 31
  },
  {
    id: "384",
    code: "CI",
    name: "Ivory Coast",
    population: 28,
    gdpPerCapita: 5972,
    co2Emissions: 0.4,
    lifeExpectancy: 59.3,
    humanDevIndex: 0.55,
    internetUsers: 45,
    renewableEnergy: 68,
    urbanPopulation: 52.7,
    healthExpenditure: 3.3,
    educationExpenditure: 3.4,
    forestArea: 9.3,
    accessElectricity: 70
  },
  {
    id: "562",
    code: "NE",
    name: "Niger",
    population: 26,
    gdpPerCapita: 1318,
    co2Emissions: 0.1,
    lifeExpectancy: 63,
    humanDevIndex: 0.4,
    internetUsers: 5,
    renewableEnergy: 80,
    urbanPopulation: 16.8,
    healthExpenditure: 5.2,
    educationExpenditure: 3.5,
    forestArea: 0.9,
    accessElectricity: 19.3
  },
  {
    id: "854",
    code: "BF",
    name: "Burkina Faso",
    population: 22,
    gdpPerCapita: 2445,
    co2Emissions: 0.2,
    lifeExpectancy: 62.7,
    humanDevIndex: 0.449,
    internetUsers: 18,
    renewableEnergy: 79,
    urbanPopulation: 31.5,
    healthExpenditure: 5.6,
    educationExpenditure: 5.4,
    forestArea: 19.3,
    accessElectricity: 19
  },
  {
    id: "466",
    code: "ML",
    name: "Mali",
    population: 22,
    gdpPerCapita: 2462,
    co2Emissions: 0.2,
    lifeExpectancy: 59.3,
    humanDevIndex: 0.428,
    internetUsers: 27,
    renewableEnergy: 76,
    urbanPopulation: 44.6,
    healthExpenditure: 3.8,
    educationExpenditure: 3.8,
    forestArea: 3.9,
    accessElectricity: 53
  },
  {
    id: "686",
    code: "SN",
    name: "Senegal",
    population: 17,
    gdpPerCapita: 3942,
    co2Emissions: 0.7,
    lifeExpectancy: 68.6,
    humanDevIndex: 0.511,
    internetUsers: 58,
    renewableEnergy: 47,
    urbanPopulation: 48.6,
    healthExpenditure: 3.5,
    educationExpenditure: 5.5,
    forestArea: 42.5,
    accessElectricity: 70.4
  },
  {
    id: "894",
    code: "ZM",
    name: "Zambia",
    population: 20,
    gdpPerCapita: 3574,
    co2Emissions: 0.4,
    lifeExpectancy: 65,
    humanDevIndex: 0.565,
    internetUsers: 16,
    renewableEnergy: 88,
    urbanPopulation: 45.2,
    healthExpenditure: 4.9,
    educationExpenditure: 4.6,
    forestArea: 59.8,
    accessElectricity: 43
  },
  {
    id: "716",
    code: "ZW",
    name: "Zimbabwe",
    population: 16,
    gdpPerCapita: 2622,
    co2Emissions: 0.8,
    lifeExpectancy: 61.5,
    humanDevIndex: 0.593,
    internetUsers: 35,
    renewableEnergy: 78,
    urbanPopulation: 32.2,
    healthExpenditure: 3.4,
    educationExpenditure: 5,
    forestArea: 36.4,
    accessElectricity: 49
  },
  {
    id: "646",
    code: "RW",
    name: "Rwanda",
    population: 14,
    gdpPerCapita: 2359,
    co2Emissions: 0.1,
    lifeExpectancy: 69.6,
    humanDevIndex: 0.534,
    internetUsers: 30,
    renewableEnergy: 84,
    urbanPopulation: 17.6,
    healthExpenditure: 7.5,
    educationExpenditure: 3.1,
    forestArea: 28.8,
    accessElectricity: 48
  },
  // Asia
  {
    id: "004",
    code: "AF",
    name: "Afghanistan",
    population: 41,
    gdpPerCapita: 2065,
    co2Emissions: 0.2,
    lifeExpectancy: 62,
    humanDevIndex: 0.478,
    internetUsers: 18,
    renewableEnergy: 45,
    urbanPopulation: 26.3,
    healthExpenditure: 18.2,
    educationExpenditure: 4.1,
    forestArea: 1.9,
    accessElectricity: 97.7
  },
  {
    id: "104",
    code: "MM",
    name: "Myanmar",
    population: 55,
    gdpPerCapita: 5699,
    co2Emissions: 0.6,
    lifeExpectancy: 67.8,
    humanDevIndex: 0.585,
    internetUsers: 44,
    renewableEnergy: 51,
    urbanPopulation: 31.4,
    healthExpenditure: 4.8,
    educationExpenditure: 2,
    forestArea: 42.2,
    accessElectricity: 70
  },
  {
    id: "408",
    code: "KP",
    name: "North Korea",
    population: 26,
    gdpPerCapita: 1800,
    co2Emissions: 2,
    lifeExpectancy: 72.6,
    humanDevIndex: 0.733,
    internetUsers: 0,
    renewableEnergy: 12,
    urbanPopulation: 63,
    healthExpenditure: 6,
    educationExpenditure: 4,
    forestArea: 41,
    accessElectricity: 26
  },
  {
    id: "496",
    code: "MN",
    name: "Mongolia",
    population: 3.4,
    gdpPerCapita: 12896,
    co2Emissions: 14,
    lifeExpectancy: 70.9,
    humanDevIndex: 0.739,
    internetUsers: 84,
    renewableEnergy: 7,
    urbanPopulation: 68.8,
    healthExpenditure: 4,
    educationExpenditure: 4.7,
    forestArea: 7.1,
    accessElectricity: 100
  },
  {
    id: "144",
    code: "LK",
    name: "Sri Lanka",
    population: 22,
    gdpPerCapita: 14509,
    co2Emissions: 1,
    lifeExpectancy: 77.4,
    humanDevIndex: 0.782,
    internetUsers: 47,
    renewableEnergy: 51,
    urbanPopulation: 18.9,
    healthExpenditure: 3.8,
    educationExpenditure: 2.1,
    forestArea: 29.4,
    accessElectricity: 100
  },
  {
    id: "398",
    code: "KZ",
    name: "Kazakhstan",
    population: 19,
    gdpPerCapita: 30500,
    co2Emissions: 13.2,
    lifeExpectancy: 74.4,
    humanDevIndex: 0.811,
    internetUsers: 91,
    renewableEnergy: 2,
    urbanPopulation: 57.8,
    healthExpenditure: 2.8,
    educationExpenditure: 2.9,
    forestArea: 1.2,
    accessElectricity: 100
  },
  {
    id: "860",
    code: "UZ",
    name: "Uzbekistan",
    population: 35,
    gdpPerCapita: 9127,
    co2Emissions: 3.5,
    lifeExpectancy: 73.8,
    humanDevIndex: 0.727,
    internetUsers: 71,
    renewableEnergy: 11,
    urbanPopulation: 50.4,
    healthExpenditure: 6.8,
    educationExpenditure: 5.3,
    forestArea: 7.7,
    accessElectricity: 100
  },
  // Latin America
  {
    id: "192",
    code: "CU",
    name: "Cuba",
    population: 11,
    gdpPerCapita: 9478,
    co2Emissions: 2.3,
    lifeExpectancy: 79,
    humanDevIndex: 0.764,
    internetUsers: 71,
    renewableEnergy: 32,
    urbanPopulation: 77.2,
    healthExpenditure: 11.7,
    educationExpenditure: 12.8,
    forestArea: 33,
    accessElectricity: 100
  },
  {
    id: "218",
    code: "EC",
    name: "Ecuador",
    population: 18,
    gdpPerCapita: 12171,
    co2Emissions: 2.3,
    lifeExpectancy: 77.9,
    humanDevIndex: 0.74,
    internetUsers: 70,
    renewableEnergy: 31,
    urbanPopulation: 64.2,
    healthExpenditure: 8.3,
    educationExpenditure: 4.4,
    forestArea: 50.1,
    accessElectricity: 100
  },
  {
    id: "320",
    code: "GT",
    name: "Guatemala",
    population: 18,
    gdpPerCapita: 9547,
    co2Emissions: 1,
    lifeExpectancy: 74.3,
    humanDevIndex: 0.627,
    internetUsers: 51,
    renewableEnergy: 62,
    urbanPopulation: 52.4,
    healthExpenditure: 5.8,
    educationExpenditure: 3.4,
    forestArea: 33,
    accessElectricity: 98
  },
  {
    id: "068",
    code: "BO",
    name: "Bolivia",
    population: 12,
    gdpPerCapita: 9484,
    co2Emissions: 1.8,
    lifeExpectancy: 72.1,
    humanDevIndex: 0.692,
    internetUsers: 66,
    renewableEnergy: 24,
    urbanPopulation: 70.4,
    healthExpenditure: 6.9,
    educationExpenditure: 7.3,
    forestArea: 50.1,
    accessElectricity: 99.3
  },
  {
    id: "340",
    code: "HN",
    name: "Honduras",
    population: 10,
    gdpPerCapita: 6289,
    co2Emissions: 1,
    lifeExpectancy: 75.3,
    humanDevIndex: 0.621,
    internetUsers: 48,
    renewableEnergy: 61,
    urbanPopulation: 59,
    healthExpenditure: 7.9,
    educationExpenditure: 6.1,
    forestArea: 38.1,
    accessElectricity: 94
  },
  {
    id: "600",
    code: "PY",
    name: "Paraguay",
    population: 7,
    gdpPerCapita: 15030,
    co2Emissions: 1.1,
    lifeExpectancy: 74.3,
    humanDevIndex: 0.717,
    internetUsers: 77,
    renewableEnergy: 78,
    urbanPopulation: 62.5,
    healthExpenditure: 7.6,
    educationExpenditure: 3.4,
    forestArea: 38.6,
    accessElectricity: 100
  },
  {
    id: "858",
    code: "UY",
    name: "Uruguay",
    population: 3.5,
    gdpPerCapita: 25041,
    co2Emissions: 2,
    lifeExpectancy: 78.4,
    humanDevIndex: 0.83,
    internetUsers: 87,
    renewableEnergy: 55,
    urbanPopulation: 95.6,
    healthExpenditure: 9.3,
    educationExpenditure: 5,
    forestArea: 10.5,
    accessElectricity: 100
  },
  {
    id: "188",
    code: "CR",
    name: "Costa Rica",
    population: 5,
    gdpPerCapita: 23101,
    co2Emissions: 1.5,
    lifeExpectancy: 80.8,
    humanDevIndex: 0.809,
    internetUsers: 81,
    renewableEnergy: 73,
    urbanPopulation: 81.4,
    healthExpenditure: 7.3,
    educationExpenditure: 6.7,
    forestArea: 59,
    accessElectricity: 100
  },
  {
    id: "591",
    code: "PA",
    name: "Panama",
    population: 4.4,
    gdpPerCapita: 35317,
    co2Emissions: 2.5,
    lifeExpectancy: 79.2,
    humanDevIndex: 0.805,
    internetUsers: 68,
    renewableEnergy: 35,
    urbanPopulation: 68.4,
    healthExpenditure: 7.3,
    educationExpenditure: 3.2,
    forestArea: 62.1,
    accessElectricity: 95
  }
], ci = [
  {
    id: "humanDevIndex",
    name: "Human Development Index",
    unit: "",
    description: "UN composite index of life expectancy, education, and income",
    colorScale: ["#fee5d9", "#fcae91", "#cb181d"],
    domain: [0.4, 1],
    accessor: (a) => a.humanDevIndex,
    format: (a) => a.toFixed(3)
  },
  {
    id: "gdpPerCapita",
    name: "GDP per Capita (PPP)",
    unit: "$",
    description: "Purchasing power parity adjusted GDP per person",
    colorScale: ["#edf8e9", "#74c476", "#006d2c"],
    domain: [1e3, 8e4],
    accessor: (a) => a.gdpPerCapita,
    format: (a) => `$${(a / 1e3).toFixed(1)}k`
  },
  {
    id: "co2Emissions",
    name: "CO₂ Emissions",
    unit: "t/capita",
    description: "Carbon dioxide emissions per capita",
    colorScale: ["#f7fbff", "#6baed6", "#08306b"],
    domain: [0, 20],
    accessor: (a) => a.co2Emissions,
    format: (a) => `${a.toFixed(1)}t`
  },
  {
    id: "lifeExpectancy",
    name: "Life Expectancy",
    unit: "years",
    description: "Average life expectancy at birth",
    colorScale: ["#feedde", "#fdbe85", "#d94701"],
    domain: [55, 85],
    accessor: (a) => a.lifeExpectancy,
    format: (a) => `${a.toFixed(1)} yrs`
  },
  {
    id: "renewableEnergy",
    name: "Renewable Energy",
    unit: "%",
    description: "Share of renewable energy in total energy consumption",
    colorScale: ["#f7fcf5", "#74c476", "#00441b"],
    domain: [0, 100],
    accessor: (a) => a.renewableEnergy,
    format: (a) => `${a.toFixed(0)}%`
  },
  {
    id: "internetUsers",
    name: "Internet Penetration",
    unit: "%",
    description: "Percentage of population using the internet",
    colorScale: ["#f2f0f7", "#9e9ac8", "#54278f"],
    domain: [0, 100],
    accessor: (a) => a.internetUsers,
    format: (a) => `${a.toFixed(0)}%`
  },
  {
    id: "urbanPopulation",
    name: "Urbanization",
    unit: "%",
    description: "Percentage of population living in urban areas",
    colorScale: ["#fff5eb", "#fd8d3c", "#7f2704"],
    domain: [15, 100],
    accessor: (a) => a.urbanPopulation,
    format: (a) => `${a.toFixed(0)}%`
  },
  {
    id: "healthExpenditure",
    name: "Health Spending",
    unit: "% GDP",
    description: "Total health expenditure as percentage of GDP",
    colorScale: ["#fff5f0", "#fb6a4a", "#99000d"],
    domain: [2, 18],
    accessor: (a) => a.healthExpenditure,
    format: (a) => `${a.toFixed(1)}%`
  },
  {
    id: "forestArea",
    name: "Forest Coverage",
    unit: "%",
    description: "Forest area as percentage of total land area",
    colorScale: ["#f7fcf5", "#41ab5d", "#00441b"],
    domain: [0, 75],
    accessor: (a) => a.forestArea,
    format: (a) => `${a.toFixed(0)}%`
  },
  {
    id: "accessElectricity",
    name: "Electricity Access",
    unit: "%",
    description: "Percentage of population with access to electricity",
    colorScale: ["#ffffd4", "#fed98e", "#cc4c02"],
    domain: [15, 100],
    accessor: (a) => a.accessElectricity,
    format: (a) => `${a.toFixed(0)}%`
  },
  {
    id: "population",
    name: "Population",
    unit: "millions",
    description: "Total population",
    colorScale: ["#fff7bc", "#fec44f", "#d95f0e"],
    domain: [1, 1500],
    accessor: (a) => a.population,
    format: (a) => `${Number(a.toFixed(1))}M`
  },
  {
    id: "educationExpenditure",
    name: "Education Spending",
    unit: "% GDP",
    description: "Government expenditure on education as percentage of GDP",
    colorScale: ["#edf8fb", "#7bccc4", "#0868ac"],
    domain: [1, 10],
    accessor: (a) => a.educationExpenditure,
    format: (a) => `${a.toFixed(1)}%`
  }
];
function Zn(a, e) {
  const [t, i] = a.domain;
  return Math.max(0, Math.min(1, (e - t) / (i - t)));
}
const Kn = {
  // North America
  US: "840",
  USA: "840",
  "UNITED STATES": "840",
  AMERICA: "840",
  CA: "124",
  CAN: "124",
  CANADA: "124",
  MX: "484",
  MEX: "484",
  MEXICO: "484",
  // Europe
  DE: "276",
  DEU: "276",
  GERMANY: "276",
  DEUTSCHLAND: "276",
  FR: "250",
  FRA: "250",
  FRANCE: "250",
  GB: "826",
  GBR: "826",
  UK: "826",
  "UNITED KINGDOM": "826",
  BRITAIN: "826",
  ENGLAND: "826",
  IT: "380",
  ITA: "380",
  ITALY: "380",
  ES: "724",
  ESP: "724",
  SPAIN: "724",
  PT: "620",
  PRT: "620",
  PORTUGAL: "620",
  NL: "528",
  NLD: "528",
  NETHERLANDS: "528",
  HOLLAND: "528",
  BE: "056",
  BEL: "056",
  BELGIUM: "056",
  AT: "040",
  AUT: "040",
  AUSTRIA: "040",
  CH: "756",
  CHE: "756",
  SWITZERLAND: "756",
  PL: "616",
  POL: "616",
  POLAND: "616",
  SE: "752",
  SWE: "752",
  SWEDEN: "752",
  NO: "578",
  NOR: "578",
  NORWAY: "578",
  DK: "208",
  DNK: "208",
  DENMARK: "208",
  FI: "246",
  FIN: "246",
  FINLAND: "246",
  IE: "372",
  IRL: "372",
  IRELAND: "372",
  GR: "300",
  GRC: "300",
  GREECE: "300",
  CZ: "203",
  CZE: "203",
  "CZECH REPUBLIC": "203",
  CZECHIA: "203",
  RO: "642",
  ROU: "642",
  ROMANIA: "642",
  HU: "348",
  HUN: "348",
  HUNGARY: "348",
  UA: "804",
  UKR: "804",
  UKRAINE: "804",
  RU: "643",
  RUS: "643",
  RUSSIA: "643",
  "RUSSIAN FEDERATION": "643",
  // Asia
  CN: "156",
  CHN: "156",
  CHINA: "156",
  JP: "392",
  JPN: "392",
  JAPAN: "392",
  KR: "410",
  KOR: "410",
  "SOUTH KOREA": "410",
  KOREA: "410",
  IN: "356",
  IND: "356",
  INDIA: "356",
  ID: "360",
  IDN: "360",
  INDONESIA: "360",
  TH: "764",
  THA: "764",
  THAILAND: "764",
  VN: "704",
  VNM: "704",
  VIETNAM: "704",
  PH: "608",
  PHL: "608",
  PHILIPPINES: "608",
  MY: "458",
  MYS: "458",
  MALAYSIA: "458",
  SG: "702",
  SGP: "702",
  SINGAPORE: "702",
  PK: "586",
  PAK: "586",
  PAKISTAN: "586",
  BD: "050",
  BGD: "050",
  BANGLADESH: "050",
  TR: "792",
  TUR: "792",
  TURKEY: "792",
  TURKIYE: "792",
  SA: "682",
  SAU: "682",
  "SAUDI ARABIA": "682",
  AE: "784",
  ARE: "784",
  UAE: "784",
  "UNITED ARAB EMIRATES": "784",
  IL: "376",
  ISR: "376",
  ISRAEL: "376",
  IR: "364",
  IRN: "364",
  IRAN: "364",
  IQ: "368",
  IRQ: "368",
  IRAQ: "368",
  // Oceania
  AU: "036",
  AUS: "036",
  AUSTRALIA: "036",
  NZ: "554",
  NZL: "554",
  "NEW ZEALAND": "554",
  // South America
  BR: "076",
  BRA: "076",
  BRAZIL: "076",
  AR: "032",
  ARG: "032",
  ARGENTINA: "032",
  CL: "152",
  CHL: "152",
  CHILE: "152",
  CO: "170",
  COL: "170",
  COLOMBIA: "170",
  PE: "604",
  PER: "604",
  PERU: "604",
  VE: "862",
  VEN: "862",
  VENEZUELA: "862",
  // Africa
  ZA: "710",
  ZAF: "710",
  "SOUTH AFRICA": "710",
  EG: "818",
  EGY: "818",
  EGYPT: "818",
  NG: "566",
  NGA: "566",
  NIGERIA: "566",
  KE: "404",
  KEN: "404",
  KENYA: "404",
  ET: "231",
  ETH: "231",
  ETHIOPIA: "231",
  MA: "504",
  MAR: "504",
  MOROCCO: "504",
  DZ: "012",
  DZA: "012",
  ALGERIA: "012",
  TN: "788",
  TUN: "788",
  TUNISIA: "788",
  GH: "288",
  GHA: "288",
  GHANA: "288"
};
function nr(a) {
  const e = a.toUpperCase().trim();
  return /^\d{1,3}$/.test(a) ? a.padStart(3, "0") : Kn[e] || a;
}
function jr(a) {
  const e = {};
  return a instanceof Map ? a.forEach((t, i) => {
    e[nr(i)] = t;
  }) : Object.entries(a).forEach(([t, i]) => {
    e[nr(t)] = i;
  }), e;
}
const or = {
  "%": (a) => `${a.toFixed(1)}%`,
  $: (a) => `$${a.toLocaleString()}`,
  years: (a) => `${a.toFixed(1)} yrs`,
  "% GDP": (a) => `${a.toFixed(1)}%`,
  "% of GDP": (a) => `${a.toFixed(1)}%`,
  index: (a) => a.toFixed(3),
  "": (a) => a.toFixed(3)
}, Qn = ["per capita", "per 100", "per 1000"];
function Et(a) {
  return or[a] ? or[a] : Qn.some((e) => a.includes(e)) ? (e) => `${e.toFixed(1)}` : (e) => {
    const t = Number.isInteger(e) ? e.toLocaleString() : e.toFixed(1);
    return a ? `${t} ${a}` : t;
  };
}
function Wa(a, e, t) {
  return (t ?? Et(e))(a);
}
function $e(a) {
  if (a === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return a;
}
function Yr(a, e) {
  a.prototype = Object.create(e.prototype), a.prototype.constructor = a, a.__proto__ = e;
}
var me = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, At = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Di, ee, V, ye = 1e8, U = 1 / ye, wi = Math.PI * 2, Jn = wi / 4, eo = 0, qr = Math.sqrt, to = Math.cos, io = Math.sin, K = function(e) {
  return typeof e == "string";
}, W = function(e) {
  return typeof e == "function";
}, Ie = function(e) {
  return typeof e == "number";
}, Oi = function(e) {
  return typeof e > "u";
}, Ae = function(e) {
  return typeof e == "object";
}, se = function(e) {
  return e !== !1;
}, Ri = function() {
  return typeof window < "u";
}, Bt = function(e) {
  return W(e) || K(e);
}, Wr = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, ie = Array.isArray, ro = /random\([^)]+\)/g, no = /,\s*/g, sr = /(?:-?\.?\d|\.)+/gi, Xr = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, at = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, hi = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, Zr = /[+-]=-?[.\d]+/, oo = /[^,'"\[\]\s]+/gi, so = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, j, Se, _i, zi, ge = {}, Kt = {}, Kr, Qr = function(e) {
  return (Kt = pt(e, ge)) && he;
}, Ni = function(e, t) {
  return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()");
}, kt = function(e, t) {
  return !t && console.warn(e);
}, Jr = function(e, t) {
  return e && (ge[e] = t) && Kt && (Kt[e] = t) || ge;
}, $t = function() {
  return 0;
}, ao = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, qt = {
  suppressEvents: !0,
  kill: !1
}, lo = {
  suppressEvents: !0
}, Ui = {}, Ne = [], Ei = {}, en, de = {}, di = {}, ar = 30, Wt = [], Bi = "", Gi = function(e) {
  var t = e[0], i, r;
  if (Ae(t) || W(t) || (e = [e]), !(i = (t._gsap || {}).harness)) {
    for (r = Wt.length; r-- && !Wt[r].targetTest(t); )
      ;
    i = Wt[r];
  }
  for (r = e.length; r--; )
    e[r] && (e[r]._gsap || (e[r]._gsap = new En(e[r], i))) || e.splice(r, 1);
  return e;
}, Qe = function(e) {
  return e._gsap || Gi(ve(e))[0]._gsap;
}, tn = function(e, t, i) {
  return (i = e[t]) && W(i) ? e[t]() : Oi(i) && e.getAttribute && e.getAttribute(t) || i;
}, ae = function(e, t) {
  return (e = e.split(",")).forEach(t) || e;
}, X = function(e) {
  return Math.round(e * 1e5) / 1e5 || 0;
}, H = function(e) {
  return Math.round(e * 1e7) / 1e7 || 0;
}, ht = function(e, t) {
  var i = t.charAt(0), r = parseFloat(t.substr(2));
  return e = parseFloat(e), i === "+" ? e + r : i === "-" ? e - r : i === "*" ? e * r : e / r;
}, co = function(e, t) {
  for (var i = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < i; )
    ;
  return r < i;
}, Qt = function() {
  var e = Ne.length, t = Ne.slice(0), i, r;
  for (Ei = {}, Ne.length = 0, i = 0; i < e; i++)
    r = t[i], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Vi = function(e) {
  return !!(e._initted || e._startAt || e.add);
}, rn = function(e, t, i, r) {
  Ne.length && !ee && Qt(), e.render(t, i, !!(ee && t < 0 && Vi(e))), Ne.length && !ee && Qt();
}, nn = function(e) {
  var t = parseFloat(e);
  return (t || t === 0) && (e + "").match(oo).length < 2 ? t : K(e) ? e.trim() : e;
}, on = function(e) {
  return e;
}, be = function(e, t) {
  for (var i in t)
    i in e || (e[i] = t[i]);
  return e;
}, ho = function(e) {
  return function(t, i) {
    for (var r in i)
      r in t || r === "duration" && e || r === "ease" || (t[r] = i[r]);
  };
}, pt = function(e, t) {
  for (var i in t)
    e[i] = t[i];
  return e;
}, lr = function a(e, t) {
  for (var i in t)
    i !== "__proto__" && i !== "constructor" && i !== "prototype" && (e[i] = Ae(t[i]) ? a(e[i] || (e[i] = {}), t[i]) : t[i]);
  return e;
}, Jt = function(e, t) {
  var i = {}, r;
  for (r in e)
    r in t || (i[r] = e[r]);
  return i;
}, Ct = function(e) {
  var t = e.parent || j, i = e.keyframes ? ho(ie(e.keyframes)) : be;
  if (se(e.inherit))
    for (; t; )
      i(e, t.vars.defaults), t = t.parent || t._dp;
  return e;
}, uo = function(e, t) {
  for (var i = e.length, r = i === t.length; r && i-- && e[i] === t[i]; )
    ;
  return i < 0;
}, sn = function(e, t, i, r, n) {
  var o = e[r], s;
  if (n)
    for (s = t[n]; o && o[n] > s; )
      o = o._prev;
  return o ? (t._next = o._next, o._next = t) : (t._next = e[i], e[i] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = o, t.parent = t._dp = e, t;
}, si = function(e, t, i, r) {
  i === void 0 && (i = "_first"), r === void 0 && (r = "_last");
  var n = t._prev, o = t._next;
  n ? n._next = o : e[i] === t && (e[i] = o), o ? o._prev = n : e[r] === t && (e[r] = n), t._next = t._prev = t.parent = null;
}, Be = function(e, t) {
  e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, Je = function(e, t) {
  if (e && (!t || t._end > e._dur || t._start < 0))
    for (var i = e; i; )
      i._dirty = 1, i = i.parent;
  return e;
}, po = function(e) {
  for (var t = e.parent; t && t.parent; )
    t._dirty = 1, t.totalDuration(), t = t.parent;
  return e;
}, Ci = function(e, t, i, r) {
  return e._startAt && (ee ? e._startAt.revert(qt) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
}, fo = function a(e) {
  return !e || e._ts && a(e.parent);
}, cr = function(e) {
  return e._repeat ? ft(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, ft = function(e, t) {
  var i = Math.floor(e = H(e / t));
  return e && i === e ? i - 1 : i;
}, ei = function(e, t) {
  return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}, ai = function(e) {
  return e._end = H(e._start + (e._tDur / Math.abs(e._ts || e._rts || U) || 0));
}, li = function(e, t) {
  var i = e._dp;
  return i && i.smoothChildTiming && e._ts && (e._start = H(i._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), ai(e), i._dirty || Je(i, e)), e;
}, an = function(e, t) {
  var i;
  if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (i = ei(e.rawTime(), t), (!t._dur || Nt(0, t.totalDuration(), i) - t._tTime > U) && t.render(i, !0)), Je(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
    if (e._dur < e.duration())
      for (i = e; i._dp; )
        i.rawTime() >= 0 && i.totalTime(i._tTime), i = i._dp;
    e._zTime = -U;
  }
}, Pe = function(e, t, i, r) {
  return t.parent && Be(t), t._start = H((Ie(i) ? i : !i && ti(t) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : i || e !== j ? xe(e, i, t) : e._time) + t._delay), t._end = H(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), sn(e, t, "_first", "_last", e._sort ? "_start" : 0), ti(t) || (e._recent = t), r || an(e, t), e._ts < 0 && li(e, e._tTime), e;
}, ln = function(e, t) {
  return (ge.ScrollTrigger || Ni("scrollTrigger", t)) && ge.ScrollTrigger.create(t, e);
}, cn = function(e, t, i, r, n) {
  if (ji(e, t, n), !e._initted)
    return 1;
  if (!i && e._pt && !ee && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && en !== ue.frame)
    return Ne.push(e), e._lazy = [n, r], 1;
}, mo = function a(e) {
  var t = e.parent;
  return t && t._ts && t._initted && !t._lock && (t.rawTime() < 0 || a(t));
}, ti = function(e) {
  var t = e.data;
  return t === "isFromStart" || t === "isStart";
}, go = function(e, t, i, r) {
  var n = e.ratio, o = t < 0 || !t && (!e._start && mo(e) && !(!e._initted && ti(e)) || (e._ts < 0 || e._dp._ts < 0) && !ti(e)) ? 0 : 1, s = e._rDelay, l = 0, h, c, d;
  if (s && e._repeat && (l = Nt(0, e._tDur, t), c = ft(l, s), e._yoyo && c & 1 && (o = 1 - o), c !== ft(e._tTime, s) && (n = 1 - o, e.vars.repeatRefresh && e._initted && e.invalidate())), o !== n || ee || r || e._zTime === U || !t && e._zTime) {
    if (!e._initted && cn(e, t, r, i, l))
      return;
    for (d = e._zTime, e._zTime = t || (i ? U : 0), i || (i = t && !d), e.ratio = o, e._from && (o = 1 - o), e._time = 0, e._tTime = l, h = e._pt; h; )
      h.r(o, h.d), h = h._next;
    t < 0 && Ci(e, t, i, !0), e._onUpdate && !i && pe(e, "onUpdate"), l && e._repeat && !i && e.parent && pe(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === o && (o && Be(e, 1), !i && !ee && (pe(e, o ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
  } else e._zTime || (e._zTime = t);
}, bo = function(e, t, i) {
  var r;
  if (i > t)
    for (r = e._first; r && r._start <= i; ) {
      if (r.data === "isPause" && r._start > t)
        return r;
      r = r._next;
    }
  else
    for (r = e._last; r && r._start >= i; ) {
      if (r.data === "isPause" && r._start < t)
        return r;
      r = r._prev;
    }
}, mt = function(e, t, i, r) {
  var n = e._repeat, o = H(t) || 0, s = e._tTime / e._tDur;
  return s && !r && (e._time *= o / e._dur), e._dur = o, e._tDur = n ? n < 0 ? 1e10 : H(o * (n + 1) + e._rDelay * n) : o, s > 0 && !r && li(e, e._tTime = e._tDur * s), e.parent && ai(e), i || Je(e.parent, e), e;
}, hr = function(e) {
  return e instanceof oe ? Je(e) : mt(e, e._dur);
}, xo = {
  _start: 0,
  endTime: $t,
  totalDuration: $t
}, xe = function a(e, t, i) {
  var r = e.labels, n = e._recent || xo, o = e.duration() >= ye ? n.endTime(!1) : e._dur, s, l, h;
  return K(t) && (isNaN(t) || t in r) ? (l = t.charAt(0), h = t.substr(-1) === "%", s = t.indexOf("="), l === "<" || l === ">" ? (s >= 0 && (t = t.replace(/=/, "")), (l === "<" ? n._start : n.endTime(n._repeat >= 0)) + (parseFloat(t.substr(1)) || 0) * (h ? (s < 0 ? n : i).totalDuration() / 100 : 1)) : s < 0 ? (t in r || (r[t] = o), r[t]) : (l = parseFloat(t.charAt(s - 1) + t.substr(s + 1)), h && i && (l = l / 100 * (ie(i) ? i[0] : i).totalDuration()), s > 1 ? a(e, t.substr(0, s - 1), i) + l : o + l)) : t == null ? o : +t;
}, St = function(e, t, i) {
  var r = Ie(t[1]), n = (r ? 2 : 1) + (e < 2 ? 0 : 1), o = t[n], s, l;
  if (r && (o.duration = t[1]), o.parent = i, e) {
    for (s = o, l = i; l && !("immediateRender" in s); )
      s = l.vars.defaults || {}, l = se(l.vars.inherit) && l.parent;
    o.immediateRender = se(s.immediateRender), e < 2 ? o.runBackwards = 1 : o.startAt = t[n - 1];
  }
  return new Z(t[0], o, t[n + 1]);
}, He = function(e, t) {
  return e || e === 0 ? t(e) : t;
}, Nt = function(e, t, i) {
  return i < e ? e : i > t ? t : i;
}, te = function(e, t) {
  return !K(e) || !(t = so.exec(e)) ? "" : t[1];
}, yo = function(e, t, i) {
  return He(i, function(r) {
    return Nt(e, t, r);
  });
}, Si = [].slice, hn = function(e, t) {
  return e && Ae(e) && "length" in e && (!t && !e.length || e.length - 1 in e && Ae(e[0])) && !e.nodeType && e !== Se;
}, vo = function(e, t, i) {
  return i === void 0 && (i = []), e.forEach(function(r) {
    var n;
    return K(r) && !t || hn(r, 1) ? (n = i).push.apply(n, ve(r)) : i.push(r);
  }) || i;
}, ve = function(e, t, i) {
  return V && !t && V.selector ? V.selector(e) : K(e) && !i && (_i || !gt()) ? Si.call((t || zi).querySelectorAll(e), 0) : ie(e) ? vo(e, i) : hn(e) ? Si.call(e, 0) : e ? [e] : [];
}, Pi = function(e) {
  return e = ve(e)[0] || kt("Invalid scope") || {}, function(t) {
    var i = e.current || e.nativeElement || e;
    return ve(t, i.querySelectorAll ? i : i === e ? kt("Invalid scope") || zi.createElement("div") : e);
  };
}, dn = function(e) {
  return e.sort(function() {
    return 0.5 - Math.random();
  });
}, un = function(e) {
  if (W(e))
    return e;
  var t = Ae(e) ? e : {
    each: e
  }, i = et(t.ease), r = t.from || 0, n = parseFloat(t.base) || 0, o = {}, s = r > 0 && r < 1, l = isNaN(r) || s, h = t.axis, c = r, d = r;
  return K(r) ? c = d = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !s && l && (c = r[0], d = r[1]), function(u, f, m) {
    var p = (m || t).length, g = o[p], y, b, x, w, _, P, E, C, S;
    if (!g) {
      if (S = t.grid === "auto" ? 0 : (t.grid || [1, ye])[1], !S) {
        for (E = -ye; E < (E = m[S++].getBoundingClientRect().left) && S < p; )
          ;
        S < p && S--;
      }
      for (g = o[p] = [], y = l ? Math.min(S, p) * c - 0.5 : r % S, b = S === ye ? 0 : l ? p * d / S - 0.5 : r / S | 0, E = 0, C = ye, P = 0; P < p; P++)
        x = P % S - y, w = b - (P / S | 0), g[P] = _ = h ? Math.abs(h === "y" ? w : x) : qr(x * x + w * w), _ > E && (E = _), _ < C && (C = _);
      r === "random" && dn(g), g.max = E - C, g.min = C, g.v = p = (parseFloat(t.amount) || parseFloat(t.each) * (S > p ? p - 1 : h ? h === "y" ? p / S : S : Math.max(S, p / S)) || 0) * (r === "edges" ? -1 : 1), g.b = p < 0 ? n - p : n, g.u = te(t.amount || t.each) || 0, i = i && p < 0 ? Io(i) : i;
    }
    return p = (g[u] - g.min) / g.max || 0, H(g.b + (i ? i(p) : p) * g.v) + g.u;
  };
}, Ti = function(e) {
  var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
  return function(i) {
    var r = H(Math.round(parseFloat(i) / e) * e * t);
    return (r - r % 1) / t + (Ie(i) ? 0 : te(i));
  };
}, pn = function(e, t) {
  var i = ie(e), r, n;
  return !i && Ae(e) && (r = i = e.radius || ye, e.values ? (e = ve(e.values), (n = !Ie(e[0])) && (r *= r)) : e = Ti(e.increment)), He(t, i ? W(e) ? function(o) {
    return n = e(o), Math.abs(n - o) <= r ? n : o;
  } : function(o) {
    for (var s = parseFloat(n ? o.x : o), l = parseFloat(n ? o.y : 0), h = ye, c = 0, d = e.length, u, f; d--; )
      n ? (u = e[d].x - s, f = e[d].y - l, u = u * u + f * f) : u = Math.abs(e[d] - s), u < h && (h = u, c = d);
    return c = !r || h <= r ? e[c] : o, n || c === o || Ie(o) ? c : c + te(o);
  } : Ti(e));
}, fn = function(e, t, i, r) {
  return He(ie(e) ? !t : i === !0 ? !!(i = 0) : !r, function() {
    return ie(e) ? e[~~(Math.random() * e.length)] : (i = i || 1e-5) && (r = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((e - i / 2 + Math.random() * (t - e + i * 0.99)) / i) * i * r) / r;
  });
}, wo = function() {
  for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++)
    t[i] = arguments[i];
  return function(r) {
    return t.reduce(function(n, o) {
      return o(n);
    }, r);
  };
}, _o = function(e, t) {
  return function(i) {
    return e(parseFloat(i)) + (t || te(i));
  };
}, Eo = function(e, t, i) {
  return gn(e, t, 0, 1, i);
}, mn = function(e, t, i) {
  return He(i, function(r) {
    return e[~~t(r)];
  });
}, Co = function a(e, t, i) {
  var r = t - e;
  return ie(e) ? mn(e, a(0, e.length), t) : He(i, function(n) {
    return (r + (n - e) % r) % r + e;
  });
}, So = function a(e, t, i) {
  var r = t - e, n = r * 2;
  return ie(e) ? mn(e, a(0, e.length - 1), t) : He(i, function(o) {
    return o = (n + (o - e) % n) % n || 0, e + (o > r ? n - o : o);
  });
}, Lt = function(e) {
  return e.replace(ro, function(t) {
    var i = t.indexOf("[") + 1, r = t.substring(i || 7, i ? t.indexOf("]") : t.length - 1).split(no);
    return fn(i ? r : +r[0], i ? 0 : +r[1], +r[2] || 1e-5);
  });
}, gn = function(e, t, i, r, n) {
  var o = t - e, s = r - i;
  return He(n, function(l) {
    return i + ((l - e) / o * s || 0);
  });
}, Po = function a(e, t, i, r) {
  var n = isNaN(e + t) ? 0 : function(f) {
    return (1 - f) * e + f * t;
  };
  if (!n) {
    var o = K(e), s = {}, l, h, c, d, u;
    if (i === !0 && (r = 1) && (i = null), o)
      e = {
        p: e
      }, t = {
        p: t
      };
    else if (ie(e) && !ie(t)) {
      for (c = [], d = e.length, u = d - 2, h = 1; h < d; h++)
        c.push(a(e[h - 1], e[h]));
      d--, n = function(m) {
        m *= d;
        var p = Math.min(u, ~~m);
        return c[p](m - p);
      }, i = t;
    } else r || (e = pt(ie(e) ? [] : {}, e));
    if (!c) {
      for (l in t)
        Hi.call(s, e, l, "get", t[l]);
      n = function(m) {
        return Wi(m, s) || (o ? e.p : e);
      };
    }
  }
  return He(i, n);
}, dr = function(e, t, i) {
  var r = e.labels, n = ye, o, s, l;
  for (o in r)
    s = r[o] - t, s < 0 == !!i && s && n > (s = Math.abs(s)) && (l = o, n = s);
  return l;
}, pe = function(e, t, i) {
  var r = e.vars, n = r[t], o = V, s = e._ctx, l, h, c;
  if (n)
    return l = r[t + "Params"], h = r.callbackScope || e, i && Ne.length && Qt(), s && (V = s), c = l ? n.apply(h, l) : n.call(h), V = o, c;
}, wt = function(e) {
  return Be(e), e.scrollTrigger && e.scrollTrigger.kill(!!ee), e.progress() < 1 && pe(e, "onInterrupt"), e;
}, lt, bn = [], xn = function(e) {
  if (e)
    if (e = !e.name && e.default || e, Ri() || e.headless) {
      var t = e.name, i = W(e), r = t && !i && e.init ? function() {
        this._props = [];
      } : e, n = {
        init: $t,
        render: Wi,
        add: Hi,
        kill: Vo,
        modifier: Go,
        rawVars: 0
      }, o = {
        targetTest: 0,
        get: 0,
        getSetter: qi,
        aliases: {},
        register: 0
      };
      if (gt(), e !== r) {
        if (de[t])
          return;
        be(r, be(Jt(e, n), o)), pt(r.prototype, pt(n, Jt(e, o))), de[r.prop = t] = r, e.targetTest && (Wt.push(r), Ui[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin";
      }
      Jr(t, r), e.register && e.register(he, r, le);
    } else
      bn.push(e);
}, B = 255, _t = {
  aqua: [0, B, B],
  lime: [0, B, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, B],
  navy: [0, 0, 128],
  white: [B, B, B],
  olive: [128, 128, 0],
  yellow: [B, B, 0],
  orange: [B, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [B, 0, 0],
  pink: [B, 192, 203],
  cyan: [0, B, B],
  transparent: [B, B, B, 0]
}, ui = function(e, t, i) {
  return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (i - t) * e * 6 : e < 0.5 ? i : e * 3 < 2 ? t + (i - t) * (2 / 3 - e) * 6 : t) * B + 0.5 | 0;
}, yn = function(e, t, i) {
  var r = e ? Ie(e) ? [e >> 16, e >> 8 & B, e & B] : 0 : _t.black, n, o, s, l, h, c, d, u, f, m;
  if (!r) {
    if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), _t[e])
      r = _t[e];
    else if (e.charAt(0) === "#") {
      if (e.length < 6 && (n = e.charAt(1), o = e.charAt(2), s = e.charAt(3), e = "#" + n + n + o + o + s + s + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9)
        return r = parseInt(e.substr(1, 6), 16), [r >> 16, r >> 8 & B, r & B, parseInt(e.substr(7), 16) / 255];
      e = parseInt(e.substr(1), 16), r = [e >> 16, e >> 8 & B, e & B];
    } else if (e.substr(0, 3) === "hsl") {
      if (r = m = e.match(sr), !t)
        l = +r[0] % 360 / 360, h = +r[1] / 100, c = +r[2] / 100, o = c <= 0.5 ? c * (h + 1) : c + h - c * h, n = c * 2 - o, r.length > 3 && (r[3] *= 1), r[0] = ui(l + 1 / 3, n, o), r[1] = ui(l, n, o), r[2] = ui(l - 1 / 3, n, o);
      else if (~e.indexOf("="))
        return r = e.match(Xr), i && r.length < 4 && (r[3] = 1), r;
    } else
      r = e.match(sr) || _t.transparent;
    r = r.map(Number);
  }
  return t && !m && (n = r[0] / B, o = r[1] / B, s = r[2] / B, d = Math.max(n, o, s), u = Math.min(n, o, s), c = (d + u) / 2, d === u ? l = h = 0 : (f = d - u, h = c > 0.5 ? f / (2 - d - u) : f / (d + u), l = d === n ? (o - s) / f + (o < s ? 6 : 0) : d === o ? (s - n) / f + 2 : (n - o) / f + 4, l *= 60), r[0] = ~~(l + 0.5), r[1] = ~~(h * 100 + 0.5), r[2] = ~~(c * 100 + 0.5)), i && r.length < 4 && (r[3] = 1), r;
}, vn = function(e) {
  var t = [], i = [], r = -1;
  return e.split(Ue).forEach(function(n) {
    var o = n.match(at) || [];
    t.push.apply(t, o), i.push(r += o.length + 1);
  }), t.c = i, t;
}, ur = function(e, t, i) {
  var r = "", n = (e + r).match(Ue), o = t ? "hsla(" : "rgba(", s = 0, l, h, c, d;
  if (!n)
    return e;
  if (n = n.map(function(u) {
    return (u = yn(u, t, 1)) && o + (t ? u[0] + "," + u[1] + "%," + u[2] + "%," + u[3] : u.join(",")) + ")";
  }), i && (c = vn(e), l = i.c, l.join(r) !== c.c.join(r)))
    for (h = e.replace(Ue, "1").split(at), d = h.length - 1; s < d; s++)
      r += h[s] + (~l.indexOf(s) ? n.shift() || o + "0,0,0,0)" : (c.length ? c : n.length ? n : i).shift());
  if (!h)
    for (h = e.split(Ue), d = h.length - 1; s < d; s++)
      r += h[s] + n[s];
  return r + h[d];
}, Ue = (function() {
  var a = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", e;
  for (e in _t)
    a += "|" + e + "\\b";
  return new RegExp(a + ")", "gi");
})(), To = /hsl[a]?\(/, wn = function(e) {
  var t = e.join(" "), i;
  if (Ue.lastIndex = 0, Ue.test(t))
    return i = To.test(t), e[1] = ur(e[1], i), e[0] = ur(e[0], i, vn(e[1])), !0;
}, It, ue = (function() {
  var a = Date.now, e = 500, t = 33, i = a(), r = i, n = 1e3 / 240, o = n, s = [], l, h, c, d, u, f, m = function p(g) {
    var y = a() - r, b = g === !0, x, w, _, P;
    if ((y > e || y < 0) && (i += y - t), r += y, _ = r - i, x = _ - o, (x > 0 || b) && (P = ++d.frame, u = _ - d.time * 1e3, d.time = _ = _ / 1e3, o += x + (x >= n ? 0 : n - x), w = 1), b || (l = h(p)), w)
      for (f = 0; f < s.length; f++)
        s[f](_, u, P, g);
  };
  return d = {
    time: 0,
    frame: 0,
    tick: function() {
      m(!0);
    },
    deltaRatio: function(g) {
      return u / (1e3 / (g || 60));
    },
    wake: function() {
      Kr && (!_i && Ri() && (Se = _i = window, zi = Se.document || {}, ge.gsap = he, (Se.gsapVersions || (Se.gsapVersions = [])).push(he.version), Qr(Kt || Se.GreenSockGlobals || !Se.gsap && Se || {}), bn.forEach(xn)), c = typeof requestAnimationFrame < "u" && requestAnimationFrame, l && d.sleep(), h = c || function(g) {
        return setTimeout(g, o - d.time * 1e3 + 1 | 0);
      }, It = 1, m(2));
    },
    sleep: function() {
      (c ? cancelAnimationFrame : clearTimeout)(l), It = 0, h = $t;
    },
    lagSmoothing: function(g, y) {
      e = g || 1 / 0, t = Math.min(y || 33, e);
    },
    fps: function(g) {
      n = 1e3 / (g || 240), o = d.time * 1e3 + n;
    },
    add: function(g, y, b) {
      var x = y ? function(w, _, P, E) {
        g(w, _, P, E), d.remove(x);
      } : g;
      return d.remove(g), s[b ? "unshift" : "push"](x), gt(), x;
    },
    remove: function(g, y) {
      ~(y = s.indexOf(g)) && s.splice(y, 1) && f >= y && f--;
    },
    _listeners: s
  }, d;
})(), gt = function() {
  return !It && ue.wake();
}, F = {}, Mo = /^[\d.\-M][\d.\-,\s]/, Ao = /["']/g, ko = function(e) {
  for (var t = {}, i = e.substr(1, e.length - 3).split(":"), r = i[0], n = 1, o = i.length, s, l, h; n < o; n++)
    l = i[n], s = n !== o - 1 ? l.lastIndexOf(",") : l.length, h = l.substr(0, s), t[r] = isNaN(h) ? h.replace(Ao, "").trim() : +h, r = l.substr(s + 1).trim();
  return t;
}, $o = function(e) {
  var t = e.indexOf("(") + 1, i = e.indexOf(")"), r = e.indexOf("(", t);
  return e.substring(t, ~r && r < i ? e.indexOf(")", i + 1) : i);
}, Lo = function(e) {
  var t = (e + "").split("("), i = F[t[0]];
  return i && t.length > 1 && i.config ? i.config.apply(null, ~e.indexOf("{") ? [ko(t[1])] : $o(e).split(",").map(nn)) : F._CE && Mo.test(e) ? F._CE("", e) : i;
}, Io = function(e) {
  return function(t) {
    return 1 - e(1 - t);
  };
}, et = function(e, t) {
  return e && (W(e) ? e : F[e] || Lo(e)) || t;
}, it = function(e, t, i, r) {
  i === void 0 && (i = function(l) {
    return 1 - t(1 - l);
  }), r === void 0 && (r = function(l) {
    return l < 0.5 ? t(l * 2) / 2 : 1 - t((1 - l) * 2) / 2;
  });
  var n = {
    easeIn: t,
    easeOut: i,
    easeInOut: r
  }, o;
  return ae(e, function(s) {
    F[s] = ge[s] = n, F[o = s.toLowerCase()] = i;
    for (var l in n)
      F[o + (l === "easeIn" ? ".in" : l === "easeOut" ? ".out" : ".inOut")] = F[s + "." + l] = n[l];
  }), n;
}, _n = function(e) {
  return function(t) {
    return t < 0.5 ? (1 - e(1 - t * 2)) / 2 : 0.5 + e((t - 0.5) * 2) / 2;
  };
}, pi = function a(e, t, i) {
  var r = t >= 1 ? t : 1, n = (i || (e ? 0.3 : 0.45)) / (t < 1 ? t : 1), o = n / wi * (Math.asin(1 / r) || 0), s = function(c) {
    return c === 1 ? 1 : r * Math.pow(2, -10 * c) * io((c - o) * n) + 1;
  }, l = e === "out" ? s : e === "in" ? function(h) {
    return 1 - s(1 - h);
  } : _n(s);
  return n = wi / n, l.config = function(h, c) {
    return a(e, h, c);
  }, l;
}, fi = function a(e, t) {
  t === void 0 && (t = 1.70158);
  var i = function(o) {
    return o ? --o * o * ((t + 1) * o + t) + 1 : 0;
  }, r = e === "out" ? i : e === "in" ? function(n) {
    return 1 - i(1 - n);
  } : _n(i);
  return r.config = function(n) {
    return a(e, n);
  }, r;
};
ae("Linear,Quad,Cubic,Quart,Quint,Strong", function(a, e) {
  var t = e < 5 ? e + 1 : e;
  it(a + ",Power" + (t - 1), e ? function(i) {
    return Math.pow(i, t);
  } : function(i) {
    return i;
  }, function(i) {
    return 1 - Math.pow(1 - i, t);
  }, function(i) {
    return i < 0.5 ? Math.pow(i * 2, t) / 2 : 1 - Math.pow((1 - i) * 2, t) / 2;
  });
});
F.Linear.easeNone = F.none = F.Linear.easeIn;
it("Elastic", pi("in"), pi("out"), pi());
(function(a, e) {
  var t = 1 / e, i = 2 * t, r = 2.5 * t, n = function(s) {
    return s < t ? a * s * s : s < i ? a * Math.pow(s - 1.5 / e, 2) + 0.75 : s < r ? a * (s -= 2.25 / e) * s + 0.9375 : a * Math.pow(s - 2.625 / e, 2) + 0.984375;
  };
  it("Bounce", function(o) {
    return 1 - n(1 - o);
  }, n);
})(7.5625, 2.75);
it("Expo", function(a) {
  return Math.pow(2, 10 * (a - 1)) * a + a * a * a * a * a * a * (1 - a);
});
it("Circ", function(a) {
  return -(qr(1 - a * a) - 1);
});
it("Sine", function(a) {
  return a === 1 ? 1 : -to(a * Jn) + 1;
});
it("Back", fi("in"), fi("out"), fi());
F.SteppedEase = F.steps = ge.SteppedEase = {
  config: function(e, t) {
    e === void 0 && (e = 1);
    var i = 1 / e, r = e + (t ? 0 : 1), n = t ? 1 : 0, o = 1 - U;
    return function(s) {
      return ((r * Nt(0, o, s) | 0) + n) * i;
    };
  }
};
At.ease = F["quad.out"];
ae("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(a) {
  return Bi += a + "," + a + "Params,";
});
var En = function(e, t) {
  this.id = eo++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : tn, this.set = t ? t.getSetter : qi;
}, Ft = /* @__PURE__ */ (function() {
  function a(t) {
    this.vars = t, this._delay = +t.delay || 0, (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) && (this._rDelay = t.repeatDelay || 0, this._yoyo = !!t.yoyo || !!t.yoyoEase), this._ts = 1, mt(this, +t.duration, 1, 1), this.data = t.data, V && (this._ctx = V, V.data.push(this)), It || ue.wake();
  }
  var e = a.prototype;
  return e.delay = function(i) {
    return i || i === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + i - this._delay), this._delay = i, this) : this._delay;
  }, e.duration = function(i) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i) : this.totalDuration() && this._dur;
  }, e.totalDuration = function(i) {
    return arguments.length ? (this._dirty = 0, mt(this, this._repeat < 0 ? i : (i - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, e.totalTime = function(i, r) {
    if (gt(), !arguments.length)
      return this._tTime;
    var n = this._dp;
    if (n && n.smoothChildTiming && this._ts) {
      for (li(this, i), !n._dp || n.parent || an(n, this); n && n.parent; )
        n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && i < this._tDur || this._ts < 0 && i > 0 || !this._tDur && !i) && Pe(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== i || !this._dur && !r || this._initted && Math.abs(this._zTime) === U || !this._initted && this._dur && i || !i && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = i), rn(this, i, r)), this;
  }, e.time = function(i, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), i + cr(this)) % (this._dur + this._rDelay) || (i ? this._dur : 0), r) : this._time;
  }, e.totalProgress = function(i, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * i, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, e.progress = function(i, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) + cr(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, e.iteration = function(i, r) {
    var n = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (i - 1) * n, r) : this._repeat ? ft(this._tTime, n) + 1 : 1;
  }, e.timeScale = function(i, r) {
    if (!arguments.length)
      return this._rts === -U ? 0 : this._rts;
    if (this._rts === i)
      return this;
    var n = this.parent && this._ts ? ei(this.parent._time, this) : this._tTime, o = this._rts < 0;
    this._rts = +i || 0, this._ts = this._ps || i === -U ? 0 : this._rts;
    var s = this.totalDuration();
    return (o !== this._rts < 0 || n > 0 && n < s) && this.totalTime(Nt(-Math.abs(this._delay), s, n), r !== !1), ai(this), po(this);
  }, e.paused = function(i) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== i)
      if (this._ps = i, i)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        gt(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== U, o;
        if (n)
          for (this._tTime -= U, o = this._first; o; ) {
            if (!o._dur && o._zTime < 0 && o._ts && o._start <= r + U) {
              n = !1;
              break;
            }
            o = o._next;
          }
        this.totalTime(r, n);
      }
    return this;
  }, e.startTime = function(i) {
    if (arguments.length) {
      this._start = H(i);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Pe(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, e.endTime = function(i) {
    return this._start + (se(i) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, e.rawTime = function(i) {
    var r = this.parent || this._dp;
    return r ? i && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? ei(r.rawTime(i), this) : this._tTime : this._tTime;
  }, e.revert = function(i) {
    i === void 0 && (i = lo);
    var r = ee;
    return ee = i, Vi(this) && (this.timeline && this.timeline.revert(i), this.totalTime(-0.01, i.suppressEvents)), this.data !== "nested" && i.kill !== !1 && this.kill(), ee = r, this;
  }, e.globalTime = function(i) {
    for (var r = this, n = arguments.length ? i : r.rawTime(); r; )
      n = r._start + n / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(i) : n;
  }, e.repeat = function(i) {
    return arguments.length ? (this._repeat = i === 1 / 0 ? -2 : i, hr(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, e.repeatDelay = function(i) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = i, hr(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, e.yoyo = function(i) {
    return arguments.length ? (this._yoyo = i, this) : this._yoyo;
  }, e.seek = function(i, r) {
    return this.totalTime(xe(this, i), se(r));
  }, e.restart = function(i, r) {
    return this.play().totalTime(i ? -this._delay : 0, se(r)), this._dur || (this._zTime = -U), this;
  }, e.play = function(i, r) {
    return i != null && this.seek(i, r), this.reversed(!1).paused(!1);
  }, e.reverse = function(i, r) {
    return i != null && this.seek(i || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, e.pause = function(i, r) {
    return i != null && this.seek(i, r), this.paused(!0);
  }, e.resume = function() {
    return this.paused(!1);
  }, e.reversed = function(i) {
    return arguments.length ? (!!i !== this.reversed() && this.timeScale(-this._rts || (i ? -U : 0)), this) : this._rts < 0;
  }, e.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -U, this;
  }, e.isActive = function() {
    var i = this.parent || this._dp, r = this._start, n;
    return !!(!i || this._ts && this._initted && i.isActive() && (n = i.rawTime(!0)) >= r && n < this.endTime(!0) - U);
  }, e.eventCallback = function(i, r, n) {
    var o = this.vars;
    return arguments.length > 1 ? (r ? (o[i] = r, n && (o[i + "Params"] = n), i === "onUpdate" && (this._onUpdate = r)) : delete o[i], this) : o[i];
  }, e.then = function(i) {
    var r = this, n = r._prom;
    return new Promise(function(o) {
      var s = W(i) ? i : on, l = function() {
        var c = r.then;
        r.then = null, n && n(), W(s) && (s = s(r)) && (s.then || s === r) && (r.then = c), o(s), r.then = c;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? l() : r._prom = l;
    });
  }, e.kill = function() {
    wt(this);
  }, a;
})();
be(Ft.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -U,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var oe = /* @__PURE__ */ (function(a) {
  Yr(e, a);
  function e(i, r) {
    var n;
    return i === void 0 && (i = {}), n = a.call(this, i) || this, n.labels = {}, n.smoothChildTiming = !!i.smoothChildTiming, n.autoRemoveChildren = !!i.autoRemoveChildren, n._sort = se(i.sortChildren), j && Pe(i.parent || j, $e(n), r), i.reversed && n.reverse(), i.paused && n.paused(!0), i.scrollTrigger && ln($e(n), i.scrollTrigger), n;
  }
  var t = e.prototype;
  return t.to = function(r, n, o) {
    return St(0, arguments, this), this;
  }, t.from = function(r, n, o) {
    return St(1, arguments, this), this;
  }, t.fromTo = function(r, n, o, s) {
    return St(2, arguments, this), this;
  }, t.set = function(r, n, o) {
    return n.duration = 0, n.parent = this, Ct(n).repeatDelay || (n.repeat = 0), n.immediateRender = !!n.immediateRender, new Z(r, n, xe(this, o), 1), this;
  }, t.call = function(r, n, o) {
    return Pe(this, Z.delayedCall(0, r, n), o);
  }, t.staggerTo = function(r, n, o, s, l, h, c) {
    return o.duration = n, o.stagger = o.stagger || s, o.onComplete = h, o.onCompleteParams = c, o.parent = this, new Z(r, o, xe(this, l)), this;
  }, t.staggerFrom = function(r, n, o, s, l, h, c) {
    return o.runBackwards = 1, Ct(o).immediateRender = se(o.immediateRender), this.staggerTo(r, n, o, s, l, h, c);
  }, t.staggerFromTo = function(r, n, o, s, l, h, c, d) {
    return s.startAt = o, Ct(s).immediateRender = se(s.immediateRender), this.staggerTo(r, n, s, l, h, c, d);
  }, t.render = function(r, n, o) {
    var s = this._time, l = this._dirty ? this.totalDuration() : this._tDur, h = this._dur, c = r <= 0 ? 0 : H(r), d = this._zTime < 0 != r < 0 && (this._initted || !h), u, f, m, p, g, y, b, x, w, _, P, E;
    if (this !== j && c > l && r >= 0 && (c = l), c !== this._tTime || o || d) {
      if (s !== this._time && h && (c += this._time - s, r += this._time - s), u = c, w = this._start, x = this._ts, y = !x, d && (h || (s = this._zTime), (r || !n) && (this._zTime = r)), this._repeat) {
        if (P = this._yoyo, g = h + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(g * 100 + r, n, o);
        if (u = H(c % g), c === l ? (p = this._repeat, u = h) : (_ = H(c / g), p = ~~_, p && p === _ && (u = h, p--), u > h && (u = h)), _ = ft(this._tTime, g), !s && this._tTime && _ !== p && this._tTime - _ * g - this._dur <= 0 && (_ = p), P && p & 1 && (u = h - u, E = 1), p !== _ && !this._lock) {
          var C = P && _ & 1, S = C === (P && p & 1);
          if (p < _ && (C = !C), s = C ? 0 : c % h ? h : c, this._lock = 1, this.render(s || (E ? 0 : H(p * g)), n, !h)._lock = 0, this._tTime = c, !n && this.parent && pe(this, "onRepeat"), this.vars.repeatRefresh && !E && (this.invalidate()._lock = 1, _ = p), s && s !== this._time || y !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (h = this._dur, l = this._tDur, S && (this._lock = 2, s = C ? h : -1e-4, this.render(s, !0), this.vars.repeatRefresh && !E && this.invalidate()), this._lock = 0, !this._ts && !y)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (b = bo(this, H(s), H(u)), b && (c -= u - (u = b._start))), this._tTime = c, this._time = u, this._act = !!x, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, s = 0), !s && c && h && !n && !_ && (pe(this, "onStart"), this._tTime !== c))
        return this;
      if (u >= s && r >= 0)
        for (f = this._first; f; ) {
          if (m = f._next, (f._act || u >= f._start) && f._ts && b !== f) {
            if (f.parent !== this)
              return this.render(r, n, o);
            if (f.render(f._ts > 0 ? (u - f._start) * f._ts : (f._dirty ? f.totalDuration() : f._tDur) + (u - f._start) * f._ts, n, o), u !== this._time || !this._ts && !y) {
              b = 0, m && (c += this._zTime = -U);
              break;
            }
          }
          f = m;
        }
      else {
        f = this._last;
        for (var M = r < 0 ? r : u; f; ) {
          if (m = f._prev, (f._act || M <= f._end) && f._ts && b !== f) {
            if (f.parent !== this)
              return this.render(r, n, o);
            if (f.render(f._ts > 0 ? (M - f._start) * f._ts : (f._dirty ? f.totalDuration() : f._tDur) + (M - f._start) * f._ts, n, o || ee && Vi(f)), u !== this._time || !this._ts && !y) {
              b = 0, m && (c += this._zTime = M ? -U : U);
              break;
            }
          }
          f = m;
        }
      }
      if (b && !n && (this.pause(), b.render(u >= s ? 0 : -U)._zTime = u >= s ? 1 : -1, this._ts))
        return this._start = w, ai(this), this.render(r, n, o);
      this._onUpdate && !n && pe(this, "onUpdate", !0), (c === l && this._tTime >= this.totalDuration() || !c && s) && (w === this._start || Math.abs(x) !== Math.abs(this._ts)) && (this._lock || ((r || !h) && (c === l && this._ts > 0 || !c && this._ts < 0) && Be(this, 1), !n && !(r < 0 && !s) && (c || s || !l) && (pe(this, c === l && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(c < l && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, t.add = function(r, n) {
    var o = this;
    if (Ie(n) || (n = xe(this, n, r)), !(r instanceof Ft)) {
      if (ie(r))
        return r.forEach(function(s) {
          return o.add(s, n);
        }), this;
      if (K(r))
        return this.addLabel(r, n);
      if (W(r))
        r = Z.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Pe(this, r, n) : this;
  }, t.getChildren = function(r, n, o, s) {
    r === void 0 && (r = !0), n === void 0 && (n = !0), o === void 0 && (o = !0), s === void 0 && (s = -ye);
    for (var l = [], h = this._first; h; )
      h._start >= s && (h instanceof Z ? n && l.push(h) : (o && l.push(h), r && l.push.apply(l, h.getChildren(!0, n, o)))), h = h._next;
    return l;
  }, t.getById = function(r) {
    for (var n = this.getChildren(1, 1, 1), o = n.length; o--; )
      if (n[o].vars.id === r)
        return n[o];
  }, t.remove = function(r) {
    return K(r) ? this.removeLabel(r) : W(r) ? this.killTweensOf(r) : (r.parent === this && si(this, r), r === this._recent && (this._recent = this._last), Je(this));
  }, t.totalTime = function(r, n) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = H(ue.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), a.prototype.totalTime.call(this, r, n), this._forcing = 0, this) : this._tTime;
  }, t.addLabel = function(r, n) {
    return this.labels[r] = xe(this, n), this;
  }, t.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, t.addPause = function(r, n, o) {
    var s = Z.delayedCall(0, n || $t, o);
    return s.data = "isPause", this._hasPause = 1, Pe(this, s, xe(this, r));
  }, t.removePause = function(r) {
    var n = this._first;
    for (r = xe(this, r); n; )
      n._start === r && n.data === "isPause" && Be(n), n = n._next;
  }, t.killTweensOf = function(r, n, o) {
    for (var s = this.getTweensOf(r, o), l = s.length; l--; )
      De !== s[l] && s[l].kill(r, n);
    return this;
  }, t.getTweensOf = function(r, n) {
    for (var o = [], s = ve(r), l = this._first, h = Ie(n), c; l; )
      l instanceof Z ? co(l._targets, s) && (h ? (!De || l._initted && l._ts) && l.globalTime(0) <= n && l.globalTime(l.totalDuration()) > n : !n || l.isActive()) && o.push(l) : (c = l.getTweensOf(s, n)).length && o.push.apply(o, c), l = l._next;
    return o;
  }, t.tweenTo = function(r, n) {
    n = n || {};
    var o = this, s = xe(o, r), l = n, h = l.startAt, c = l.onStart, d = l.onStartParams, u = l.immediateRender, f, m = Z.to(o, be({
      ease: n.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: s,
      overwrite: "auto",
      duration: n.duration || Math.abs((s - (h && "time" in h ? h.time : o._time)) / o.timeScale()) || U,
      onStart: function() {
        if (o.pause(), !f) {
          var g = n.duration || Math.abs((s - (h && "time" in h ? h.time : o._time)) / o.timeScale());
          m._dur !== g && mt(m, g, 0, 1).render(m._time, !0, !0), f = 1;
        }
        c && c.apply(m, d || []);
      }
    }, n));
    return u ? m.render(0) : m;
  }, t.tweenFromTo = function(r, n, o) {
    return this.tweenTo(n, be({
      startAt: {
        time: xe(this, r)
      }
    }, o));
  }, t.recent = function() {
    return this._recent;
  }, t.nextLabel = function(r) {
    return r === void 0 && (r = this._time), dr(this, xe(this, r));
  }, t.previousLabel = function(r) {
    return r === void 0 && (r = this._time), dr(this, xe(this, r), 1);
  }, t.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + U);
  }, t.shiftChildren = function(r, n, o) {
    o === void 0 && (o = 0);
    var s = this._first, l = this.labels, h;
    for (r = H(r); s; )
      s._start >= o && (s._start += r, s._end += r), s = s._next;
    if (n)
      for (h in l)
        l[h] >= o && (l[h] += r);
    return Je(this);
  }, t.invalidate = function(r) {
    var n = this._first;
    for (this._lock = 0; n; )
      n.invalidate(r), n = n._next;
    return a.prototype.invalidate.call(this, r);
  }, t.clear = function(r) {
    r === void 0 && (r = !0);
    for (var n = this._first, o; n; )
      o = n._next, this.remove(n), n = o;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), Je(this);
  }, t.totalDuration = function(r) {
    var n = 0, o = this, s = o._last, l = ye, h, c, d;
    if (arguments.length)
      return o.timeScale((o._repeat < 0 ? o.duration() : o.totalDuration()) / (o.reversed() ? -r : r));
    if (o._dirty) {
      for (d = o.parent; s; )
        h = s._prev, s._dirty && s.totalDuration(), c = s._start, c > l && o._sort && s._ts && !o._lock ? (o._lock = 1, Pe(o, s, c - s._delay, 1)._lock = 0) : l = c, c < 0 && s._ts && (n -= c, (!d && !o._dp || d && d.smoothChildTiming) && (o._start += H(c / o._ts), o._time -= c, o._tTime -= c), o.shiftChildren(-c, !1, -1 / 0), l = 0), s._end > n && s._ts && (n = s._end), s = h;
      mt(o, o === j && o._time > n ? o._time : n, 1, 1), o._dirty = 0;
    }
    return o._tDur;
  }, e.updateRoot = function(r) {
    if (j._ts && (rn(j, ei(r, j)), en = ue.frame), ue.frame >= ar) {
      ar += me.autoSleep || 120;
      var n = j._first;
      if ((!n || !n._ts) && me.autoSleep && ue._listeners.length < 2) {
        for (; n && !n._ts; )
          n = n._next;
        n || ue.sleep();
      }
    }
  }, e;
})(Ft);
be(oe.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var Fo = function(e, t, i, r, n, o, s) {
  var l = new le(this._pt, e, t, 0, 1, Mn, null, n), h = 0, c = 0, d, u, f, m, p, g, y, b;
  for (l.b = i, l.e = r, i += "", r += "", (y = ~r.indexOf("random(")) && (r = Lt(r)), o && (b = [i, r], o(b, e, t), i = b[0], r = b[1]), u = i.match(hi) || []; d = hi.exec(r); )
    m = d[0], p = r.substring(h, d.index), f ? f = (f + 1) % 5 : p.substr(-5) === "rgba(" && (f = 1), m !== u[c++] && (g = parseFloat(u[c - 1]) || 0, l._pt = {
      _next: l._pt,
      p: p || c === 1 ? p : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: g,
      c: m.charAt(1) === "=" ? ht(g, m) - g : parseFloat(m) - g,
      m: f && f < 4 ? Math.round : 0
    }, h = hi.lastIndex);
  return l.c = h < r.length ? r.substring(h, r.length) : "", l.fp = s, (Zr.test(r) || y) && (l.e = 0), this._pt = l, l;
}, Hi = function(e, t, i, r, n, o, s, l, h, c) {
  W(r) && (r = r(n || 0, e, o));
  var d = e[t], u = i !== "get" ? i : W(d) ? h ? e[t.indexOf("set") || !W(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](h) : e[t]() : d, f = W(d) ? h ? No : Pn : Yi, m;
  if (K(r) && (~r.indexOf("random(") && (r = Lt(r)), r.charAt(1) === "=" && (m = ht(u, r) + (te(u) || 0), (m || m === 0) && (r = m))), !c || u !== r || Mi)
    return !isNaN(u * r) && r !== "" ? (m = new le(this._pt, e, t, +u || 0, r - (u || 0), typeof d == "boolean" ? Bo : Tn, 0, f), h && (m.fp = h), s && m.modifier(s, this, e), this._pt = m) : (!d && !(t in e) && Ni(t, r), Fo.call(this, e, t, u, r, f, l || me.stringFilter, h));
}, Do = function(e, t, i, r, n) {
  if (W(e) && (e = Pt(e, n, t, i, r)), !Ae(e) || e.style && e.nodeType || ie(e) || Wr(e))
    return K(e) ? Pt(e, n, t, i, r) : e;
  var o = {}, s;
  for (s in e)
    o[s] = Pt(e[s], n, t, i, r);
  return o;
}, Cn = function(e, t, i, r, n, o) {
  var s, l, h, c;
  if (de[e] && (s = new de[e]()).init(n, s.rawVars ? t[e] : Do(t[e], r, n, o, i), i, r, o) !== !1 && (i._pt = l = new le(i._pt, n, e, 0, 1, s.render, s, 0, s.priority), i !== lt))
    for (h = i._ptLookup[i._targets.indexOf(n)], c = s._props.length; c--; )
      h[s._props[c]] = l;
  return s;
}, De, Mi, ji = function a(e, t, i) {
  var r = e.vars, n = r.ease, o = r.startAt, s = r.immediateRender, l = r.lazy, h = r.onUpdate, c = r.runBackwards, d = r.yoyoEase, u = r.keyframes, f = r.autoRevert, m = e._dur, p = e._startAt, g = e._targets, y = e.parent, b = y && y.data === "nested" ? y.vars.targets : g, x = e._overwrite === "auto" && !Di, w = e.timeline, _ = r.easeReverse || d, P, E, C, S, M, $, k, O, I, R, z, N, Q;
  if (w && (!u || !n) && (n = "none"), e._ease = et(n, At.ease), e._rEase = _ && (et(_) || e._ease), e._from = !w && !!r.runBackwards, e._from && (e.ratio = 1), !w || u && !r.stagger) {
    if (O = g[0] ? Qe(g[0]).harness : 0, N = O && r[O.prop], P = Jt(r, Ui), p && (p._zTime < 0 && p.progress(1), t < 0 && c && s && !f ? p.render(-1, !0) : p.revert(c && m ? qt : ao), p._lazy = 0), o) {
      if (Be(e._startAt = Z.set(g, be({
        data: "isStart",
        overwrite: !1,
        parent: y,
        immediateRender: !0,
        lazy: !p && se(l),
        startAt: null,
        delay: 0,
        onUpdate: h && function() {
          return pe(e, "onUpdate");
        },
        stagger: 0
      }, o))), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (ee || !s && !f) && e._startAt.revert(qt), s && m && t <= 0 && i <= 0) {
        t && (e._zTime = t);
        return;
      }
    } else if (c && m && !p) {
      if (t && (s = !1), C = be({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: s && !p && se(l),
        immediateRender: s,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: y
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, P), N && (C[O.prop] = N), Be(e._startAt = Z.set(g, C)), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (ee ? e._startAt.revert(qt) : e._startAt.render(-1, !0)), e._zTime = t, !s)
        a(e._startAt, U, U);
      else if (!t)
        return;
    }
    for (e._pt = e._ptCache = 0, l = m && se(l) || l && !m, E = 0; E < g.length; E++) {
      if (M = g[E], k = M._gsap || Gi(g)[E]._gsap, e._ptLookup[E] = R = {}, Ei[k.id] && Ne.length && Qt(), z = b === g ? E : b.indexOf(M), O && (I = new O()).init(M, N || P, e, z, b) !== !1 && (e._pt = S = new le(e._pt, M, I.name, 0, 1, I.render, I, 0, I.priority), I._props.forEach(function(we) {
        R[we] = S;
      }), I.priority && ($ = 1)), !O || N)
        for (C in P)
          de[C] && (I = Cn(C, P, e, z, M, b)) ? I.priority && ($ = 1) : R[C] = S = Hi.call(e, M, C, "get", P[C], z, b, 0, r.stringFilter);
      e._op && e._op[E] && e.kill(M, e._op[E]), x && e._pt && (De = e, j.killTweensOf(M, R, e.globalTime(t)), Q = !e.parent, De = 0), e._pt && l && (Ei[k.id] = 1);
    }
    $ && An(e), e._onInit && e._onInit(e);
  }
  e._onUpdate = h, e._initted = (!e._op || e._pt) && !Q, u && t <= 0 && w.render(ye, !0, !0);
}, Oo = function(e, t, i, r, n, o, s, l) {
  var h = (e._pt && e._ptCache || (e._ptCache = {}))[t], c, d, u, f;
  if (!h)
    for (h = e._ptCache[t] = [], u = e._ptLookup, f = e._targets.length; f--; ) {
      if (c = u[f][t], c && c.d && c.d._pt)
        for (c = c.d._pt; c && c.p !== t && c.fp !== t; )
          c = c._next;
      if (!c)
        return Mi = 1, e.vars[t] = "+=0", ji(e, s), Mi = 0, l ? kt(t + " not eligible for reset. Try splitting into individual properties") : 1;
      h.push(c);
    }
  for (f = h.length; f--; )
    d = h[f], c = d._pt || d, c.s = (r || r === 0) && !n ? r : c.s + (r || 0) + o * c.c, c.c = i - c.s, d.e && (d.e = X(i) + te(d.e)), d.b && (d.b = c.s + te(d.b));
}, Ro = function(e, t) {
  var i = e[0] ? Qe(e[0]).harness : 0, r = i && i.aliases, n, o, s, l;
  if (!r)
    return t;
  n = pt({}, t);
  for (o in r)
    if (o in n)
      for (l = r[o].split(","), s = l.length; s--; )
        n[l[s]] = n[o];
  return n;
}, zo = function(e, t, i, r) {
  var n = t.ease || r || "power1.inOut", o, s;
  if (ie(t))
    s = i[e] || (i[e] = []), t.forEach(function(l, h) {
      return s.push({
        t: h / (t.length - 1) * 100,
        v: l,
        e: n
      });
    });
  else
    for (o in t)
      s = i[o] || (i[o] = []), o === "ease" || s.push({
        t: parseFloat(e),
        v: t[o],
        e: n
      });
}, Pt = function(e, t, i, r, n) {
  return W(e) ? e.call(t, i, r, n) : K(e) && ~e.indexOf("random(") ? Lt(e) : e;
}, ii = Bi + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Sn = {};
ae(ii + ",id,stagger,delay,duration,paused,scrollTrigger", function(a) {
  return Sn[a] = 1;
});
ii = ii.split(",");
var Z = /* @__PURE__ */ (function(a) {
  Yr(e, a);
  function e(i, r, n, o) {
    var s;
    typeof r == "number" && (n.duration = r, r = n, n = null), s = a.call(this, o ? r : Ct(r)) || this;
    var l = s.vars, h = l.duration, c = l.delay, d = l.immediateRender, u = l.stagger, f = l.overwrite, m = l.keyframes, p = l.defaults, g = l.scrollTrigger, y = r.parent || j, b = (ie(i) || Wr(i) ? Ie(i[0]) : "length" in r) ? [i] : ve(i), x, w, _, P, E, C, S, M;
    if (s._targets = b.length ? Gi(b) : kt("GSAP target " + i + " not found. https://gsap.com", !me.nullTargetWarn) || [], s._ptLookup = [], s._overwrite = f, m || u || Bt(h) || Bt(c)) {
      r = s.vars;
      var $ = r.easeReverse || r.yoyoEase;
      if (x = s.timeline = new oe({
        data: "nested",
        defaults: p || {},
        targets: y && y.data === "nested" ? y.vars.targets : b
      }), x.kill(), x.parent = x._dp = $e(s), x._start = 0, u || Bt(h) || Bt(c)) {
        if (P = b.length, S = u && un(u), Ae(u))
          for (E in u)
            ~ii.indexOf(E) && (M || (M = {}), M[E] = u[E]);
        for (w = 0; w < P; w++)
          _ = Jt(r, Sn), _.stagger = 0, $ && (_.easeReverse = $), M && pt(_, M), C = b[w], _.duration = +Pt(h, $e(s), w, C, b), _.delay = (+Pt(c, $e(s), w, C, b) || 0) - s._delay, !u && P === 1 && _.delay && (s._delay = c = _.delay, s._start += c, _.delay = 0), x.to(C, _, S ? S(w, C, b) : 0), x._ease = F.none;
        x.duration() ? h = c = 0 : s.timeline = 0;
      } else if (m) {
        Ct(be(x.vars.defaults, {
          ease: "none"
        })), x._ease = et(m.ease || r.ease || "none");
        var k = 0, O, I, R;
        if (ie(m))
          m.forEach(function(z) {
            return x.to(b, z, ">");
          }), x.duration();
        else {
          _ = {};
          for (E in m)
            E === "ease" || E === "easeEach" || zo(E, m[E], _, m.easeEach);
          for (E in _)
            for (O = _[E].sort(function(z, N) {
              return z.t - N.t;
            }), k = 0, w = 0; w < O.length; w++)
              I = O[w], R = {
                ease: I.e,
                duration: (I.t - (w ? O[w - 1].t : 0)) / 100 * h
              }, R[E] = I.v, x.to(b, R, k), k += R.duration;
          x.duration() < h && x.to({}, {
            duration: h - x.duration()
          });
        }
      }
      h || s.duration(h = x.duration());
    } else
      s.timeline = 0;
    return f === !0 && !Di && (De = $e(s), j.killTweensOf(b), De = 0), Pe(y, $e(s), n), r.reversed && s.reverse(), r.paused && s.paused(!0), (d || !h && !m && s._start === H(y._time) && se(d) && fo($e(s)) && y.data !== "nested") && (s._tTime = -U, s.render(Math.max(0, -c) || 0)), g && ln($e(s), g), s;
  }
  var t = e.prototype;
  return t.render = function(r, n, o) {
    var s = this._time, l = this._tDur, h = this._dur, c = r < 0, d = r > l - U && !c ? l : r < U ? 0 : r, u, f, m, p, g, y, b, x;
    if (!h)
      go(this, r, n, o);
    else if (d !== this._tTime || !r || o || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== c || this._lazy) {
      if (u = d, x = this.timeline, this._repeat) {
        if (p = h + this._rDelay, this._repeat < -1 && c)
          return this.totalTime(p * 100 + r, n, o);
        if (u = H(d % p), d === l ? (m = this._repeat, u = h) : (g = H(d / p), m = ~~g, m && m === g ? (u = h, m--) : u > h && (u = h)), y = this._yoyo && m & 1, y && (u = h - u), g = ft(this._tTime, p), u === s && !o && this._initted && m === g)
          return this._tTime = d, this;
        m !== g && this.vars.repeatRefresh && !y && !this._lock && u !== p && this._initted && (this._lock = o = 1, this.render(H(p * m), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (cn(this, c ? r : u, o, n, d))
          return this._tTime = 0, this;
        if (s !== this._time && !(o && this.vars.repeatRefresh && m !== g))
          return this;
        if (h !== this._dur)
          return this.render(r, n, o);
      }
      if (this._rEase) {
        var w = u < s;
        if (w !== this._inv) {
          var _ = w ? s : h - s;
          this._inv = w, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = s, this._invRecip = _ ? (w ? -1 : 1) / _ : 0, this._invScale = w ? -this.ratio : 1 - this.ratio, this._invEase = w ? this._rEase : this._ease;
        }
        this.ratio = b = this._invRatio + this._invScale * this._invEase((u - this._invTime) * this._invRecip);
      } else
        this.ratio = b = this._ease(u / h);
      if (this._from && (this.ratio = b = 1 - b), this._tTime = d, this._time = u, !this._act && this._ts && (this._act = 1, this._lazy = 0), !s && d && !n && !g && (pe(this, "onStart"), this._tTime !== d))
        return this;
      for (f = this._pt; f; )
        f.r(b, f.d), f = f._next;
      x && x.render(r < 0 ? r : x._dur * x._ease(u / this._dur), n, o) || this._startAt && (this._zTime = r), this._onUpdate && !n && (c && Ci(this, r, n, o), pe(this, "onUpdate")), this._repeat && m !== g && this.vars.onRepeat && !n && this.parent && pe(this, "onRepeat"), (d === this._tDur || !d) && this._tTime === d && (c && !this._onUpdate && Ci(this, r, !0, !0), (r || !h) && (d === this._tDur && this._ts > 0 || !d && this._ts < 0) && Be(this, 1), !n && !(c && !s) && (d || s || y) && (pe(this, d === l ? "onComplete" : "onReverseComplete", !0), this._prom && !(d < l && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, t.targets = function() {
    return this._targets;
  }, t.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), a.prototype.invalidate.call(this, r);
  }, t.resetTo = function(r, n, o, s, l) {
    It || ue.wake(), this._ts || this.play();
    var h = Math.min(this._dur, (this._dp._time - this._start) * this._ts), c;
    return this._initted || ji(this, h), c = this._ease(h / this._dur), Oo(this, r, n, o, s, c, h, l) ? this.resetTo(r, n, o, s, 1) : (li(this, 0), this.parent || sn(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, t.kill = function(r, n) {
    if (n === void 0 && (n = "all"), !r && (!n || n === "all"))
      return this._lazy = this._pt = 0, this.parent ? wt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ee), this;
    if (this.timeline) {
      var o = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, n, De && De.vars.overwrite !== !0)._first || wt(this), this.parent && o !== this.timeline.totalDuration() && mt(this, this._dur * this.timeline._tDur / o, 0, 1), this;
    }
    var s = this._targets, l = r ? ve(r) : s, h = this._ptLookup, c = this._pt, d, u, f, m, p, g, y;
    if ((!n || n === "all") && uo(s, l))
      return n === "all" && (this._pt = 0), wt(this);
    for (d = this._op = this._op || [], n !== "all" && (K(n) && (p = {}, ae(n, function(b) {
      return p[b] = 1;
    }), n = p), n = Ro(s, n)), y = s.length; y--; )
      if (~l.indexOf(s[y])) {
        u = h[y], n === "all" ? (d[y] = n, m = u, f = {}) : (f = d[y] = d[y] || {}, m = n);
        for (p in m)
          g = u && u[p], g && ((!("kill" in g.d) || g.d.kill(p) === !0) && si(this, g, "_pt"), delete u[p]), f !== "all" && (f[p] = 1);
      }
    return this._initted && !this._pt && c && wt(this), this;
  }, e.to = function(r, n) {
    return new e(r, n, arguments[2]);
  }, e.from = function(r, n) {
    return St(1, arguments);
  }, e.delayedCall = function(r, n, o, s) {
    return new e(n, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: r,
      onComplete: n,
      onReverseComplete: n,
      onCompleteParams: o,
      onReverseCompleteParams: o,
      callbackScope: s
    });
  }, e.fromTo = function(r, n, o) {
    return St(2, arguments);
  }, e.set = function(r, n) {
    return n.duration = 0, n.repeatDelay || (n.repeat = 0), new e(r, n);
  }, e.killTweensOf = function(r, n, o) {
    return j.killTweensOf(r, n, o);
  }, e;
})(Ft);
be(Z.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
ae("staggerTo,staggerFrom,staggerFromTo", function(a) {
  Z[a] = function() {
    var e = new oe(), t = Si.call(arguments, 0);
    return t.splice(a === "staggerFromTo" ? 5 : 4, 0, 0), e[a].apply(e, t);
  };
});
var Yi = function(e, t, i) {
  return e[t] = i;
}, Pn = function(e, t, i) {
  return e[t](i);
}, No = function(e, t, i, r) {
  return e[t](r.fp, i);
}, Uo = function(e, t, i) {
  return e.setAttribute(t, i);
}, qi = function(e, t) {
  return W(e[t]) ? Pn : Oi(e[t]) && e.setAttribute ? Uo : Yi;
}, Tn = function(e, t) {
  return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
}, Bo = function(e, t) {
  return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}, Mn = function(e, t) {
  var i = t._pt, r = "";
  if (!e && t.b)
    r = t.b;
  else if (e === 1 && t.e)
    r = t.e;
  else {
    for (; i; )
      r = i.p + (i.m ? i.m(i.s + i.c * e) : Math.round((i.s + i.c * e) * 1e4) / 1e4) + r, i = i._next;
    r += t.c;
  }
  t.set(t.t, t.p, r, t);
}, Wi = function(e, t) {
  for (var i = t._pt; i; )
    i.r(e, i.d), i = i._next;
}, Go = function(e, t, i, r) {
  for (var n = this._pt, o; n; )
    o = n._next, n.p === r && n.modifier(e, t, i), n = o;
}, Vo = function(e) {
  for (var t = this._pt, i, r; t; )
    r = t._next, t.p === e && !t.op || t.op === e ? si(this, t, "_pt") : t.dep || (i = 1), t = r;
  return !i;
}, Ho = function(e, t, i, r) {
  r.mSet(e, t, r.m.call(r.tween, i, r.mt), r);
}, An = function(e) {
  for (var t = e._pt, i, r, n, o; t; ) {
    for (i = t._next, r = n; r && r.pr > t.pr; )
      r = r._next;
    (t._prev = r ? r._prev : o) ? t._prev._next = t : n = t, (t._next = r) ? r._prev = t : o = t, t = i;
  }
  e._pt = n;
}, le = /* @__PURE__ */ (function() {
  function a(t, i, r, n, o, s, l, h, c) {
    this.t = i, this.s = n, this.c = o, this.p = r, this.r = s || Tn, this.d = l || this, this.set = h || Yi, this.pr = c || 0, this._next = t, t && (t._prev = this);
  }
  var e = a.prototype;
  return e.modifier = function(i, r, n) {
    this.mSet = this.mSet || this.set, this.set = Ho, this.m = i, this.mt = n, this.tween = r;
  }, a;
})();
ae(Bi + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(a) {
  return Ui[a] = 1;
});
ge.TweenMax = ge.TweenLite = Z;
ge.TimelineLite = ge.TimelineMax = oe;
j = new oe({
  sortChildren: !1,
  defaults: At,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
me.stringFilter = wn;
var tt = [], Xt = {}, jo = [], pr = 0, Yo = 0, mi = function(e) {
  return (Xt[e] || jo).map(function(t) {
    return t();
  });
}, Dt = function() {
  var e = Date.now(), t = [];
  e - pr > 2 && (mi("matchMediaInit"), tt.forEach(function(i) {
    var r = i.queries, n = i.conditions, o, s, l, h;
    for (s in r)
      o = Se.matchMedia(r[s]).matches, o && (l = 1), o !== n[s] && (n[s] = o, h = 1);
    h && (i.revert(), l && t.push(i));
  }), mi("matchMediaRevert"), t.forEach(function(i) {
    return i.onMatch(i, function(r) {
      return i.add(null, r);
    });
  }), pr = e, mi("matchMedia"));
}, kn = /* @__PURE__ */ (function() {
  function a(t, i) {
    this.selector = i && Pi(i), this.data = [], this._r = [], this.isReverted = !1, this.id = Yo++, t && this.add(t);
  }
  var e = a.prototype;
  return e.add = function(i, r, n) {
    W(i) && (n = r, r = i, i = W);
    var o = this, s = function() {
      var h = V, c = o.selector, d;
      return h && h !== o && h.data.push(o), n && (o.selector = Pi(n)), V = o, d = r.apply(o, arguments), W(d) && o._r.push(d), V = h, o.selector = c, o.isReverted = !1, d;
    };
    return o.last = s, i === W ? s(o, function(l) {
      return o.add(null, l);
    }) : i ? o[i] = s : s;
  }, e.ignore = function(i) {
    var r = V;
    V = null, i(this), V = r;
  }, e.getTweens = function() {
    var i = [];
    return this.data.forEach(function(r) {
      return r instanceof a ? i.push.apply(i, r.getTweens()) : r instanceof Z && !(r.parent && r.parent.data === "nested") && i.push(r);
    }), i;
  }, e.clear = function() {
    this._r.length = this.data.length = 0;
  }, e.kill = function(i, r) {
    var n = this;
    if (i ? (function() {
      for (var s = n.getTweens(), l = n.data.length, h; l--; )
        h = n.data[l], h.data === "isFlip" && (h.revert(), h.getChildren(!0, !0, !1).forEach(function(c) {
          return s.splice(s.indexOf(c), 1);
        }));
      for (s.map(function(c) {
        return {
          g: c._dur || c._delay || c._sat && !c._sat.vars.immediateRender ? c.globalTime(0) : -1 / 0,
          t: c
        };
      }).sort(function(c, d) {
        return d.g - c.g || -1 / 0;
      }).forEach(function(c) {
        return c.t.revert(i);
      }), l = n.data.length; l--; )
        h = n.data[l], h instanceof oe ? h.data !== "nested" && (h.scrollTrigger && h.scrollTrigger.revert(), h.kill()) : !(h instanceof Z) && h.revert && h.revert(i);
      n._r.forEach(function(c) {
        return c(i, n);
      }), n.isReverted = !0;
    })() : this.data.forEach(function(s) {
      return s.kill && s.kill();
    }), this.clear(), r) {
      for (var o = tt.length; o--; )
        tt[o].id === this.id && tt.splice(o, 1);
      this._mqs && this._mqs.forEach(function(s) {
        return s.removeListener ? s.removeListener(Dt) : s.removeEventListener("change", Dt);
      }), this._mqs = null;
    }
  }, e.revert = function(i) {
    this.kill(i || {});
  }, a;
})(), qo = /* @__PURE__ */ (function() {
  function a(t) {
    this.contexts = [], this.scope = t, V && V.data.push(this);
  }
  var e = a.prototype;
  return e.add = function(i, r, n) {
    Ae(i) || (i = {
      matches: i
    });
    var o = new kn(0, n || this.scope), s = o.conditions = {}, l, h, c;
    V && !o.selector && (o.selector = V.selector), this.contexts.push(o), r = o.add("onMatch", r), o.queries = i;
    for (h in i)
      h === "all" ? c = 1 : (l = Se.matchMedia(i[h]), l && (tt.indexOf(o) < 0 && tt.push(o), (s[h] = l.matches) && (c = 1), l.addListener ? l.addListener(Dt) : l.addEventListener("change", Dt), (o._mqs || (o._mqs = [])).push(l)));
    return c && r(o, function(d) {
      return o.add(null, d);
    }), this;
  }, e.revert = function(i) {
    this.kill(i || {});
  }, e.kill = function(i) {
    this.contexts.forEach(function(r) {
      return r.kill(i, !0);
    });
  }, a;
})(), ri = {
  registerPlugin: function() {
    for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++)
      t[i] = arguments[i];
    t.forEach(function(r) {
      return xn(r);
    });
  },
  timeline: function(e) {
    return new oe(e);
  },
  getTweensOf: function(e, t) {
    return j.getTweensOf(e, t);
  },
  getProperty: function(e, t, i, r) {
    K(e) && (e = ve(e)[0]);
    var n = Qe(e || {}).get, o = i ? on : nn;
    return i === "native" && (i = ""), e && (t ? o((de[t] && de[t].get || n)(e, t, i, r)) : function(s, l, h) {
      return o((de[s] && de[s].get || n)(e, s, l, h));
    });
  },
  quickSetter: function(e, t, i) {
    if (e = ve(e), e.length > 1) {
      var r = e.map(function(c) {
        return he.quickSetter(c, t, i);
      }), n = r.length;
      return function(c) {
        for (var d = n; d--; )
          r[d](c);
      };
    }
    e = e[0] || {};
    var o = de[t], s = Qe(e), l = s.harness && (s.harness.aliases || {})[t] || t, h = o ? function(c) {
      var d = new o();
      lt._pt = 0, d.init(e, i ? c + i : c, lt, 0, [e]), d.render(1, d), lt._pt && Wi(1, lt);
    } : s.set(e, l);
    return o ? h : function(c) {
      return h(e, l, i ? c + i : c, s, 1);
    };
  },
  quickTo: function(e, t, i) {
    var r, n = he.to(e, be((r = {}, r[t] = "+=0.1", r.paused = !0, r.stagger = 0, r), i || {})), o = function(l, h, c) {
      return n.resetTo(t, l, h, c);
    };
    return o.tween = n, o;
  },
  isTweening: function(e) {
    return j.getTweensOf(e, !0).length > 0;
  },
  defaults: function(e) {
    return e && e.ease && (e.ease = et(e.ease, At.ease)), lr(At, e || {});
  },
  config: function(e) {
    return lr(me, e || {});
  },
  registerEffect: function(e) {
    var t = e.name, i = e.effect, r = e.plugins, n = e.defaults, o = e.extendTimeline;
    (r || "").split(",").forEach(function(s) {
      return s && !de[s] && !ge[s] && kt(t + " effect requires " + s + " plugin.");
    }), di[t] = function(s, l, h) {
      return i(ve(s), be(l || {}, n), h);
    }, o && (oe.prototype[t] = function(s, l, h) {
      return this.add(di[t](s, Ae(l) ? l : (h = l) && {}, this), h);
    });
  },
  registerEase: function(e, t) {
    F[e] = et(t);
  },
  parseEase: function(e, t) {
    return arguments.length ? et(e, t) : F;
  },
  getById: function(e) {
    return j.getById(e);
  },
  exportRoot: function(e, t) {
    e === void 0 && (e = {});
    var i = new oe(e), r, n;
    for (i.smoothChildTiming = se(e.smoothChildTiming), j.remove(i), i._dp = 0, i._time = i._tTime = j._time, r = j._first; r; )
      n = r._next, (t || !(!r._dur && r instanceof Z && r.vars.onComplete === r._targets[0])) && Pe(i, r, r._start - r._delay), r = n;
    return Pe(j, i, 0), i;
  },
  context: function(e, t) {
    return e ? new kn(e, t) : V;
  },
  matchMedia: function(e) {
    return new qo(e);
  },
  matchMediaRefresh: function() {
    return tt.forEach(function(e) {
      var t = e.conditions, i, r;
      for (r in t)
        t[r] && (t[r] = !1, i = 1);
      i && e.revert();
    }) || Dt();
  },
  addEventListener: function(e, t) {
    var i = Xt[e] || (Xt[e] = []);
    ~i.indexOf(t) || i.push(t);
  },
  removeEventListener: function(e, t) {
    var i = Xt[e], r = i && i.indexOf(t);
    r >= 0 && i.splice(r, 1);
  },
  utils: {
    wrap: Co,
    wrapYoyo: So,
    distribute: un,
    random: fn,
    snap: pn,
    normalize: Eo,
    getUnit: te,
    clamp: yo,
    splitColor: yn,
    toArray: ve,
    selector: Pi,
    mapRange: gn,
    pipe: wo,
    unitize: _o,
    interpolate: Po,
    shuffle: dn
  },
  install: Qr,
  effects: di,
  ticker: ue,
  updateRoot: oe.updateRoot,
  plugins: de,
  globalTimeline: j,
  core: {
    PropTween: le,
    globals: Jr,
    Tween: Z,
    Timeline: oe,
    Animation: Ft,
    getCache: Qe,
    _removeLinkedListItem: si,
    reverting: function() {
      return ee;
    },
    context: function(e) {
      return e && V && (V.data.push(e), e._ctx = V), V;
    },
    suppressOverwrites: function(e) {
      return Di = e;
    }
  }
};
ae("to,from,fromTo,delayedCall,set,killTweensOf", function(a) {
  return ri[a] = Z[a];
});
ue.add(oe.updateRoot);
lt = ri.to({}, {
  duration: 0
});
var Wo = function(e, t) {
  for (var i = e._pt; i && i.p !== t && i.op !== t && i.fp !== t; )
    i = i._next;
  return i;
}, Xo = function(e, t) {
  var i = e._targets, r, n, o;
  for (r in t)
    for (n = i.length; n--; )
      o = e._ptLookup[n][r], o && (o = o.d) && (o._pt && (o = Wo(o, r)), o && o.modifier && o.modifier(t[r], e, i[n], r));
}, gi = function(e, t) {
  return {
    name: e,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, n, o) {
      o._onInit = function(s) {
        var l, h;
        if (K(n) && (l = {}, ae(n, function(c) {
          return l[c] = 1;
        }), n = l), t) {
          l = {};
          for (h in n)
            l[h] = t(n[h]);
          n = l;
        }
        Xo(s, n);
      };
    }
  };
}, he = ri.registerPlugin({
  name: "attr",
  init: function(e, t, i, r, n) {
    var o, s, l;
    this.tween = i;
    for (o in t)
      l = e.getAttribute(o) || "", s = this.add(e, "setAttribute", (l || 0) + "", t[o], r, n, 0, 0, o), s.op = o, s.b = l, this._props.push(o);
  },
  render: function(e, t) {
    for (var i = t._pt; i; )
      ee ? i.set(i.t, i.p, i.b, i) : i.r(e, i.d), i = i._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(e, t) {
    for (var i = t.length; i--; )
      this.add(e, i, e[i] || 0, t[i], 0, 0, 0, 0, 0, 1);
  }
}, gi("roundProps", Ti), gi("modifiers"), gi("snap", pn)) || ri;
Z.version = oe.version = he.version = "3.15.1";
Kr = 1;
Ri() && gt();
F.Power0;
F.Power1;
F.Power2;
F.Power3;
F.Power4;
F.Linear;
F.Quad;
F.Cubic;
F.Quart;
F.Quint;
F.Strong;
F.Elastic;
F.Back;
F.SteppedEase;
F.Bounce;
F.Sine;
F.Expo;
F.Circ;
var fr, Oe, dt, Xi, Ze, mr, Zi, Zo = function() {
  return typeof window < "u";
}, Fe = {}, Xe = 180 / Math.PI, ut = Math.PI / 180, rt = Math.atan2, gr = 1e8, Ki = /([A-Z])/g, Ko = /(left|right|width|margin|padding|x)/i, Qo = /[\s,\(]\S/, Te = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Ai = function(e, t) {
  return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, Jo = function(e, t) {
  return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, es = function(e, t) {
  return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, ts = function(e, t) {
  return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, is = function(e, t) {
  var i = t.s + t.c * e;
  t.set(t.t, t.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + t.u, t);
}, $n = function(e, t) {
  return t.set(t.t, t.p, e ? t.e : t.b, t);
}, Ln = function(e, t) {
  return t.set(t.t, t.p, e !== 1 ? t.b : t.e, t);
}, rs = function(e, t, i) {
  return e.style[t] = i;
}, ns = function(e, t, i) {
  return e.style.setProperty(t, i);
}, os = function(e, t, i) {
  return e._gsap[t] = i;
}, ss = function(e, t, i) {
  return e._gsap.scaleX = e._gsap.scaleY = i;
}, as = function(e, t, i, r, n) {
  var o = e._gsap;
  o.scaleX = o.scaleY = i, o.renderTransform(n, o);
}, ls = function(e, t, i, r, n) {
  var o = e._gsap;
  o[t] = i, o.renderTransform(n, o);
}, q = "transform", ce = q + "Origin", cs = function a(e, t) {
  var i = this, r = this.target, n = r.style, o = r._gsap;
  if (e in Fe && n) {
    if (this.tfm = this.tfm || {}, e !== "transform")
      e = Te[e] || e, ~e.indexOf(",") ? e.split(",").forEach(function(s) {
        return i.tfm[s] = Le(r, s);
      }) : this.tfm[e] = o.x ? o[e] : Le(r, e), e === ce && (this.tfm.zOrigin = o.zOrigin);
    else
      return Te.transform.split(",").forEach(function(s) {
        return a.call(i, s, t);
      });
    if (this.props.indexOf(q) >= 0)
      return;
    o.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(ce, t, "")), e = q;
  }
  (n || t) && this.props.push(e, t, n[e]);
}, In = function(e) {
  e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, hs = function() {
  var e = this.props, t = this.target, i = t.style, r = t._gsap, n, o;
  for (n = 0; n < e.length; n += 3)
    e[n + 1] ? e[n + 1] === 2 ? t[e[n]](e[n + 2]) : t[e[n]] = e[n + 2] : e[n + 2] ? i[e[n]] = e[n + 2] : i.removeProperty(e[n].substr(0, 2) === "--" ? e[n] : e[n].replace(Ki, "-$1").toLowerCase());
  if (this.tfm) {
    for (o in this.tfm)
      r[o] = this.tfm[o];
    r.svg && (r.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), n = Zi(), (!n || !n.isStart) && !i[q] && (In(i), r.zOrigin && i[ce] && (i[ce] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Fn = function(e, t) {
  var i = {
    target: e,
    props: [],
    revert: hs,
    save: cs
  };
  return e._gsap || he.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(r) {
    return i.save(r);
  }), i;
}, Dn, ki = function(e, t) {
  var i = Oe.createElementNS ? Oe.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : Oe.createElement(e);
  return i && i.style ? i : Oe.createElement(e);
}, fe = function a(e, t, i) {
  var r = getComputedStyle(e);
  return r[t] || r.getPropertyValue(t.replace(Ki, "-$1").toLowerCase()) || r.getPropertyValue(t) || !i && a(e, bt(t) || t, 1) || "";
}, br = "O,Moz,ms,Ms,Webkit".split(","), bt = function(e, t, i) {
  var r = t || Ze, n = r.style, o = 5;
  if (e in n && !i)
    return e;
  for (e = e.charAt(0).toUpperCase() + e.substr(1); o-- && !(br[o] + e in n); )
    ;
  return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? br[o] : "") + e;
}, $i = function() {
  Zo() && window.document && (fr = window, Oe = fr.document, dt = Oe.documentElement, Ze = ki("div") || {
    style: {}
  }, ki("div"), q = bt(q), ce = q + "Origin", Ze.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Dn = !!bt("perspective"), Zi = he.core.reverting, Xi = 1);
}, xr = function(e) {
  var t = e.ownerSVGElement, i = ki("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = e.cloneNode(!0), n;
  r.style.display = "block", i.appendChild(r), dt.appendChild(i);
  try {
    n = r.getBBox();
  } catch {
  }
  return i.removeChild(r), dt.removeChild(i), n;
}, yr = function(e, t) {
  for (var i = t.length; i--; )
    if (e.hasAttribute(t[i]))
      return e.getAttribute(t[i]);
}, On = function(e) {
  var t, i;
  try {
    t = e.getBBox();
  } catch {
    t = xr(e), i = 1;
  }
  return t && (t.width || t.height) || i || (t = xr(e)), t && !t.width && !t.x && !t.y ? {
    x: +yr(e, ["x", "cx", "x1"]) || 0,
    y: +yr(e, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : t;
}, Rn = function(e) {
  return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && On(e));
}, Ge = function(e, t) {
  if (t) {
    var i = e.style, r;
    t in Fe && t !== ce && (t = q), i.removeProperty ? (r = t.substr(0, 2), (r === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), i.removeProperty(r === "--" ? t : t.replace(Ki, "-$1").toLowerCase())) : i.removeAttribute(t);
  }
}, Re = function(e, t, i, r, n, o) {
  var s = new le(e._pt, t, i, 0, 1, o ? Ln : $n);
  return e._pt = s, s.b = r, s.e = n, e._props.push(i), s;
}, vr = {
  deg: 1,
  rad: 1,
  turn: 1
}, ds = {
  grid: 1,
  flex: 1
}, Ve = function a(e, t, i, r) {
  var n = parseFloat(i) || 0, o = (i + "").trim().substr((n + "").length) || "px", s = Ze.style, l = Ko.test(t), h = e.tagName.toLowerCase() === "svg", c = (h ? "client" : "offset") + (l ? "Width" : "Height"), d = 100, u = r === "px", f = r === "%", m, p, g, y;
  if (r === o || !n || vr[r] || vr[o])
    return n;
  if (o !== "px" && !u && (n = a(e, t, i, "px")), y = e.getCTM && Rn(e), (f || o === "%") && (Fe[t] || ~t.indexOf("adius")))
    return m = y ? e.getBBox()[l ? "width" : "height"] : e[c], X(f ? n / m * d : n / 100 * m);
  if (s[l ? "width" : "height"] = d + (u ? o : r), p = r !== "rem" && ~t.indexOf("adius") || r === "em" && e.appendChild && !h ? e : e.parentNode, y && (p = (e.ownerSVGElement || {}).parentNode), (!p || p === Oe || !p.appendChild) && (p = Oe.body), g = p._gsap, g && f && g.width && l && g.time === ue.time && !g.uncache)
    return X(n / g.width * d);
  if (f && (t === "height" || t === "width")) {
    var b = e.style[t];
    e.style[t] = d + r, m = e[c], b ? e.style[t] = b : Ge(e, t);
  } else
    (f || o === "%") && !ds[fe(p, "display")] && (s.position = fe(e, "position")), p === e && (s.position = "static"), p.appendChild(Ze), m = Ze[c], p.removeChild(Ze), s.position = "absolute";
  return l && f && (g = Qe(p), g.time = ue.time, g.width = p[c]), X(u ? m * n / d : m && n ? d / m * n : 0);
}, Le = function(e, t, i, r) {
  var n;
  return Xi || $i(), t in Te && t !== "transform" && (t = Te[t], ~t.indexOf(",") && (t = t.split(",")[0])), Fe[t] && t !== "transform" ? (n = Rt(e, r), n = t !== "transformOrigin" ? n[t] : n.svg ? n.origin : oi(fe(e, ce)) + " " + n.zOrigin + "px") : (n = e.style[t], (!n || n === "auto" || r || ~(n + "").indexOf("calc(")) && (n = ni[t] && ni[t](e, t, i) || fe(e, t) || tn(e, t) || (t === "opacity" ? 1 : 0))), i && !~(n + "").trim().indexOf(" ") ? Ve(e, t, n, i) + i : n;
}, us = function(e, t, i, r) {
  if (!i || i === "none") {
    var n = bt(t, e, 1), o = n && fe(e, n, 1);
    o && o !== i ? (t = n, i = o) : t === "borderColor" && (i = fe(e, "borderTopColor"));
  }
  var s = new le(this._pt, e.style, t, 0, 1, Mn), l = 0, h = 0, c, d, u, f, m, p, g, y, b, x, w, _;
  if (s.b = i, s.e = r, i += "", r += "", r.substring(0, 6) === "var(--" && (r = fe(e, r.substring(4, r.indexOf(")")))), r === "auto" && (p = e.style[t], e.style[t] = r, r = fe(e, t) || r, p ? e.style[t] = p : Ge(e, t)), c = [i, r], wn(c), i = c[0], r = c[1], u = i.match(at) || [], _ = r.match(at) || [], _.length) {
    for (; d = at.exec(r); )
      g = d[0], b = r.substring(l, d.index), m ? m = (m + 1) % 5 : (b.substr(-5) === "rgba(" || b.substr(-5) === "hsla(") && (m = 1), g !== (p = u[h++] || "") && (f = parseFloat(p) || 0, w = p.substr((f + "").length), g.charAt(1) === "=" && (g = ht(f, g) + w), y = parseFloat(g), x = g.substr((y + "").length), l = at.lastIndex - x.length, x || (x = x || me.units[t] || w, l === r.length && (r += x, s.e += x)), w !== x && (f = Ve(e, t, p, x) || 0), s._pt = {
        _next: s._pt,
        p: b || h === 1 ? b : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: f,
        c: y - f,
        m: m && m < 4 || t === "zIndex" ? Math.round : 0
      });
    s.c = l < r.length ? r.substring(l, r.length) : "";
  } else
    s.r = t === "display" && r === "none" ? Ln : $n;
  return Zr.test(r) && (s.e = 0), this._pt = s, s;
}, wr = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, ps = function(e) {
  var t = e.split(" "), i = t[0], r = t[1] || "50%";
  return (i === "top" || i === "bottom" || r === "left" || r === "right") && (e = i, i = r, r = e), t[0] = wr[i] || i, t[1] = wr[r] || r, t.join(" ");
}, fs = function(e, t) {
  if (t.tween && t.tween._time === t.tween._dur) {
    var i = t.t, r = i.style, n = t.u, o = i._gsap, s, l, h;
    if (n === "all" || n === !0)
      r.cssText = "", l = 1;
    else
      for (n = n.split(","), h = n.length; --h > -1; )
        s = n[h], Fe[s] && (l = 1, s = s === "transformOrigin" ? ce : q), Ge(i, s);
    l && (Ge(i, q), o && (o.svg && i.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Rt(i, 1), o.uncache = 1, In(r)));
  }
}, ni = {
  clearProps: function(e, t, i, r, n) {
    if (n.data !== "isFromStart") {
      var o = e._pt = new le(e._pt, t, i, 0, 0, fs);
      return o.u = r, o.pr = -10, o.tween = n, e._props.push(i), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, Ot = [1, 0, 0, 1, 0, 0], zn = {}, Nn = function(e) {
  return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, _r = function(e) {
  var t = fe(e, q);
  return Nn(t) ? Ot : t.substr(7).match(Xr).map(X);
}, Qi = function(e, t) {
  var i = e._gsap || Qe(e), r = e.style, n = _r(e), o, s, l, h;
  return i.svg && e.getAttribute("transform") ? (l = e.transform.baseVal.consolidate().matrix, n = [l.a, l.b, l.c, l.d, l.e, l.f], n.join(",") === "1,0,0,1,0,0" ? Ot : n) : (n === Ot && !e.offsetParent && e !== dt && !i.svg && (l = r.display, r.display = "block", o = e.parentNode, (!o || !e.offsetParent && !e.getBoundingClientRect().width) && (h = 1, s = e.nextElementSibling, dt.appendChild(e)), n = _r(e), l ? r.display = l : Ge(e, "display"), h && (s ? o.insertBefore(e, s) : o ? o.appendChild(e) : dt.removeChild(e))), t && n.length > 6 ? [n[0], n[1], n[4], n[5], n[12], n[13]] : n);
}, Li = function(e, t, i, r, n, o) {
  var s = e._gsap, l = n || Qi(e, !0), h = s.xOrigin || 0, c = s.yOrigin || 0, d = s.xOffset || 0, u = s.yOffset || 0, f = l[0], m = l[1], p = l[2], g = l[3], y = l[4], b = l[5], x = t.split(" "), w = parseFloat(x[0]) || 0, _ = parseFloat(x[1]) || 0, P, E, C, S;
  i ? l !== Ot && (E = f * g - m * p) && (C = w * (g / E) + _ * (-p / E) + (p * b - g * y) / E, S = w * (-m / E) + _ * (f / E) - (f * b - m * y) / E, w = C, _ = S) : (P = On(e), w = P.x + (~x[0].indexOf("%") ? w / 100 * P.width : w), _ = P.y + (~(x[1] || x[0]).indexOf("%") ? _ / 100 * P.height : _)), r || r !== !1 && s.smooth ? (y = w - h, b = _ - c, s.xOffset = d + (y * f + b * p) - y, s.yOffset = u + (y * m + b * g) - b) : s.xOffset = s.yOffset = 0, s.xOrigin = w, s.yOrigin = _, s.smooth = !!r, s.origin = t, s.originIsAbsolute = !!i, e.style[ce] = "0px 0px", o && (Re(o, s, "xOrigin", h, w), Re(o, s, "yOrigin", c, _), Re(o, s, "xOffset", d, s.xOffset), Re(o, s, "yOffset", u, s.yOffset)), e.setAttribute("data-svg-origin", w + " " + _);
}, Rt = function(e, t) {
  var i = e._gsap || new En(e);
  if ("x" in i && !t && !i.uncache)
    return i;
  var r = e.style, n = i.scaleX < 0, o = "px", s = "deg", l = getComputedStyle(e), h = fe(e, ce) || "0", c, d, u, f, m, p, g, y, b, x, w, _, P, E, C, S, M, $, k, O, I, R, z, N, Q, we, je, Ye, ke, A, ne, re;
  return c = d = u = p = g = y = b = x = w = 0, f = m = 1, i.svg = !!(e.getCTM && Rn(e)), l.translate && ((l.translate !== "none" || l.scale !== "none" || l.rotate !== "none") && (r[q] = (l.translate !== "none" ? "translate3d(" + (l.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (l.rotate !== "none" ? "rotate(" + l.rotate + ") " : "") + (l.scale !== "none" ? "scale(" + l.scale.split(" ").join(",") + ") " : "") + (l[q] !== "none" ? l[q] : "")), r.scale = r.rotate = r.translate = "none"), E = Qi(e, i.svg), i.svg && (i.uncache ? (Q = e.getBBox(), h = i.xOrigin - Q.x + "px " + (i.yOrigin - Q.y) + "px", N = "") : N = !t && e.getAttribute("data-svg-origin"), Li(e, N || h, !!N || i.originIsAbsolute, i.smooth !== !1, E)), _ = i.xOrigin || 0, P = i.yOrigin || 0, E !== Ot && ($ = E[0], k = E[1], O = E[2], I = E[3], c = R = E[4], d = z = E[5], E.length === 6 ? (f = Math.sqrt($ * $ + k * k), m = Math.sqrt(I * I + O * O), p = $ || k ? rt(k, $) * Xe : 0, b = O || I ? rt(O, I) * Xe + p : 0, b && (m *= Math.abs(Math.cos(b * ut))), i.svg && (c -= _ - (_ * $ + P * O), d -= P - (_ * k + P * I))) : (re = E[6], A = E[7], je = E[8], Ye = E[9], ke = E[10], ne = E[11], c = E[12], d = E[13], u = E[14], C = rt(re, ke), g = C * Xe, C && (S = Math.cos(-C), M = Math.sin(-C), N = R * S + je * M, Q = z * S + Ye * M, we = re * S + ke * M, je = R * -M + je * S, Ye = z * -M + Ye * S, ke = re * -M + ke * S, ne = A * -M + ne * S, R = N, z = Q, re = we), C = rt(-O, ke), y = C * Xe, C && (S = Math.cos(-C), M = Math.sin(-C), N = $ * S - je * M, Q = k * S - Ye * M, we = O * S - ke * M, ne = I * M + ne * S, $ = N, k = Q, O = we), C = rt(k, $), p = C * Xe, C && (S = Math.cos(C), M = Math.sin(C), N = $ * S + k * M, Q = R * S + z * M, k = k * S - $ * M, z = z * S - R * M, $ = N, R = Q), g && Math.abs(g) + Math.abs(p) > 359.9 && (g = p = 0, y = 180 - y), f = X(Math.sqrt($ * $ + k * k + O * O)), m = X(Math.sqrt(z * z + re * re)), C = rt(R, z), b = Math.abs(C) > 2e-4 ? C * Xe : 0, w = ne ? 1 / (ne < 0 ? -ne : ne) : 0), i.svg && (N = e.getAttribute("transform"), i.forceCSS = e.setAttribute("transform", "") || !Nn(fe(e, q)), N && e.setAttribute("transform", N))), Math.abs(b) > 90 && Math.abs(b) < 270 && (n ? (f *= -1, b += p <= 0 ? 180 : -180, p += p <= 0 ? 180 : -180) : (m *= -1, b += b <= 0 ? 180 : -180)), t = t || i.uncache, i.x = c - ((i.xPercent = c && (!t && i.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-c) ? -50 : 0))) ? e.offsetWidth * i.xPercent / 100 : 0) + o, i.y = d - ((i.yPercent = d && (!t && i.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-d) ? -50 : 0))) ? e.offsetHeight * i.yPercent / 100 : 0) + o, i.z = u + o, i.scaleX = X(f), i.scaleY = X(m), i.rotation = X(p) + s, i.rotationX = X(g) + s, i.rotationY = X(y) + s, i.skewX = b + s, i.skewY = x + s, i.transformPerspective = w + o, (i.zOrigin = parseFloat(h.split(" ")[2]) || !t && i.zOrigin || 0) && (r[ce] = oi(h)), i.xOffset = i.yOffset = 0, i.force3D = me.force3D, i.renderTransform = i.svg ? gs : Dn ? Un : ms, i.uncache = 0, i;
}, oi = function(e) {
  return (e = e.split(" "))[0] + " " + e[1];
}, bi = function(e, t, i) {
  var r = te(t);
  return X(parseFloat(t) + parseFloat(Ve(e, "x", i + "px", r))) + r;
}, ms = function(e, t) {
  t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, Un(e, t);
}, qe = "0deg", xt = "0px", We = ") ", Un = function(e, t) {
  var i = t || this, r = i.xPercent, n = i.yPercent, o = i.x, s = i.y, l = i.z, h = i.rotation, c = i.rotationY, d = i.rotationX, u = i.skewX, f = i.skewY, m = i.scaleX, p = i.scaleY, g = i.transformPerspective, y = i.force3D, b = i.target, x = i.zOrigin, w = "", _ = y === "auto" && e && e !== 1 || y === !0;
  if (x && (d !== qe || c !== qe)) {
    var P = parseFloat(c) * ut, E = Math.sin(P), C = Math.cos(P), S;
    P = parseFloat(d) * ut, S = Math.cos(P), o = bi(b, o, E * S * -x), s = bi(b, s, -Math.sin(P) * -x), l = bi(b, l, C * S * -x + x);
  }
  g !== xt && (w += "perspective(" + g + We), (r || n) && (w += "translate(" + r + "%, " + n + "%) "), (_ || o !== xt || s !== xt || l !== xt) && (w += l !== xt || _ ? "translate3d(" + o + ", " + s + ", " + l + ") " : "translate(" + o + ", " + s + We), h !== qe && (w += "rotate(" + h + We), c !== qe && (w += "rotateY(" + c + We), d !== qe && (w += "rotateX(" + d + We), (u !== qe || f !== qe) && (w += "skew(" + u + ", " + f + We), (m !== 1 || p !== 1) && (w += "scale(" + m + ", " + p + We), b.style[q] = w || "translate(0, 0)";
}, gs = function(e, t) {
  var i = t || this, r = i.xPercent, n = i.yPercent, o = i.x, s = i.y, l = i.rotation, h = i.skewX, c = i.skewY, d = i.scaleX, u = i.scaleY, f = i.target, m = i.xOrigin, p = i.yOrigin, g = i.xOffset, y = i.yOffset, b = i.forceCSS, x = parseFloat(o), w = parseFloat(s), _, P, E, C, S;
  l = parseFloat(l), h = parseFloat(h), c = parseFloat(c), c && (c = parseFloat(c), h += c, l += c), l || h ? (l *= ut, h *= ut, _ = Math.cos(l) * d, P = Math.sin(l) * d, E = Math.sin(l - h) * -u, C = Math.cos(l - h) * u, h && (c *= ut, S = Math.tan(h - c), S = Math.sqrt(1 + S * S), E *= S, C *= S, c && (S = Math.tan(c), S = Math.sqrt(1 + S * S), _ *= S, P *= S)), _ = X(_), P = X(P), E = X(E), C = X(C)) : (_ = d, C = u, P = E = 0), (x && !~(o + "").indexOf("px") || w && !~(s + "").indexOf("px")) && (x = Ve(f, "x", o, "px"), w = Ve(f, "y", s, "px")), (m || p || g || y) && (x = X(x + m - (m * _ + p * E) + g), w = X(w + p - (m * P + p * C) + y)), (r || n) && (S = f.getBBox(), x = X(x + r / 100 * S.width), w = X(w + n / 100 * S.height)), S = "matrix(" + _ + "," + P + "," + E + "," + C + "," + x + "," + w + ")", f.setAttribute("transform", S), b && (f.style[q] = S);
}, bs = function(e, t, i, r, n) {
  var o = 360, s = K(n), l = parseFloat(n) * (s && ~n.indexOf("rad") ? Xe : 1), h = l - r, c = r + h + "deg", d, u;
  return s && (d = n.split("_")[1], d === "short" && (h %= o, h !== h % (o / 2) && (h += h < 0 ? o : -o)), d === "cw" && h < 0 ? h = (h + o * gr) % o - ~~(h / o) * o : d === "ccw" && h > 0 && (h = (h - o * gr) % o - ~~(h / o) * o)), e._pt = u = new le(e._pt, t, i, r, h, Jo), u.e = c, u.u = "deg", e._props.push(i), u;
}, Er = function(e, t) {
  for (var i in t)
    e[i] = t[i];
  return e;
}, xs = function(e, t, i) {
  var r = Er({}, i._gsap), n = "perspective,force3D,transformOrigin,svgOrigin", o = i.style, s, l, h, c, d, u, f, m;
  r.svg ? (h = i.getAttribute("transform"), i.setAttribute("transform", ""), o[q] = t, s = Rt(i, 1), Ge(i, q), i.setAttribute("transform", h)) : (h = getComputedStyle(i)[q], o[q] = t, s = Rt(i, 1), o[q] = h);
  for (l in Fe)
    h = r[l], c = s[l], h !== c && n.indexOf(l) < 0 && (f = te(h), m = te(c), d = f !== m ? Ve(i, l, h, m) : parseFloat(h), u = parseFloat(c), e._pt = new le(e._pt, s, l, d, u - d, Ai), e._pt.u = m || 0, e._props.push(l));
  Er(s, r);
};
ae("padding,margin,Width,Radius", function(a, e) {
  var t = "Top", i = "Right", r = "Bottom", n = "Left", o = (e < 3 ? [t, i, r, n] : [t + n, t + i, r + i, r + n]).map(function(s) {
    return e < 2 ? a + s : "border" + s + a;
  });
  ni[e > 1 ? "border" + a : a] = function(s, l, h, c, d) {
    var u, f;
    if (arguments.length < 4)
      return u = o.map(function(m) {
        return Le(s, m, h);
      }), f = u.join(" "), f.split(u[0]).length === 5 ? u[0] : f;
    u = (c + "").split(" "), f = {}, o.forEach(function(m, p) {
      return f[m] = u[p] = u[p] || u[(p - 1) / 2 | 0];
    }), s.init(l, f, d);
  };
});
var Bn = {
  name: "css",
  register: $i,
  targetTest: function(e) {
    return e.style && e.nodeType;
  },
  init: function(e, t, i, r, n) {
    var o = this._props, s = e.style, l = i.vars.startAt, h, c, d, u, f, m, p, g, y, b, x, w, _, P, E, C, S;
    Xi || $i(), this.styles = this.styles || Fn(e), C = this.styles.props, this.tween = i;
    for (p in t)
      if (p !== "autoRound" && (c = t[p], !(de[p] && Cn(p, t, i, r, e, n)))) {
        if (f = typeof c, m = ni[p], f === "function" && (c = c.call(i, r, e, n), f = typeof c), f === "string" && ~c.indexOf("random(") && (c = Lt(c)), m)
          m(this, e, p, c, i) && (E = 1);
        else if (p.substr(0, 2) === "--")
          h = (getComputedStyle(e).getPropertyValue(p) + "").trim(), c += "", Ue.lastIndex = 0, Ue.test(h) || (g = te(h), y = te(c), y ? g !== y && (h = Ve(e, p, h, y) + y) : g && (c += g)), this.add(s, "setProperty", h, c, r, n, 0, 0, p), o.push(p), C.push(p, 0, s[p]);
        else if (f !== "undefined") {
          if (l && p in l ? (h = typeof l[p] == "function" ? l[p].call(i, r, e, n) : l[p], K(h) && ~h.indexOf("random(") && (h = Lt(h)), te(h + "") || h === "auto" || (h += me.units[p] || te(Le(e, p)) || ""), (h + "").charAt(1) === "=" && (h = Le(e, p))) : h = Le(e, p), u = parseFloat(h), b = f === "string" && c.charAt(1) === "=" && c.substr(0, 2), b && (c = c.substr(2)), d = parseFloat(c), p in Te && (p === "autoAlpha" && (u === 1 && Le(e, "visibility") === "hidden" && d && (u = 0), C.push("visibility", 0, s.visibility), Re(this, s, "visibility", u ? "inherit" : "hidden", d ? "inherit" : "hidden", !d)), p !== "scale" && p !== "transform" && (p = Te[p], ~p.indexOf(",") && (p = p.split(",")[0]))), x = p in Fe, x) {
            if (this.styles.save(p), S = c, f === "string" && c.substring(0, 6) === "var(--") {
              if (c = fe(e, c.substring(4, c.indexOf(")"))), c.substring(0, 5) === "calc(") {
                var M = e.style.perspective;
                e.style.perspective = c, c = fe(e, "perspective"), M ? e.style.perspective = M : Ge(e, "perspective");
              }
              d = parseFloat(c);
            }
            if (w || (_ = e._gsap, _.renderTransform && !t.parseTransform || Rt(e, t.parseTransform), P = t.smoothOrigin !== !1 && _.smooth, w = this._pt = new le(this._pt, s, q, 0, 1, _.renderTransform, _, 0, -1), w.dep = 1), p === "scale")
              this._pt = new le(this._pt, _, "scaleY", _.scaleY, (b ? ht(_.scaleY, b + d) : d) - _.scaleY || 0, Ai), this._pt.u = 0, o.push("scaleY", p), p += "X";
            else if (p === "transformOrigin") {
              C.push(ce, 0, s[ce]), c = ps(c), _.svg ? Li(e, c, 0, P, 0, this) : (y = parseFloat(c.split(" ")[2]) || 0, y !== _.zOrigin && Re(this, _, "zOrigin", _.zOrigin, y), Re(this, s, p, oi(h), oi(c)));
              continue;
            } else if (p === "svgOrigin") {
              Li(e, c, 1, P, 0, this);
              continue;
            } else if (p in zn) {
              bs(this, _, p, u, b ? ht(u, b + c) : c);
              continue;
            } else if (p === "smoothOrigin") {
              Re(this, _, "smooth", _.smooth, c);
              continue;
            } else if (p === "force3D") {
              _[p] = c;
              continue;
            } else if (p === "transform") {
              xs(this, c, e);
              continue;
            }
          } else p in s || (p = bt(p) || p);
          if (x || (d || d === 0) && (u || u === 0) && !Qo.test(c) && p in s)
            g = (h + "").substr((u + "").length), d || (d = 0), y = te(c) || (p in me.units ? me.units[p] : g), g !== y && (u = Ve(e, p, h, y)), this._pt = new le(this._pt, x ? _ : s, p, u, (b ? ht(u, b + d) : d) - u, !x && (y === "px" || p === "zIndex") && t.autoRound !== !1 ? is : Ai), this._pt.u = y || 0, x && S !== c ? (this._pt.b = h, this._pt.e = S, this._pt.r = ts) : g !== y && y !== "%" && (this._pt.b = h, this._pt.r = es);
          else if (p in s)
            us.call(this, e, p, h, b ? b + c : c);
          else if (p in e)
            this.add(e, p, h || e[p], b ? b + c : c, r, n);
          else if (p !== "parseTransform") {
            Ni(p, c);
            continue;
          }
          x || (p in s ? C.push(p, 0, s[p]) : typeof e[p] == "function" ? C.push(p, 2, e[p]()) : C.push(p, 1, h || e[p])), o.push(p);
        }
      }
    E && An(this);
  },
  render: function(e, t) {
    if (t.tween._time || !Zi())
      for (var i = t._pt; i; )
        i.r(e, i.d), i = i._next;
    else
      t.styles.revert();
  },
  get: Le,
  aliases: Te,
  getSetter: function(e, t, i) {
    var r = Te[t];
    return r && r.indexOf(",") < 0 && (t = r), t in Fe && t !== ce && (e._gsap.x || Le(e, "x")) ? i && mr === i ? t === "scale" ? ss : os : (mr = i || {}) && (t === "scale" ? as : ls) : e.style && !Oi(e.style[t]) ? rs : ~t.indexOf("-") ? ns : qi(e, t);
  },
  core: {
    _removeProperty: Ge,
    _getMatrix: Qi
  }
};
he.utils.checkPrefix = bt;
he.core.getStyleSaver = Fn;
(function(a, e, t, i) {
  var r = ae(a + "," + e + "," + t, function(n) {
    Fe[n] = 1;
  });
  ae(e, function(n) {
    me.units[n] = "deg", zn[n] = 1;
  }), Te[r[13]] = a + "," + e, ae(i, function(n) {
    var o = n.split(":");
    Te[o[1]] = r[o[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
ae("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(a) {
  me.units[a] = "px";
});
he.registerPlugin(Bn);
var L = he.registerPlugin(Bn) || he;
L.core.Tween;
class Me {
  constructor(e, t, i, r, n = "div") {
    this.parent = e, this.object = t, this.property = i, this._disabled = !1, this._hidden = !1, this.initialValue = this.getValue(), this.domElement = document.createElement(n), this.domElement.classList.add("lil-controller"), this.domElement.classList.add(r), this.$name = document.createElement("div"), this.$name.classList.add("lil-name"), Me.nextNameID = Me.nextNameID || 0, this.$name.id = `lil-gui-name-${++Me.nextNameID}`, this.$widget = document.createElement("div"), this.$widget.classList.add("lil-widget"), this.$disable = this.$widget, this.domElement.appendChild(this.$name), this.domElement.appendChild(this.$widget), this.domElement.addEventListener("keydown", (o) => o.stopPropagation()), this.domElement.addEventListener("keyup", (o) => o.stopPropagation()), this.parent.children.push(this), this.parent.controllers.push(this), this.parent.$children.appendChild(this.domElement), this._listenCallback = this._listenCallback.bind(this), this.name(i);
  }
  /**
   * Sets the name of the controller and its label in the GUI.
   * @param {string} name
   * @returns {this}
   */
  name(e) {
    return this._name = e, this.$name.textContent = e, this;
  }
  /**
   * Pass a function to be called whenever the value is modified by this controller.
   * The function receives the new value as its first parameter. The value of `this` will be the
   * controller.
   *
   * For function controllers, the `onChange` callback will be fired on click, after the function
   * executes.
   * @param {Function} callback
   * @returns {this}
   * @example
   * const controller = gui.add( object, 'property' );
   *
   * controller.onChange( function( v ) {
   * 	console.log( 'The value is now ' + v );
   * 	console.assert( this === controller );
   * } );
   */
  onChange(e) {
    return this._onChange = e, this;
  }
  /**
   * Calls the onChange methods of this controller and its parent GUI.
   * @protected
   */
  _callOnChange() {
    this.parent._callOnChange(this), this._onChange !== void 0 && this._onChange.call(this, this.getValue()), this._changed = !0;
  }
  /**
   * Pass a function to be called after this controller has been modified and loses focus.
   * @param {Function} callback
   * @returns {this}
   * @example
   * const controller = gui.add( object, 'property' );
   *
   * controller.onFinishChange( function( v ) {
   * 	console.log( 'Changes complete: ' + v );
   * 	console.assert( this === controller );
   * } );
   */
  onFinishChange(e) {
    return this._onFinishChange = e, this;
  }
  /**
   * Should be called by Controller when its widgets lose focus.
   * @protected
   */
  _callOnFinishChange() {
    this._changed && (this.parent._callOnFinishChange(this), this._onFinishChange !== void 0 && this._onFinishChange.call(this, this.getValue())), this._changed = !1;
  }
  /**
   * Sets the controller back to its initial value.
   * @returns {this}
   */
  reset() {
    return this.setValue(this.initialValue), this._callOnFinishChange(), this;
  }
  /**
   * Enables this controller.
   * @param {boolean} enabled
   * @returns {this}
   * @example
   * controller.enable();
   * controller.enable( false ); // disable
   * controller.enable( controller._disabled ); // toggle
   */
  enable(e = !0) {
    return this.disable(!e);
  }
  /**
   * Disables this controller.
   * @param {boolean} disabled
   * @returns {this}
   * @example
   * controller.disable();
   * controller.disable( false ); // enable
   * controller.disable( !controller._disabled ); // toggle
   */
  disable(e = !0) {
    return e === this._disabled ? this : (this._disabled = e, this.domElement.classList.toggle("lil-disabled", e), this.$disable.toggleAttribute("disabled", e), this);
  }
  /**
   * Shows the Controller after it's been hidden.
   * @param {boolean} show
   * @returns {this}
   * @example
   * controller.show();
   * controller.show( false ); // hide
   * controller.show( controller._hidden ); // toggle
   */
  show(e = !0) {
    return this._hidden = !e, this.domElement.style.display = this._hidden ? "none" : "", this;
  }
  /**
   * Hides the Controller.
   * @returns {this}
   */
  hide() {
    return this.show(!1);
  }
  /**
   * Changes this controller into a dropdown of options.
   *
   * Calling this method on an option controller will simply update the options. However, if this
   * controller was not already an option controller, old references to this controller are
   * destroyed, and a new controller is added to the end of the GUI.
   * @example
   * // safe usage
   *
   * gui.add( obj, 'prop1' ).options( [ 'a', 'b', 'c' ] );
   * gui.add( obj, 'prop2' ).options( { Big: 10, Small: 1 } );
   * gui.add( obj, 'prop3' );
   *
   * // danger
   *
   * const ctrl1 = gui.add( obj, 'prop1' );
   * gui.add( obj, 'prop2' );
   *
   * // calling options out of order adds a new controller to the end...
   * const ctrl2 = ctrl1.options( [ 'a', 'b', 'c' ] );
   *
   * // ...and ctrl1 now references a controller that doesn't exist
   * assert( ctrl2 !== ctrl1 )
   * @param {object|Array} options
   * @returns {Controller}
   */
  options(e) {
    const t = this.parent.add(this.object, this.property, e);
    return t.name(this._name), this.destroy(), t;
  }
  /**
   * Sets the minimum value. Only works on number controllers.
   * @param {number} min
   * @returns {this}
   */
  min(e) {
    return this;
  }
  /**
   * Sets the maximum value. Only works on number controllers.
   * @param {number} max
   * @returns {this}
   */
  max(e) {
    return this;
  }
  /**
   * Values set by this controller will be rounded to multiples of `step`. Only works on number
   * controllers.
   * @param {number} step
   * @returns {this}
   */
  step(e) {
    return this;
  }
  /**
   * Rounds the displayed value to a fixed number of decimals, without affecting the actual value
   * like `step()`. Only works on number controllers.
   * @example
   * gui.add( object, 'property' ).listen().decimals( 4 );
   * @param {number} decimals
   * @returns {this}
   */
  decimals(e) {
    return this;
  }
  /**
   * Calls `updateDisplay()` every animation frame. Pass `false` to stop listening.
   * @param {boolean} listen
   * @returns {this}
   */
  listen(e = !0) {
    return this._listening = e, this._listenCallbackID !== void 0 && (cancelAnimationFrame(this._listenCallbackID), this._listenCallbackID = void 0), this._listening && this._listenCallback(), this;
  }
  _listenCallback() {
    this._listenCallbackID = requestAnimationFrame(this._listenCallback);
    const e = this.save();
    e !== this._listenPrevValue && this.updateDisplay(), this._listenPrevValue = e;
  }
  /**
   * Returns `object[ property ]`.
   * @returns {any}
   */
  getValue() {
    return this.object[this.property];
  }
  /**
   * Sets the value of `object[ property ]`, invokes any `onChange` handlers and updates the display.
   * @param {any} value
   * @returns {this}
   */
  setValue(e) {
    return this.getValue() !== e && (this.object[this.property] = e, this._callOnChange(), this.updateDisplay()), this;
  }
  /**
   * Updates the display to keep it in sync with the current value. Useful for updating your
   * controllers when their values have been modified outside of the GUI.
   * @returns {this}
   */
  updateDisplay() {
    return this;
  }
  load(e) {
    return this.setValue(e), this._callOnFinishChange(), this;
  }
  save() {
    return this.getValue();
  }
  /**
   * Destroys this controller and removes it from the parent GUI.
   */
  destroy() {
    this.listen(!1), this.parent.children.splice(this.parent.children.indexOf(this), 1), this.parent.controllers.splice(this.parent.controllers.indexOf(this), 1), this.parent.$children.removeChild(this.domElement);
  }
}
class ys extends Me {
  constructor(e, t, i) {
    super(e, t, i, "lil-boolean", "label"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "checkbox"), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$widget.appendChild(this.$input), this.$input.addEventListener("change", () => {
      this.setValue(this.$input.checked), this._callOnFinishChange();
    }), this.$disable = this.$input, this.updateDisplay();
  }
  updateDisplay() {
    return this.$input.checked = this.getValue(), this;
  }
}
function Ii(a) {
  let e, t;
  return (e = a.match(/(#|0x)?([a-f0-9]{6})/i)) ? t = e[2] : (e = a.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/)) ? t = parseInt(e[1]).toString(16).padStart(2, 0) + parseInt(e[2]).toString(16).padStart(2, 0) + parseInt(e[3]).toString(16).padStart(2, 0) : (e = a.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i)) && (t = e[1] + e[1] + e[2] + e[2] + e[3] + e[3]), t ? "#" + t : !1;
}
const vs = {
  isPrimitive: !0,
  match: (a) => typeof a == "string",
  fromHexString: Ii,
  toHexString: Ii
}, zt = {
  isPrimitive: !0,
  match: (a) => typeof a == "number",
  fromHexString: (a) => parseInt(a.substring(1), 16),
  toHexString: (a) => "#" + a.toString(16).padStart(6, 0)
}, ws = {
  isPrimitive: !1,
  match: (a) => Array.isArray(a) || ArrayBuffer.isView(a),
  fromHexString(a, e, t = 1) {
    const i = zt.fromHexString(a);
    e[0] = (i >> 16 & 255) / 255 * t, e[1] = (i >> 8 & 255) / 255 * t, e[2] = (i & 255) / 255 * t;
  },
  toHexString([a, e, t], i = 1) {
    i = 255 / i;
    const r = a * i << 16 ^ e * i << 8 ^ t * i << 0;
    return zt.toHexString(r);
  }
}, _s = {
  isPrimitive: !1,
  match: (a) => Object(a) === a,
  fromHexString(a, e, t = 1) {
    const i = zt.fromHexString(a);
    e.r = (i >> 16 & 255) / 255 * t, e.g = (i >> 8 & 255) / 255 * t, e.b = (i & 255) / 255 * t;
  },
  toHexString({ r: a, g: e, b: t }, i = 1) {
    i = 255 / i;
    const r = a * i << 16 ^ e * i << 8 ^ t * i << 0;
    return zt.toHexString(r);
  }
}, Es = [vs, zt, ws, _s];
function Cs(a) {
  return Es.find((e) => e.match(a));
}
class Ss extends Me {
  constructor(e, t, i, r) {
    super(e, t, i, "lil-color"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "color"), this.$input.setAttribute("tabindex", -1), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$text = document.createElement("input"), this.$text.setAttribute("type", "text"), this.$text.setAttribute("spellcheck", "false"), this.$text.setAttribute("aria-labelledby", this.$name.id), this.$display = document.createElement("div"), this.$display.classList.add("lil-display"), this.$display.appendChild(this.$input), this.$widget.appendChild(this.$display), this.$widget.appendChild(this.$text), this._format = Cs(this.initialValue), this._rgbScale = r, this._initialValueHexString = this.save(), this._textFocused = !1, this.$input.addEventListener("input", () => {
      this._setValueFromHexString(this.$input.value);
    }), this.$input.addEventListener("blur", () => {
      this._callOnFinishChange();
    }), this.$text.addEventListener("input", () => {
      const n = Ii(this.$text.value);
      n && this._setValueFromHexString(n);
    }), this.$text.addEventListener("focus", () => {
      this._textFocused = !0, this.$text.select();
    }), this.$text.addEventListener("blur", () => {
      this._textFocused = !1, this.updateDisplay(), this._callOnFinishChange();
    }), this.$disable = this.$text, this.updateDisplay();
  }
  reset() {
    return this._setValueFromHexString(this._initialValueHexString), this;
  }
  _setValueFromHexString(e) {
    if (this._format.isPrimitive) {
      const t = this._format.fromHexString(e);
      this.setValue(t);
    } else
      this._format.fromHexString(e, this.getValue(), this._rgbScale), this._callOnChange(), this.updateDisplay();
  }
  save() {
    return this._format.toHexString(this.getValue(), this._rgbScale);
  }
  load(e) {
    return this._setValueFromHexString(e), this._callOnFinishChange(), this;
  }
  updateDisplay() {
    return this.$input.value = this._format.toHexString(this.getValue(), this._rgbScale), this._textFocused || (this.$text.value = this.$input.value.substring(1)), this.$display.style.backgroundColor = this.$input.value, this;
  }
}
class xi extends Me {
  constructor(e, t, i) {
    super(e, t, i, "lil-function"), this.$button = document.createElement("button"), this.$button.appendChild(this.$name), this.$widget.appendChild(this.$button), this.$button.addEventListener("click", (r) => {
      r.preventDefault(), this.getValue().call(this.object), this._callOnChange();
    }), this.$button.addEventListener("touchstart", () => {
    }, { passive: !0 }), this.$disable = this.$button;
  }
}
class Ps extends Me {
  constructor(e, t, i, r, n, o) {
    super(e, t, i, "lil-number"), this._initInput(), this.min(r), this.max(n);
    const s = o !== void 0;
    this.step(s ? o : this._getImplicitStep(), s), this.updateDisplay();
  }
  decimals(e) {
    return this._decimals = e, this.updateDisplay(), this;
  }
  min(e) {
    return this._min = e, this._onUpdateMinMax(), this;
  }
  max(e) {
    return this._max = e, this._onUpdateMinMax(), this;
  }
  step(e, t = !0) {
    return this._step = e, this._stepExplicit = t, this;
  }
  updateDisplay() {
    const e = this.getValue();
    if (this._hasSlider) {
      let t = (e - this._min) / (this._max - this._min);
      t = Math.max(0, Math.min(t, 1)), this.$fill.style.width = t * 100 + "%";
    }
    return this._inputFocused || (this.$input.value = this._decimals === void 0 ? e : e.toFixed(this._decimals)), this;
  }
  _initInput() {
    this.$input = document.createElement("input"), this.$input.setAttribute("type", "text"), this.$input.setAttribute("aria-labelledby", this.$name.id), window.matchMedia("(pointer: coarse)").matches && (this.$input.setAttribute("type", "number"), this.$input.setAttribute("step", "any")), this.$widget.appendChild(this.$input), this.$disable = this.$input;
    const t = () => {
      let b = parseFloat(this.$input.value);
      isNaN(b) || (this._stepExplicit && (b = this._snap(b)), this.setValue(this._clamp(b)));
    }, i = (b) => {
      const x = parseFloat(this.$input.value);
      isNaN(x) || (this._snapClampSetValue(x + b), this.$input.value = this.getValue());
    }, r = (b) => {
      b.key === "Enter" && this.$input.blur(), b.code === "ArrowUp" && (b.preventDefault(), i(this._step * this._arrowKeyMultiplier(b))), b.code === "ArrowDown" && (b.preventDefault(), i(this._step * this._arrowKeyMultiplier(b) * -1));
    }, n = (b) => {
      this._inputFocused && (b.preventDefault(), i(this._step * this._normalizeMouseWheel(b)));
    };
    let o = !1, s, l, h, c, d;
    const u = 5, f = (b) => {
      s = b.clientX, l = h = b.clientY, o = !0, c = this.getValue(), d = 0, window.addEventListener("mousemove", m), window.addEventListener("mouseup", p);
    }, m = (b) => {
      if (o) {
        const x = b.clientX - s, w = b.clientY - l;
        Math.abs(w) > u ? (b.preventDefault(), this.$input.blur(), o = !1, this._setDraggingStyle(!0, "vertical")) : Math.abs(x) > u && p();
      }
      if (!o) {
        const x = b.clientY - h;
        d -= x * this._step * this._arrowKeyMultiplier(b), c + d > this._max ? d = this._max - c : c + d < this._min && (d = this._min - c), this._snapClampSetValue(c + d);
      }
      h = b.clientY;
    }, p = () => {
      this._setDraggingStyle(!1, "vertical"), this._callOnFinishChange(), window.removeEventListener("mousemove", m), window.removeEventListener("mouseup", p);
    }, g = () => {
      this._inputFocused = !0;
    }, y = () => {
      this._inputFocused = !1, this.updateDisplay(), this._callOnFinishChange();
    };
    this.$input.addEventListener("input", t), this.$input.addEventListener("keydown", r), this.$input.addEventListener("wheel", n, { passive: !1 }), this.$input.addEventListener("mousedown", f), this.$input.addEventListener("focus", g), this.$input.addEventListener("blur", y);
  }
  _initSlider() {
    this._hasSlider = !0, this.$slider = document.createElement("div"), this.$slider.classList.add("lil-slider"), this.$fill = document.createElement("div"), this.$fill.classList.add("lil-fill"), this.$slider.appendChild(this.$fill), this.$widget.insertBefore(this.$slider, this.$input), this.domElement.classList.add("lil-has-slider");
    const e = (y, b, x, w, _) => (y - b) / (x - b) * (_ - w) + w, t = (y) => {
      const b = this.$slider.getBoundingClientRect();
      let x = e(y, b.left, b.right, this._min, this._max);
      this._snapClampSetValue(x);
    }, i = (y) => {
      this._setDraggingStyle(!0), t(y.clientX), window.addEventListener("mousemove", r), window.addEventListener("mouseup", n);
    }, r = (y) => {
      t(y.clientX);
    }, n = () => {
      this._callOnFinishChange(), this._setDraggingStyle(!1), window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", n);
    };
    let o = !1, s, l;
    const h = (y) => {
      y.preventDefault(), this._setDraggingStyle(!0), t(y.touches[0].clientX), o = !1;
    }, c = (y) => {
      y.touches.length > 1 || (this._hasScrollBar ? (s = y.touches[0].clientX, l = y.touches[0].clientY, o = !0) : h(y), window.addEventListener("touchmove", d, { passive: !1 }), window.addEventListener("touchend", u));
    }, d = (y) => {
      if (o) {
        const b = y.touches[0].clientX - s, x = y.touches[0].clientY - l;
        Math.abs(b) > Math.abs(x) ? h(y) : (window.removeEventListener("touchmove", d), window.removeEventListener("touchend", u));
      } else
        y.preventDefault(), t(y.touches[0].clientX);
    }, u = () => {
      this._callOnFinishChange(), this._setDraggingStyle(!1), window.removeEventListener("touchmove", d), window.removeEventListener("touchend", u);
    }, f = this._callOnFinishChange.bind(this), m = 400;
    let p;
    const g = (y) => {
      if (Math.abs(y.deltaX) < Math.abs(y.deltaY) && this._hasScrollBar) return;
      y.preventDefault();
      const x = this._normalizeMouseWheel(y) * this._step;
      this._snapClampSetValue(this.getValue() + x), this.$input.value = this.getValue(), clearTimeout(p), p = setTimeout(f, m);
    };
    this.$slider.addEventListener("mousedown", i), this.$slider.addEventListener("touchstart", c, { passive: !1 }), this.$slider.addEventListener("wheel", g, { passive: !1 });
  }
  _setDraggingStyle(e, t = "horizontal") {
    this.$slider && this.$slider.classList.toggle("lil-active", e), document.body.classList.toggle("lil-dragging", e), document.body.classList.toggle(`lil-${t}`, e);
  }
  _getImplicitStep() {
    return this._hasMin && this._hasMax ? (this._max - this._min) / 1e3 : 0.1;
  }
  _onUpdateMinMax() {
    !this._hasSlider && this._hasMin && this._hasMax && (this._stepExplicit || this.step(this._getImplicitStep(), !1), this._initSlider(), this.updateDisplay());
  }
  _normalizeMouseWheel(e) {
    let { deltaX: t, deltaY: i } = e;
    return Math.floor(e.deltaY) !== e.deltaY && e.wheelDelta && (t = 0, i = -e.wheelDelta / 120, i *= this._stepExplicit ? 1 : 10), t + -i;
  }
  _arrowKeyMultiplier(e) {
    let t = this._stepExplicit ? 1 : 10;
    return e.shiftKey ? t *= 10 : e.altKey && (t /= 10), t;
  }
  _snap(e) {
    let t = 0;
    return this._hasMin ? t = this._min : this._hasMax && (t = this._max), e -= t, e = Math.round(e / this._step) * this._step, e += t, e = parseFloat(e.toPrecision(15)), e;
  }
  _clamp(e) {
    return e < this._min && (e = this._min), e > this._max && (e = this._max), e;
  }
  _snapClampSetValue(e) {
    this.setValue(this._clamp(this._snap(e)));
  }
  get _hasScrollBar() {
    const e = this.parent.root.$children;
    return e.scrollHeight > e.clientHeight;
  }
  get _hasMin() {
    return this._min !== void 0;
  }
  get _hasMax() {
    return this._max !== void 0;
  }
}
class Ts extends Me {
  constructor(e, t, i, r) {
    super(e, t, i, "lil-option"), this.$select = document.createElement("select"), this.$select.setAttribute("aria-labelledby", this.$name.id), this.$display = document.createElement("div"), this.$display.classList.add("lil-display"), this.$select.addEventListener("change", () => {
      this.setValue(this._values[this.$select.selectedIndex]), this._callOnFinishChange();
    }), this.$select.addEventListener("focus", () => {
      this.$display.classList.add("lil-focus");
    }), this.$select.addEventListener("blur", () => {
      this.$display.classList.remove("lil-focus");
    }), this.$widget.appendChild(this.$select), this.$widget.appendChild(this.$display), this.$disable = this.$select, this.options(r);
  }
  options(e) {
    return this._values = Array.isArray(e) ? e : Object.values(e), this._names = Array.isArray(e) ? e : Object.keys(e), this.$select.replaceChildren(), this._names.forEach((t) => {
      const i = document.createElement("option");
      i.textContent = t, this.$select.appendChild(i);
    }), this.updateDisplay(), this;
  }
  updateDisplay() {
    const e = this.getValue(), t = this._values.indexOf(e);
    return this.$select.selectedIndex = t, this.$display.textContent = t === -1 ? e : this._names[t], this;
  }
}
class Ms extends Me {
  constructor(e, t, i) {
    super(e, t, i, "lil-string"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "text"), this.$input.setAttribute("spellcheck", "false"), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$input.addEventListener("input", () => {
      this.setValue(this.$input.value);
    }), this.$input.addEventListener("keydown", (r) => {
      r.code === "Enter" && this.$input.blur();
    }), this.$input.addEventListener("blur", () => {
      this._callOnFinishChange();
    }), this.$widget.appendChild(this.$input), this.$disable = this.$input, this.updateDisplay();
  }
  updateDisplay() {
    return this.$input.value = this.getValue(), this;
  }
}
var As = `.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;
function ks(a) {
  const e = document.createElement("style");
  e.innerHTML = a;
  const t = document.querySelector("head link[rel=stylesheet], head style");
  t ? document.head.insertBefore(e, t) : document.head.appendChild(e);
}
let Cr = !1;
class Ji {
  /**
   * Creates a panel that holds controllers.
   * @example
   * new GUI();
   * new GUI( { container: document.getElementById( 'custom' ) } );
   *
   * @param {object} [options]
   * @param {boolean} [options.autoPlace=true]
   * Adds the GUI to `document.body` and fixes it to the top right of the page.
   *
   * @param {Node} [options.container]
   * Adds the GUI to this DOM element. Overrides `autoPlace`.
   *
   * @param {number} [options.width=245]
   * Width of the GUI in pixels, usually set when name labels become too long. Note that you can make
   * name labels wider in CSS with `.lil‑gui { ‑‑name‑width: 55% }`.
   *
   * @param {string} [options.title=Controls]
   * Name to display in the title bar.
   *
   * @param {boolean} [options.closeFolders=false]
   * Pass `true` to close all folders in this GUI by default.
   *
   * @param {boolean} [options.injectStyles=true]
   * Injects the default stylesheet into the page if this is the first GUI.
   * Pass `false` to use your own stylesheet.
   *
   * @param {number} [options.touchStyles=true]
   * Makes controllers larger on touch devices. Pass `false` to disable touch styles.
   *
   * @param {GUI} [options.parent]
   * Adds this GUI as a child in another GUI. Usually this is done for you by `addFolder()`.
   */
  constructor({
    parent: e,
    autoPlace: t = e === void 0,
    container: i,
    width: r,
    title: n = "Controls",
    closeFolders: o = !1,
    injectStyles: s = !0,
    touchStyles: l = !0
  } = {}) {
    if (this.parent = e, this.root = e ? e.root : this, this.children = [], this.controllers = [], this.folders = [], this._closed = !1, this._hidden = !1, this.domElement = document.createElement("div"), this.domElement.classList.add("lil-gui"), this.$title = document.createElement("button"), this.$title.classList.add("lil-title"), this.$title.setAttribute("aria-expanded", !0), this.$title.addEventListener("click", () => this.openAnimated(this._closed)), this.$title.addEventListener("touchstart", () => {
    }, { passive: !0 }), this.$children = document.createElement("div"), this.$children.classList.add("lil-children"), this.domElement.appendChild(this.$title), this.domElement.appendChild(this.$children), this.title(n), this.parent) {
      this.parent.children.push(this), this.parent.folders.push(this), this.parent.$children.appendChild(this.domElement);
      return;
    }
    this.domElement.classList.add("lil-root"), l && this.domElement.classList.add("lil-allow-touch-styles"), !Cr && s && (ks(As), Cr = !0), i ? i.appendChild(this.domElement) : t && (this.domElement.classList.add("lil-auto-place", "autoPlace"), document.body.appendChild(this.domElement)), r && this.domElement.style.setProperty("--width", r + "px"), this._closeFolders = o;
  }
  /**
   * Adds a controller to the GUI, inferring controller type using the `typeof` operator.
   * @example
   * gui.add( object, 'property' );
   * gui.add( object, 'number', 0, 100, 1 );
   * gui.add( object, 'options', [ 1, 2, 3 ] );
   *
   * @param {object} object The object the controller will modify.
   * @param {string} property Name of the property to control.
   * @param {number|object|Array} [$1] Minimum value for number controllers, or the set of
   * selectable values for a dropdown.
   * @param {number} [max] Maximum value for number controllers.
   * @param {number} [step] Step value for number controllers.
   * @returns {Controller}
   */
  add(e, t, i, r, n) {
    if (Object(i) === i)
      return new Ts(this, e, t, i);
    const o = e[t];
    switch (typeof o) {
      case "number":
        return new Ps(this, e, t, i, r, n);
      case "boolean":
        return new ys(this, e, t);
      case "string":
        return new Ms(this, e, t);
      case "function":
        return new xi(this, e, t);
    }
    console.error(`gui.add failed
	property:`, t, `
	object:`, e, `
	value:`, o);
  }
  /**
   * Adds a color controller to the GUI.
   * @example
   * params = {
   * 	cssColor: '#ff00ff',
   * 	rgbColor: { r: 0, g: 0.2, b: 0.4 },
   * 	customRange: [ 0, 127, 255 ],
   * };
   *
   * gui.addColor( params, 'cssColor' );
   * gui.addColor( params, 'rgbColor' );
   * gui.addColor( params, 'customRange', 255 );
   *
   * @param {object} object The object the controller will modify.
   * @param {string} property Name of the property to control.
   * @param {number} rgbScale Maximum value for a color channel when using an RGB color. You may
   * need to set this to 255 if your colors are too bright.
   * @returns {Controller}
   */
  addColor(e, t, i = 1) {
    return new Ss(this, e, t, i);
  }
  /**
   * Adds a folder to the GUI, which is just another GUI. This method returns
   * the nested GUI so you can add controllers to it.
   * @example
   * const folder = gui.addFolder( 'Position' );
   * folder.add( position, 'x' );
   * folder.add( position, 'y' );
   * folder.add( position, 'z' );
   *
   * @param {string} title Name to display in the folder's title bar.
   * @returns {GUI}
   */
  addFolder(e) {
    const t = new Ji({ parent: this, title: e });
    return this.root._closeFolders && t.close(), t;
  }
  /**
   * Recalls values that were saved with `gui.save()`.
   * @param {object} obj
   * @param {boolean} recursive Pass false to exclude folders descending from this GUI.
   * @returns {this}
   */
  load(e, t = !0) {
    return e.controllers && this.controllers.forEach((i) => {
      i instanceof xi || i._name in e.controllers && i.load(e.controllers[i._name]);
    }), t && e.folders && this.folders.forEach((i) => {
      i._title in e.folders && i.load(e.folders[i._title]);
    }), this;
  }
  /**
   * Returns an object mapping controller names to values. The object can be passed to `gui.load()` to
   * recall these values.
   * @example
   * {
   * 	controllers: {
   * 		prop1: 1,
   * 		prop2: 'value',
   * 		...
   * 	},
   * 	folders: {
   * 		folderName1: { controllers, folders },
   * 		folderName2: { controllers, folders }
   * 		...
   * 	}
   * }
   *
   * @param {boolean} recursive Pass false to exclude folders descending from this GUI.
   * @returns {object}
   */
  save(e = !0) {
    const t = {
      controllers: {},
      folders: {}
    };
    return this.controllers.forEach((i) => {
      if (!(i instanceof xi)) {
        if (i._name in t.controllers)
          throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);
        t.controllers[i._name] = i.save();
      }
    }), e && this.folders.forEach((i) => {
      if (i._title in t.folders)
        throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);
      t.folders[i._title] = i.save();
    }), t;
  }
  /**
   * Opens a GUI or folder. GUI and folders are open by default.
   * @param {boolean} open Pass false to close.
   * @returns {this}
   * @example
   * gui.open(); // open
   * gui.open( false ); // close
   * gui.open( gui._closed ); // toggle
   */
  open(e = !0) {
    return this._setClosed(!e), this.$title.setAttribute("aria-expanded", !this._closed), this.domElement.classList.toggle("lil-closed", this._closed), this;
  }
  /**
   * Closes the GUI.
   * @returns {this}
   */
  close() {
    return this.open(!1);
  }
  _setClosed(e) {
    this._closed !== e && (this._closed = e, this._callOnOpenClose(this));
  }
  /**
   * Shows the GUI after it's been hidden.
   * @param {boolean} show
   * @returns {this}
   * @example
   * gui.show();
   * gui.show( false ); // hide
   * gui.show( gui._hidden ); // toggle
   */
  show(e = !0) {
    return this._hidden = !e, this.domElement.style.display = this._hidden ? "none" : "", this;
  }
  /**
   * Hides the GUI.
   * @returns {this}
   */
  hide() {
    return this.show(!1);
  }
  openAnimated(e = !0) {
    return this._setClosed(!e), this.$title.setAttribute("aria-expanded", !this._closed), requestAnimationFrame(() => {
      const t = this.$children.clientHeight;
      this.$children.style.height = t + "px", this.domElement.classList.add("lil-transition");
      const i = (n) => {
        n.target === this.$children && (this.$children.style.height = "", this.domElement.classList.remove("lil-transition"), this.$children.removeEventListener("transitionend", i));
      };
      this.$children.addEventListener("transitionend", i);
      const r = e ? this.$children.scrollHeight : 0;
      this.domElement.classList.toggle("lil-closed", !e), requestAnimationFrame(() => {
        this.$children.style.height = r + "px";
      });
    }), this;
  }
  /**
   * Change the title of this GUI.
   * @param {string} title
   * @returns {this}
   */
  title(e) {
    return this._title = e, this.$title.textContent = e, this;
  }
  /**
   * Resets all controllers to their initial values.
   * @param {boolean} recursive Pass false to exclude folders descending from this GUI.
   * @returns {this}
   */
  reset(e = !0) {
    return (e ? this.controllersRecursive() : this.controllers).forEach((i) => i.reset()), this;
  }
  /**
   * Pass a function to be called whenever a controller in this GUI changes.
   * @param {function({object:object, property:string, value:any, controller:Controller})} callback
   * @returns {this}
   * @example
   * gui.onChange( event => {
   * 	event.object     // object that was modified
   * 	event.property   // string, name of property
   * 	event.value      // new value of controller
   * 	event.controller // controller that was modified
   * } );
   */
  onChange(e) {
    return this._onChange = e, this;
  }
  _callOnChange(e) {
    this.parent && this.parent._callOnChange(e), this._onChange !== void 0 && this._onChange.call(this, {
      object: e.object,
      property: e.property,
      value: e.getValue(),
      controller: e
    });
  }
  /**
   * Pass a function to be called whenever a controller in this GUI has finished changing.
   * @param {function({object:object, property:string, value:any, controller:Controller})} callback
   * @returns {this}
   * @example
   * gui.onFinishChange( event => {
   * 	event.object     // object that was modified
   * 	event.property   // string, name of property
   * 	event.value      // new value of controller
   * 	event.controller // controller that was modified
   * } );
   */
  onFinishChange(e) {
    return this._onFinishChange = e, this;
  }
  _callOnFinishChange(e) {
    this.parent && this.parent._callOnFinishChange(e), this._onFinishChange !== void 0 && this._onFinishChange.call(this, {
      object: e.object,
      property: e.property,
      value: e.getValue(),
      controller: e
    });
  }
  /**
   * Pass a function to be called when this GUI or its descendants are opened or closed.
   * @param {function(GUI)} callback
   * @returns {this}
   * @example
   * gui.onOpenClose( changedGUI => {
   * 	console.log( changedGUI._closed );
   * } );
   */
  onOpenClose(e) {
    return this._onOpenClose = e, this;
  }
  _callOnOpenClose(e) {
    this.parent && this.parent._callOnOpenClose(e), this._onOpenClose !== void 0 && this._onOpenClose.call(this, e);
  }
  /**
   * Destroys all DOM elements and event listeners associated with this GUI.
   */
  destroy() {
    this.parent && (this.parent.children.splice(this.parent.children.indexOf(this), 1), this.parent.folders.splice(this.parent.folders.indexOf(this), 1)), this.domElement.parentElement && this.domElement.parentElement.removeChild(this.domElement), Array.from(this.children).forEach((e) => e.destroy());
  }
  /**
   * Returns an array of controllers contained by this GUI and its descendents.
   * @returns {Controller[]}
   */
  controllersRecursive() {
    let e = Array.from(this.controllers);
    return this.folders.forEach((t) => {
      e = e.concat(t.controllersRecursive());
    }), e;
  }
  /**
   * Returns an array of folders contained by this GUI and its descendents.
   * @returns {GUI[]}
   */
  foldersRecursive() {
    let e = Array.from(this.folders);
    return this.folders.forEach((t) => {
      e = e.concat(t.foldersRecursive());
    }), e;
  }
}
const v = {
  sky: "#100e0c",
  text: "#fff7e9",
  accent: "#ff9457",
  ink: "#271202",
  sea: "#151414",
  land: "#3d3027",
  halo: "#fa7431",
  route: "#ff8954",
  secondary: "#ffdc86",
  surface: "#191512",
  muted: "#bcafa4",
  line: "#59463a",
  panel: "rgba(25, 21, 18, 0.94)",
  highlight: "rgba(255, 148, 87, 0.15)"
}, Y = "Geist, system-ui, -apple-system, sans-serif", er = [
  "#3987e5",
  // blue
  "#d95926",
  // orange
  "#199e70",
  // aqua
  "#c98500",
  // yellow
  "#d55181",
  // magenta
  "#008300",
  // green
  "#9085e9",
  // violet
  "#e66767"
  // red
], Tt = er.length;
let Sr = !1;
function $s() {
  if (Sr) return;
  Sr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-chart-panel", "true"), a.textContent = `
    .gralobe-chart-panel {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      background: ${v.sky};
      font-family: ${Y};
      color: ${v.text};
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
      z-index: 45;
    }
    .gralobe-chart-panel.visible { opacity: 1; pointer-events: auto; }

    .gralobe-chart-head {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-bottom: 1px solid rgba(255,255,255,0.09);
    }
    .gralobe-chart-title {
      flex: 1 1 auto;
      font-size: 13px;
      font-weight: 600;
      color: ${v.text};
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .gralobe-chart-title span { color: ${v.muted}; font-weight: 400; }

    .gralobe-chart-types { display: flex; gap: 2px; flex: 0 0 auto; }
    .gralobe-chart-type {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.12);
      color: ${v.muted};
      font: inherit; font-size: 11px;
      padding: 3px 10px; cursor: pointer;
    }
    .gralobe-chart-type:first-child { border-radius: 5px 0 0 5px; }
    .gralobe-chart-type:last-child { border-radius: 0 5px 5px 0; }
    .gralobe-chart-type:hover { background: rgba(255,255,255,0.1); color: ${v.text}; }
    .gralobe-chart-type.active {
      background: ${v.highlight}; border-color: ${v.accent}; color: ${v.text};
    }

    .gralobe-chart-close {
      flex: 0 0 auto;
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 9px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 5px;
      color: ${v.text}; font: inherit; font-size: 11px;
      cursor: pointer;
    }
    .gralobe-chart-close:hover {
      color: ${v.text}; border-color: ${v.accent}; background: ${v.highlight};
    }
    .gralobe-chart-close svg { width: 13px; height: 13px; }

    /* --- country picker ------------------------------------------------- */
    .gralobe-chart-controls {
      flex: 0 0 auto; position: relative;
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.09);
    }
    .gralobe-chart-picker-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 5px; color: ${v.text}; font: inherit; font-size: 11px;
      padding: 4px 9px; cursor: pointer; white-space: nowrap;
    }
    .gralobe-chart-picker-btn:hover { border-color: ${v.accent}; color: ${v.text}; }

    .gralobe-chart-sel {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 5px; color: ${v.text}; font: inherit; font-size: 11px;
      padding: 4px 6px; cursor: pointer; outline: none; max-width: 12em;
    }
    .gralobe-chart-sel:hover, .gralobe-chart-sel:focus { border-color: ${v.accent}; color: ${v.text}; }
    .gralobe-chart-sel option { background: ${v.surface}; color: ${v.text}; }
    .gralobe-chart-sel.hidden { display: none; }
    .gralobe-chart-lbl {
      font-size: 10px; color: ${v.muted}; text-transform: uppercase; letter-spacing: 0.4px;
    }

    .gralobe-chart-drop {
      position: absolute; top: calc(100% - 2px); left: 12px; z-index: 5;
      width: 244px; max-height: 264px; display: none; flex-direction: column;
      background: ${v.surface}; border: 1px solid rgba(255,255,255,0.16);
      border-radius: 6px; box-shadow: 0 10px 28px rgba(0,0,0,0.55);
    }
    .gralobe-chart-drop.open { display: flex; }
    .gralobe-chart-search {
      flex: 0 0 auto; margin: 7px; padding: 5px 7px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 4px; color: ${v.text}; font: inherit; font-size: 11px; outline: none;
    }
    .gralobe-chart-search:focus { border-color: ${v.accent}; }
    .gralobe-chart-list { flex: 1 1 auto; overflow-y: auto; padding: 0 3px 6px; }
    .gralobe-chart-list::-webkit-scrollbar { width: 7px; }
    .gralobe-chart-list::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.18); border-radius: 4px;
    }
    .gralobe-chart-opt {
      display: flex; align-items: center; gap: 7px;
      padding: 4px 7px; border-radius: 4px; cursor: pointer; font-size: 11px;
      color: ${v.text};
    }
    .gralobe-chart-opt:hover { background: rgba(255,255,255,0.07); }
    .gralobe-chart-opt input { accent-color: ${v.accent}; cursor: pointer; margin: 0; }
    .gralobe-chart-opt.disabled { opacity: 0.4; cursor: not-allowed; }
    .gralobe-chart-opt.disabled input { cursor: not-allowed; }
    .gralobe-chart-swatch {
      width: 9px; height: 9px; border-radius: 2px; flex: 0 0 auto;
    }

    /* --- legend --------------------------------------------------------- */
    .gralobe-chart-legend { display: flex; flex-wrap: wrap; gap: 4px 12px; }
    .gralobe-chart-leg {
      display: inline-flex; align-items: center; gap: 5px;
      font-size: 11px; color: ${v.muted};
    }
    .gralobe-chart-leg i {
      width: 9px; height: 9px; border-radius: 2px; display: inline-block;
    }

    /* --- plot ----------------------------------------------------------- */
    .gralobe-chart-plot { flex: 1 1 auto; position: relative; min-height: 0; }
    .gralobe-chart-plot svg { display: block; width: 100%; height: 100%; }
    .gralobe-chart-empty {
      position: absolute; inset: 0; display: flex;
      align-items: center; justify-content: center; text-align: center;
      color: ${v.muted}; font-size: 12px; padding: 20px; line-height: 1.6;
    }

    .gralobe-chart-tip {
      position: absolute; display: none; pointer-events: none; z-index: 8;
      background: ${v.surface}; border: 1px solid rgba(255,255,255,0.16);
      border-radius: 6px; padding: 7px 9px; font-size: 11px; line-height: 1.5;
      box-shadow: 0 6px 18px rgba(0,0,0,0.5); white-space: nowrap;
    }
    .gralobe-chart-tip b { color: ${v.text}; font-weight: 600; }
    .gralobe-chart-tip .r { display: flex; align-items: center; gap: 6px; color: ${v.muted}; }
    .gralobe-chart-tip .r i { width: 8px; height: 8px; border-radius: 2px; }
    .gralobe-chart-tip .r u { text-decoration: none; margin-left: auto; color: ${v.text}; font-variant-numeric: tabular-nums; }
  `, document.head.appendChild(a);
}
function G(a) {
  return a.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Pr(a, e) {
  if (!Number.isFinite(a) || !Number.isFinite(e)) return { lo: 0, hi: 1, ticks: [0, 1] };
  if (a === e) {
    const c = Math.abs(a) * 0.1 || 1;
    a -= c, e += c;
  }
  const i = (e - a) / 4, r = 10 ** Math.floor(Math.log10(i)), n = i / r, o = (n >= 5 ? 10 : n >= 2 ? 5 : n >= 1 ? 2 : 1) * r, s = Math.floor(a / o) * o, l = Math.ceil(e / o) * o, h = [];
  for (let c = s; c <= l + o * 0.5; c += o) h.push(Number(c.toFixed(10)));
  return { lo: s, hi: l, ticks: h };
}
function Tr(a) {
  const e = Math.abs(a);
  return e >= 1e9 ? `${(a / 1e9).toFixed(1)}B` : e >= 1e6 ? `${(a / 1e6).toFixed(1)}M` : e >= 1e3 ? `${(a / 1e3).toFixed(1)}k` : e >= 100 ? a.toFixed(0) : e >= 1 ? a.toFixed(1) : a.toFixed(2);
}
function Mr(a, e, t) {
  const i = a.map(Number), r = i[0], n = i[i.length - 1] - r, o = i.every(Number.isFinite) && n > 0;
  return a.map(
    (s, l) => e + (a.length === 1 ? t / 2 : (o ? (i[l] - r) / n : l / (a.length - 1)) * t)
  );
}
const nt = v.muted, Ar = "rgba(255,255,255,0.07)", kr = "rgba(255,255,255,0.16)";
class Ls {
  element;
  titleEl;
  legendEl;
  plotEl;
  tipEl;
  dropEl;
  listEl;
  searchEl;
  pickerBtn;
  metricSel;
  yearSel;
  countries = [];
  pinnedOrder = null;
  selected = [];
  colorOf = () => er[0];
  chartType = "line";
  data = null;
  visible = !1;
  resizeObserver = null;
  onSelectionChange;
  constructor(e, t = {}) {
    $s(), this.onSelectionChange = t.onSelectionChange, getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-chart-panel", this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.element.setAttribute("data-testid", "chart-panel"), this.element.innerHTML = `
      <div class="gralobe-chart-head">
        <div class="gralobe-chart-title" data-testid="chart-title"></div>
        <div class="gralobe-chart-types">
          <button class="gralobe-chart-type active" data-type="line" type="button">Line</button>
          <button class="gralobe-chart-type" data-type="bar" type="button">Bar</button>
        </div>
        <button class="gralobe-chart-close" type="button" data-testid="chart-back"
          aria-label="Back to globe view" title="Back to globe view">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          Globe
        </button>
      </div>
      <div class="gralobe-chart-controls">
        <span class="gralobe-chart-lbl">Data</span>
        <select class="gralobe-chart-sel" data-testid="chart-metric" aria-label="Metric"></select>
        <select class="gralobe-chart-sel" data-testid="chart-year" aria-label="Year"></select>
        <button class="gralobe-chart-picker-btn" type="button" data-testid="chart-picker">Countries ▾</button>
        <div class="gralobe-chart-legend" data-testid="chart-legend"></div>
        <div class="gralobe-chart-drop">
          <input class="gralobe-chart-search" type="text" placeholder="Search countries…" />
          <div class="gralobe-chart-list" data-testid="chart-list"></div>
        </div>
      </div>
      <div class="gralobe-chart-plot" data-testid="chart-plot">
        <div class="gralobe-chart-tip"></div>
      </div>
    `, e.appendChild(this.element), this.titleEl = this.element.querySelector(".gralobe-chart-title"), this.legendEl = this.element.querySelector(".gralobe-chart-legend"), this.plotEl = this.element.querySelector(".gralobe-chart-plot"), this.tipEl = this.element.querySelector(".gralobe-chart-tip"), this.dropEl = this.element.querySelector(".gralobe-chart-drop"), this.listEl = this.element.querySelector(".gralobe-chart-list"), this.searchEl = this.element.querySelector(".gralobe-chart-search"), this.pickerBtn = this.element.querySelector(".gralobe-chart-picker-btn"), this.metricSel = this.element.querySelector(
      '[data-testid="chart-metric"]'
    ), this.yearSel = this.element.querySelector('[data-testid="chart-year"]'), this.metricSel.onchange = () => t.onMetricChange?.(this.metricSel.value), this.yearSel.onchange = () => t.onYearChange?.(Number(this.yearSel.value)), this.element.querySelector(".gralobe-chart-close").onclick = () => {
      this.hide(), t.onClose?.();
    }, this.element.querySelectorAll(".gralobe-chart-type").forEach((i) => {
      i.onclick = () => {
        this.chartType = i.dataset.type, this.element.querySelectorAll(".gralobe-chart-type").forEach((r) => {
          r.classList.toggle("active", r === i);
        }), t.onTypeChange?.(this.chartType), this.draw();
      };
    }), this.pickerBtn.onclick = (i) => {
      i.stopPropagation(), this.dropEl.classList.toggle("open") && (this.pinSelectedFirst(), this.searchEl.focus());
    }, this.searchEl.addEventListener("input", () => this.renderList()), this.element.addEventListener("click", (i) => {
      !this.dropEl.contains(i.target) && this.dropEl.classList.contains("open") && (this.dropEl.classList.remove("open"), this.pinnedOrder = null);
    }), ["wheel", "dblclick", "mousedown"].forEach((i) => {
      this.element.addEventListener(i, (r) => r.stopPropagation());
    }), this.resizeObserver = new ResizeObserver(() => this.draw()), this.resizeObserver.observe(this.plotEl);
  }
  /** Supply the full country list plus the colour assignment owned by GlobeViz. */
  setCountries(e, t, i) {
    this.countries = e, this.selected = t, this.colorOf = i, this.renderList();
  }
  /** Metric picker contents (the same statistics the globe's Data panel offers). */
  setMetrics(e, t) {
    this.metricSel.innerHTML = e.map((i) => `<option value="${G(i.id)}">${G(i.name)}</option>`).join(""), this.metricSel.value = t, this.metricSel.classList.toggle("hidden", e.length === 0);
  }
  /** Year picker contents; hidden when the active metric has no history. */
  setYears(e, t) {
    this.yearSel.innerHTML = e.map((i, r) => `<option value="${r}">${G(i)}</option>`).join(""), this.yearSel.value = String(t), this.yearSel.classList.toggle("hidden", e.length === 0);
  }
  getSelected() {
    return [...this.selected];
  }
  getChartType() {
    return this.chartType;
  }
  /**
   * Snapshot an ordering with the ticked countries first. Held until the
   * dropdown closes, so re-renders triggered by toggling a box don't reshuffle
   * the list under the pointer.
   */
  pinSelectedFirst() {
    const e = new Set(this.selected);
    this.pinnedOrder = [
      ...this.countries.filter((t) => e.has(t.id)),
      ...this.countries.filter((t) => !e.has(t.id))
    ].map((t) => t.id), this.renderList();
  }
  /** Apply the pinned ordering, if one is active. */
  orderedCountries() {
    if (!this.pinnedOrder) return this.countries;
    const e = new Map(this.pinnedOrder.map((t, i) => [t, i]));
    return [...this.countries].sort((t, i) => (e.get(t.id) ?? 1e9) - (e.get(i.id) ?? 1e9));
  }
  renderList() {
    const e = this.searchEl.value.trim().toLowerCase(), t = this.orderedCountries(), i = e ? t.filter((n) => n.name.toLowerCase().includes(e)) : t, r = this.selected.length >= Tt;
    this.listEl.innerHTML = i.slice(0, 300).map((n) => {
      const o = this.selected.includes(n.id), s = !o && r, l = o ? `<span class="gralobe-chart-swatch" style="background:${this.colorOf(n.id)}"></span>` : '<span class="gralobe-chart-swatch" style="background:transparent"></span>';
      return `<label class="gralobe-chart-opt${s ? " disabled" : ""}"><input type="checkbox" value="${G(n.id)}"${o ? " checked" : ""}${s ? " disabled" : ""} />${l}<span>${G(n.name)}</span></label>`;
    }).join(""), i.length === 0 && (this.listEl.innerHTML = `<div style="padding:8px;color:${v.muted};font-size:11px;">No match</div>`), this.listEl.querySelectorAll("input").forEach((n) => {
      n.onchange = () => {
        const o = n.value;
        this.selected = n.checked ? [...this.selected, o].slice(0, Tt) : this.selected.filter((s) => s !== o), this.onSelectionChange?.(this.selected), this.renderList();
      };
    }), this.pickerBtn.textContent = `Countries (${this.selected.length}) ▾`;
  }
  render(e) {
    this.data = e, this.titleEl.innerHTML = `${G(e.metricName)}` + (this.chartType === "bar" ? ` <span>· ${G(e.year)}</span>` : " <span>· over time</span>"), this.legendEl.innerHTML = e.series.map(
      (t) => `<span class="gralobe-chart-leg"><i style="background:${t.color}"></i>${G(t.name)}</span>`
    ).join(""), this.renderList(), this.draw();
  }
  draw() {
    if (!this.data) return;
    this.tipEl.style.display = "none", this.titleEl.innerHTML = `${G(this.data.metricName)} <span>· ${this.chartType === "bar" ? G(this.data.year) : "over time"}</span>`;
    const e = this.plotEl.clientWidth, t = this.plotEl.clientHeight;
    if (e < 40 || t < 40) return;
    const i = this.plotEl.querySelector("svg");
    i && i.remove();
    const r = this.plotEl.querySelector(".gralobe-chart-empty");
    if (r && r.remove(), this.data.series.length === 0) {
      const o = document.createElement("div");
      o.className = "gralobe-chart-empty", o.textContent = "Pick one or more countries to compare.", this.plotEl.appendChild(o);
      return;
    }
    if (this.chartType === "line" && this.data.years.length === 0) {
      const o = document.createElement("div");
      o.className = "gralobe-chart-empty", o.textContent = `${this.data.metricName} has no year-by-year data — switch to Bar to compare current values.`, this.plotEl.appendChild(o);
      return;
    }
    const n = this.chartType === "line" ? this.lineChart(e, t) : this.barChart(e, t);
    this.plotEl.insertAdjacentHTML("afterbegin", n), this.attachHover(e, t);
  }
  lineChart(e, t) {
    const i = this.data, r = { t: 14, r: 74, b: 30, l: 56 }, n = Math.max(10, e - r.l - r.r), o = Math.max(10, t - r.t - r.b), s = i.series.flatMap(
      (x) => x.values.filter((w) => w !== null && Number.isFinite(w))
    );
    if (s.length === 0)
      return `<svg viewBox="0 0 ${e} ${t}" role="img" aria-label="No data"><text x="${e / 2}" y="${t / 2}" text-anchor="middle" font-size="12" fill="${nt}">No data for the selected countries</text></svg>`;
    const { lo: l, hi: h, ticks: c } = Pr(Math.min(...s), Math.max(...s)), d = Mr(i.years, r.l, n), u = (x) => d[x], f = (x) => r.t + o - (x - l) / (h - l || 1) * o;
    let m = "";
    c.forEach((x) => {
      const w = f(x);
      m += `<line x1="${r.l}" y1="${w.toFixed(1)}" x2="${r.l + n}" y2="${w.toFixed(1)}" stroke="${Ar}" stroke-width="1"/>`, m += `<text x="${r.l - 7}" y="${(w + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="${nt}" style="font-variant-numeric:tabular-nums">${Tr(x)}</text>`;
    }), m += `<line x1="${r.l}" y1="${r.t + o}" x2="${r.l + n}" y2="${r.t + o}" stroke="${kr}" stroke-width="1"/>`;
    const p = Math.max(1, Math.ceil(i.years.length / Math.max(2, Math.floor(n / 46))));
    i.years.forEach((x, w) => {
      w % p !== 0 && w !== i.years.length - 1 || (m += `<text x="${u(w).toFixed(1)}" y="${r.t + o + 15}" text-anchor="middle" font-size="9.5" fill="${nt}" style="font-variant-numeric:tabular-nums">${G(x)}</text>`);
    });
    let g = "", y = "";
    const b = i.series.length <= 4;
    return i.series.forEach((x) => {
      const w = [];
      let _ = [];
      if (x.values.forEach((P, E) => {
        P === null || !Number.isFinite(P) ? (_.length && w.push(_.join(" ")), _ = []) : _.push(`${u(E).toFixed(1)},${f(P).toFixed(1)}`);
      }), _.length && w.push(_.join(" ")), w.forEach((P) => {
        if (P.split(" ").length === 1) {
          const [E, C] = P.split(",");
          g += `<circle cx="${E}" cy="${C}" r="2.5" fill="${x.color}"/>`;
        } else
          g += `<polyline points="${P}" fill="none" stroke="${x.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      }), b) {
        let P = -1;
        if (x.values.forEach((E, C) => {
          E !== null && Number.isFinite(E) && (P = C);
        }), P >= 0) {
          const E = f(x.values[P]);
          y += `<circle cx="${u(P).toFixed(1)}" cy="${E.toFixed(1)}" r="3" fill="${x.color}" stroke="${v.sky}" stroke-width="2"/><text x="${(u(P) + 7).toFixed(1)}" y="${(E + 3.5).toFixed(1)}" font-size="10" fill="${v.muted}">${G(x.name.slice(0, 12))}</text>`;
        }
      }
    }), `<svg viewBox="0 0 ${e} ${t}" role="img" aria-label="${G(i.metricName)} over time">${m}${g}${y}</svg>`;
  }
  barChart(e, t) {
    const i = this.data, r = { t: 22, r: 14, b: 48, l: 56 }, n = Math.max(10, e - r.l - r.r), o = Math.max(10, t - r.t - r.b), s = i.series.map((x) => x.valueAtYear).filter((x) => x !== null && Number.isFinite(x));
    if (s.length === 0)
      return `<svg viewBox="0 0 ${e} ${t}"><text x="${e / 2}" y="${t / 2}" text-anchor="middle" font-size="12" fill="${nt}">No data for ${G(i.year)}</text></svg>`;
    const { lo: l, hi: h, ticks: c } = Pr(Math.min(0, ...s), Math.max(0, ...s)), d = (x) => r.t + o - (x - l) / (h - l || 1) * o;
    let u = "";
    c.forEach((x) => {
      const w = d(x);
      u += `<line x1="${r.l}" y1="${w.toFixed(1)}" x2="${r.l + n}" y2="${w.toFixed(1)}" stroke="${Ar}" stroke-width="1"/>`, u += `<text x="${r.l - 7}" y="${(w + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="${nt}" style="font-variant-numeric:tabular-nums">${Tr(x)}</text>`;
    }), u += `<line x1="${r.l}" y1="${d(Math.max(l, 0)).toFixed(1)}" x2="${r.l + n}" y2="${d(Math.max(l, 0)).toFixed(1)}" stroke="${kr}" stroke-width="1"/>`;
    const f = i.series.length, m = n / f, g = Math.max(6, Math.min(54, m - 2 * 2)), y = d(Math.max(l, 0));
    let b = "";
    return i.series.forEach((x, w) => {
      const _ = r.l + m * w + m / 2, P = x.name.length > 11 ? `${x.name.slice(0, 10)}…` : x.name;
      if (x.valueAtYear === null || !Number.isFinite(x.valueAtYear))
        b += `<text x="${_.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="${v.muted}">no data</text>`;
      else {
        const E = d(x.valueAtYear), C = Math.min(E, y), S = Math.max(1, Math.abs(y - E)), M = Math.min(4, g / 2, S), $ = `M${(_ - g / 2).toFixed(1)},${(C + S).toFixed(1)} L${(_ - g / 2).toFixed(1)},${(C + M).toFixed(1)} Q${(_ - g / 2).toFixed(1)},${C.toFixed(1)} ${(_ - g / 2 + M).toFixed(1)},${C.toFixed(1)} L${(_ + g / 2 - M).toFixed(1)},${C.toFixed(1)} Q${(_ + g / 2).toFixed(1)},${C.toFixed(1)} ${(_ + g / 2).toFixed(1)},${(C + M).toFixed(1)} L${(_ + g / 2).toFixed(1)},${(C + S).toFixed(1)} Z`, k = `M${(_ - g / 2).toFixed(1)},${C.toFixed(1)} L${(_ - g / 2).toFixed(1)},${(C + S - M).toFixed(1)} Q${(_ - g / 2).toFixed(1)},${(C + S).toFixed(1)} ${(_ - g / 2 + M).toFixed(1)},${(C + S).toFixed(1)} L${(_ + g / 2 - M).toFixed(1)},${(C + S).toFixed(1)} Q${(_ + g / 2).toFixed(1)},${(C + S).toFixed(1)} ${(_ + g / 2).toFixed(1)},${(C + S - M).toFixed(1)} L${(_ + g / 2).toFixed(1)},${C.toFixed(1)} Z`;
        b += `<path d="${x.valueAtYear < 0 ? k : $}" fill="${x.color}"/><text x="${_.toFixed(1)}" y="${(x.valueAtYear < 0 ? C + S + 13 : C - 6).toFixed(1)}" text-anchor="middle" font-size="10" fill="${v.text}" style="font-variant-numeric:tabular-nums">${G(i.format(x.valueAtYear))}</text>`;
      }
      b += `<text x="${_.toFixed(1)}" y="${(r.t + o + 31).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="${nt}">${G(P)}</text>`;
    }), `<svg viewBox="0 0 ${e} ${t}" role="img" aria-label="${G(i.metricName)} by country, ${G(i.year)}">${u}${b}</svg>`;
  }
  /**
   * Hover layer. Line charts get a crosshair listing every series at the
   * nearest year; bar charts get a per-bar tooltip. Hit areas span the whole
   * column/slot rather than the mark itself, so nothing needs pixel-hunting.
   */
  attachHover(e, t) {
    const i = this.data, r = this.plotEl.querySelector("svg");
    if (!i || !r || i.series.length === 0) return;
    const n = this.chartType === "line", o = n ? { t: 14, r: 74, b: 30, l: 56 } : { t: 22, r: 14, b: 48, l: 56 }, s = Math.max(10, e - o.l - o.r), l = Math.max(10, t - o.t - o.b), h = () => {
      this.tipEl.style.display = "none", r.querySelector(".hoverline")?.remove();
    };
    r.addEventListener("mouseleave", h), r.addEventListener("mousemove", (c) => {
      const d = r.getBoundingClientRect(), u = (c.clientX - d.left) / d.width * e, f = (c.clientY - d.top) / d.height * t;
      if (u < o.l || u > o.l + s || f < o.t || f > o.t + l + 12) return h();
      let m = "", p = 0;
      if (n) {
        const b = Mr(i.years, o.l, s), x = b.reduce(
          (w, _, P) => Math.abs(_ - u) < Math.abs(b[w] - u) ? P : w,
          0
        );
        p = b[x], r.querySelector(".hoverline")?.remove(), r.insertAdjacentHTML(
          "beforeend",
          `<line class="hoverline" x1="${p.toFixed(1)}" y1="${o.t}" x2="${p.toFixed(1)}" y2="${o.t + l}" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>`
        ), m = `<b>${G(i.years[x])}</b>`, i.series.forEach((w) => {
          const _ = w.values[x];
          m += `<div class="r"><i style="background:${w.color}"></i>${G(w.name)}<u>${_ == null || !Number.isFinite(_) ? "—" : G(i.format(_))}</u></div>`;
        });
      } else {
        const b = s / i.series.length, x = Math.max(0, Math.min(i.series.length - 1, Math.floor((u - o.l) / b))), w = i.series[x];
        p = o.l + b * x + b / 2, m = `<b>${G(w.name)}</b><div class="r"><i style="background:${w.color}"></i>${G(i.year)}<u>${w.valueAtYear === null || !Number.isFinite(w.valueAtYear) ? "—" : G(i.format(w.valueAtYear))}</u></div>`;
      }
      this.tipEl.innerHTML = m, this.tipEl.style.display = "block";
      const g = this.tipEl.offsetWidth, y = Math.max(4, Math.min(e - g - 4, p / e * this.plotEl.clientWidth + 12));
      this.tipEl.style.left = `${y}px`, this.tipEl.style.top = `${Math.min(t - this.tipEl.offsetHeight - 4, f + 10)}px`;
    });
  }
  show() {
    this.element.classList.add("visible"), this.element.inert = !1, this.element.setAttribute("aria-hidden", "false"), this.visible = !0, this.draw();
  }
  hide() {
    this.element.classList.remove("visible"), this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.dropEl.classList.remove("open"), this.visible = !1;
  }
  isVisible() {
    return this.visible;
  }
  dispose() {
    this.resizeObserver?.disconnect(), this.resizeObserver = null, this.element.remove();
  }
}
const Gt = 4096, Vt = 2048, Is = `
  self.onmessage = async (e) => {
    const { url, objectName, idProperty, topojsonUrl } = e.data;
    
    try {
      self.postMessage({ status: "Fetching data...", progress: 0.1 });
      const response = await fetch(url);
      if (!response.ok) throw new Error('Fetch failed: ' + response.statusText);
      
      const data = await response.json();
      let features;

      // Check if it's already GeoJSON
      if (data.type === 'FeatureCollection') {
        features = data.features;
      } else {
      if (!self.topojson) {
        self.postMessage({ status: "Loading dependencies..." });
        importScripts(topojsonUrl);
      }
      // Assume TopoJSON
      self.postMessage({ status: "Processing TopoJSON...", progress: 0.4 });
      const topology = data;
        let objects = topology.objects[objectName];
        
        if (!objects) {
          // Fallback to first object if specific name not found
          const firstKey = Object.keys(topology.objects)[0];
          if (firstKey) {
            console.warn('Object "' + objectName + '" not found, falling back to "' + firstKey + '"');
            objects = topology.objects[firstKey];
          } else {
            throw new Error('Object "' + objectName + '" not found and no objects available');
          }
        }

        // Convert to GeoJSON features
        // @ts-ignore - topojson is loaded via importScripts
        const geojson = topojson.feature(topology, objects);
        features = geojson.features;
      }

      // Map custom ID property if specified
      if (idProperty && features) {
        features.forEach(f => {
          if (f.properties && f.properties[idProperty]) {
            f.id = f.properties[idProperty];
          }
        });
      }
      
      self.postMessage({ status: "Complete", progress: 1.0 });
      self.postMessage({ 
        success: true, 
        features: features 
      });
    } catch (error) {
      self.postMessage({ 
        success: false, 
        error: error.message 
      });
    }
  };
`;
class ct {
  canvas;
  ctx;
  countries = [];
  loaded = !1;
  statsMap;
  featureLabels = [];
  topologyConfig;
  // State for progressive rendering
  currentRenderId = 0;
  // Callback for loading progress (0-1)
  onProgress;
  // Callback when texture has been updated (for progressive rendering)
  onTextureUpdate;
  // Static cache to share loaded topology data across instances
  static cache = /* @__PURE__ */ new Map();
  constructor(e, t, i) {
    this.canvas = document.createElement("canvas"), this.canvas.width = Gt, this.canvas.height = Vt, this.ctx = this.canvas.getContext("2d", { willReadFrequently: !0 }), this.onProgress = t, this.onTextureUpdate = i, this.topologyConfig = {
      url: e?.url ?? "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
      objectName: e?.objectName || "countries",
      disableNormalization: e?.disableNormalization || !1,
      idProperty: e?.idProperty,
      labelProperty: e?.labelProperty
    }, this.statsMap = /* @__PURE__ */ new Map(), Ce.forEach((r) => {
      this.statsMap.set(r.id, r);
    }), this.loadCountries();
  }
  async loadCountries() {
    const e = `${this.topologyConfig.url}|${this.topologyConfig.objectName}|${this.topologyConfig.idProperty || ""}`;
    if (!this.topologyConfig.url) {
      this.loaded = !0, this.onProgress?.(1);
      return;
    }
    if (this.onProgress?.(0.1), !ct.cache.has(e)) {
      const t = (async () => {
        try {
          let i;
          i = await this.loadInWorker(
            this.topologyConfig.url,
            this.topologyConfig.objectName,
            this.topologyConfig.idProperty
          ), this.onProgress?.(0.4);
          const r = 200, n = i.length;
          for (let o = 0; o < n; o += r) {
            i.slice(o, o + r).forEach((h) => {
              h.path = this.createPath(h);
            });
            const l = 0.4 + 0.6 * (o + r) / n;
            this.onProgress?.(Math.min(0.99, l)), await new Promise((h) => setTimeout(h, 0));
          }
          return console.log(
            `Loaded and processed ${i.length} boundaries from ${this.topologyConfig.objectName}`
          ), i;
        } catch (i) {
          throw console.error("Failed to load map boundaries:", i), i;
        }
      })();
      ct.cache.set(e, t);
    }
    try {
      this.countries = await ct.cache.get(e), this.loaded = !0, this.updateFeatureLabels(), this.onProgress?.(1);
    } catch (t) {
      ct.cache.delete(e), console.error("Error loading cached topology:", t), this.loaded = !0;
    }
  }
  /**
   * Run fetch and topojson conversion in a Web Worker
   */
  loadInWorker(e, t, i) {
    return new Promise((r, n) => {
      const o = new Blob([Is], { type: "application/javascript" }), s = URL.createObjectURL(o), l = new Worker(s), h = setTimeout(() => {
        l.terminate(), URL.revokeObjectURL(s), n(new Error(`Worker timed out after 15s loading ${t}`));
      }, 15e3);
      l.onmessage = (u) => {
        if (u.data.status) {
          this.onProgress?.(u.data.progress || 0, u.data.status);
          return;
        }
        clearTimeout(h), URL.revokeObjectURL(s), l.terminate(), u.data.success ? r(u.data.features) : n(new Error(u.data.error));
      }, l.onerror = (u) => {
        clearTimeout(h), URL.revokeObjectURL(s), l.terminate(), n(new Error("Worker error: " + u.message));
      };
      const c = new URL(e, window.location.href).href, d = new URL(
        "https://unpkg.com/topojson-client@3/dist/topojson-client.min.js",
        window.location.href
      ).href;
      l.postMessage({
        url: c,
        objectName: t,
        idProperty: i,
        topojsonUrl: d
      });
    });
  }
  /**
   * Wait for country data to load
   */
  async waitForLoad() {
    const e = Date.now();
    for (; !this.loaded; ) {
      if (Date.now() - e > 2e4) {
        console.error("ChoroplethRenderer.waitForLoad timed out after 20s. Forcing continuation."), this.loaded = !0;
        break;
      }
      await new Promise((t) => setTimeout(t, 100));
    }
  }
  /**
   * manually set features (e.g. for Urban Mapper)
   */
  setFeatures(e) {
    e.forEach((t) => {
      t.path || (t.path = this.createPath(t));
    }), this.countries = e, this.loaded = !0, this.topologyConfig && (this.topologyConfig.disableNormalization = !0), this.updateFeatureLabels();
  }
  /**
   * Add features to the existing set (e.g. overlay cities on top of countries)
   */
  addFeatures(e) {
    e.forEach((t) => {
      t.path || (t.path = this.createPath(t));
    }), this.countries = [...this.countries, ...e], this.topologyConfig && (this.topologyConfig.disableNormalization = !0), this.updateFeatureLabels();
  }
  /**
   * Update feature labels from current countries
   */
  updateFeatureLabels() {
    this.featureLabels = this.countries.map((e) => {
      const t = this.computeCentroid(e);
      if (!t) return null;
      let i = "";
      if (this.topologyConfig?.labelProperty && (i = e.properties?.[this.topologyConfig.labelProperty] || ""), i || (i = e.properties?.name || e.properties?.NAME || e.properties?.Name || e.properties?.label || e.properties?.LABEL || ""), !i && e.properties) {
        const n = Object.keys(e.properties);
        for (const o of n) {
          const s = o.toLowerCase(), l = e.properties[o];
          if (typeof l == "string" && (s.includes("name") || s.includes("label") || s.includes("title"))) {
            i = l;
            break;
          }
        }
      }
      let r = e.id ?? e.properties?.id;
      return this.topologyConfig?.idProperty && (r = e.properties?.[this.topologyConfig.idProperty]), {
        id: String(r ?? ""),
        name: i,
        lat: t[1],
        lon: t[0]
      };
    }).filter((e) => e !== null && e.id !== "" && e.name !== "");
  }
  /**
   * Get labels for all custom features (with centroids)
   */
  getFeatureLabels() {
    return this.featureLabels;
  }
  /**
   * Compute centroid of a GeoJSON feature (simple average for polygons)
   */
  computeCentroid(e) {
    const t = e.geometry;
    if (!t) return null;
    let i = [];
    if (t.type === "Point")
      return t.coordinates;
    if (t.type === "Polygon")
      i = t.coordinates.flat();
    else if (t.type === "MultiPolygon")
      i = t.coordinates.flat(2);
    else
      return null;
    if (i.length === 0) return null;
    let r = 0, n = 0;
    for (const o of i)
      r += o[0], n += o[1];
    return [r / i.length, n / i.length];
  }
  /**
   * Render a choropleth texture for the given statistic
   * Now supporting Progressive Rendering to prevent UI freezes
   */
  renderTexture(e) {
    this.currentRenderId++;
    const t = this.currentRenderId;
    if (this.ctx.fillStyle = `${v.sea}e6`, this.ctx.fillRect(0, 0, Gt, Vt), this.onTextureUpdate?.(), !this.loaded)
      return this.canvas;
    const i = this.countries.length < 1500;
    this.ctx.lineWidth = 0.5, this.ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    const r = 500, n = this.countries.length;
    let o = 0;
    const s = () => {
      if (this.currentRenderId !== t) return;
      const l = Math.min(o + r, n);
      for (let h = o; h < l; h++) {
        const c = this.countries[h], d = this.statsMap.get(c.id);
        let u = "#2a2a2a";
        if (d) {
          const f = e.accessor(d), m = Zn(e, f);
          u = this.interpolateColor(e.colorScale, m);
        }
        this.drawFeature(c, u, i);
      }
      o = l, this.onTextureUpdate?.(), o < n && requestAnimationFrame(s);
    };
    return requestAnimationFrame(s), this.canvas;
  }
  // Optimized draw using cached Path2D
  drawFeature(e, t, i) {
    const r = e.path;
    r && (this.ctx.fillStyle = t, this.ctx.fill(r), i && this.ctx.stroke(r));
  }
  // Pre-calculate path for a feature
  createPath(e) {
    const t = new Path2D(), { geometry: i } = e;
    if (i.type === "Polygon")
      this.addPolygonToPath(t, i.coordinates);
    else if (i.type === "MultiPolygon")
      i.coordinates.forEach((r) => {
        this.addPolygonToPath(t, r);
      });
    else if (i.type === "Point") {
      const [r, n] = i.coordinates, [o, s] = this.projectPoint(r, n);
      t.arc(o, s, 4, 0, Math.PI * 2);
    }
    return t;
  }
  addPolygonToPath(e, t) {
    t.forEach((i) => {
      let r = null;
      i.forEach((n, o) => {
        const s = n[0], l = n[1], [h, c] = this.projectPoint(s, l), d = r !== null && Math.abs(s - r) > 180;
        o === 0 || d ? e.moveTo(h, c) : e.lineTo(h, c), r = s;
      }), e.closePath();
    });
  }
  projectPoint(e, t) {
    const i = (e + 180) / 360 * Gt, r = (90 - t) / 180 * Vt;
    return [i, r];
  }
  interpolateColor(e, t) {
    const i = (c) => ({
      r: parseInt(c.slice(1, 3), 16),
      g: parseInt(c.slice(3, 5), 16),
      b: parseInt(c.slice(5, 7), 16)
    }), [r, n, o] = e.map(i);
    let s, l, h;
    if (t < 0.5) {
      const c = t * 2;
      s = Math.round(r.r + (n.r - r.r) * c), l = Math.round(r.g + (n.g - r.g) * c), h = Math.round(r.b + (n.b - r.b) * c);
    } else {
      const c = (t - 0.5) * 2;
      s = Math.round(n.r + (o.r - n.r) * c), l = Math.round(n.g + (o.g - n.g) * c), h = Math.round(n.b + (o.b - n.b) * c);
    }
    return `rgb(${s}, ${l}, ${h})`;
  }
  /**
   * Render a choropleth texture with custom values
   */
  renderCustomTexture(e, t, i) {
    this.currentRenderId++;
    const r = this.currentRenderId;
    if (this.ctx.fillStyle = `${v.sea}e6`, this.ctx.fillRect(0, 0, Gt, Vt), this.onTextureUpdate?.(), !this.loaded)
      return this.canvas;
    const n = this.topologyConfig?.disableNormalization ? e instanceof Map ? Object.fromEntries(e) : e : jr(e), o = this.countries.length < 1500;
    this.ctx.lineWidth = 0.5, this.ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    const s = 500, l = this.countries.length;
    let h = 0;
    const c = () => {
      if (this.currentRenderId !== r) return;
      const d = Math.min(h + s, l);
      for (let u = h; u < d; u++) {
        const f = this.countries[u], m = n[f.id];
        let p = "#2a2a2a";
        if (m !== void 0) {
          const g = Math.max(
            0,
            Math.min(1, (m - i[0]) / (i[1] - i[0]))
          );
          p = this.interpolateColor(t, g);
        }
        this.drawFeature(f, p, o);
      }
      h = d, this.onTextureUpdate?.(), h < l && requestAnimationFrame(c);
    };
    return requestAnimationFrame(c), this.canvas;
  }
  getCanvas() {
    return this.canvas;
  }
  getDataURL() {
    return this.canvas.toDataURL("image/png");
  }
  /**
   * Get the statistics map (for data label mode)
   */
  getStatsMap() {
    return this.statsMap;
  }
  /**
   * Get the name of a feature by its ID (using pre-computed feature labels)
   */
  getFeatureName(e) {
    let t = this.featureLabels.find((r) => r.id === e);
    if (!t && e.startsWith("0")) {
      const r = String(parseInt(e, 10));
      t = this.featureLabels.find((n) => n.id === r);
    }
    if (t) return t.name;
    const i = this.countries.find((r) => r.id === e || r.properties?.id === e);
    if (i)
      return i.properties.name || i.properties.NAME || i.properties.Name || i.id;
  }
  /**
   * Get all loaded features (for hover detection)
   */
  getFeatures() {
    return this.countries;
  }
  getBounds() {
    return this.computeBoundsForFeatures(this.countries);
  }
  /** Find a single loaded feature by id, with the same zero-padding fallback as `getFeatureName`. */
  findFeatureById(e) {
    let t = this.countries.find((i) => i.id === e || i.properties?.id === e);
    if (!t && e.startsWith("0")) {
      const i = String(parseInt(e, 10));
      t = this.countries.find((r) => r.id === i || r.properties?.id === i);
    }
    return t;
  }
  /** Lon/lat bounding box of a single feature (for zooming to one country/region). */
  getFeatureBounds(e) {
    const t = this.findFeatureById(e);
    return t ? this.computeBoundsForFeatures([t]) : null;
  }
  /** Centroid `[lon, lat]` of a single feature (for centering the camera on it). */
  getFeatureCentroid(e) {
    const t = this.findFeatureById(e);
    return t ? this.computeCentroid(t) : null;
  }
  computeBoundsForFeatures(e) {
    if (e.length === 0) return null;
    let t = 1 / 0, i = -1 / 0, r = 1 / 0, n = -1 / 0, o = 0, s = 1 / 0, l = -1 / 0, h = 1 / 0, c = -1 / 0, d = 0;
    const u = (b) => {
      if (typeof b[0] == "number") {
        const x = b[0], w = b[1];
        x < 0 ? (x < t && (t = x), x > i && (i = x), w < r && (r = w), w > n && (n = w), o++) : (x < s && (s = x), x > l && (l = x), w < h && (h = w), w > c && (c = w), d++);
      } else
        b.forEach(u);
    };
    if (e.forEach((b) => {
      b.geometry && u(b.geometry.coordinates);
    }), o === 0 && d === 0) return null;
    if (o === 0) return [s, h, l, c];
    if (d === 0) return [t, r, i, n];
    const f = Math.min(t, s), m = Math.max(i, l);
    if (m - f > 180) {
      if (o > d * 2)
        return [t, r, i, n];
      if (d > o * 2)
        return [s, h, l, c];
    }
    const g = Math.min(r, h), y = Math.max(n, c);
    return [f, g, m, y];
  }
}
const Fs = {
  // Major economies
  CN: [35, 105],
  IN: [22, 78],
  US: [39, -98],
  ID: [-2, 118],
  PK: [30, 70],
  BR: [-10, -55],
  NG: [9, 8],
  BD: [24, 90],
  RU: [60, 100],
  MX: [23, -102],
  JP: [36, 138],
  ET: [9, 38.5],
  PH: [12, 122],
  EG: [27, 30],
  VN: [16, 108],
  // Europe
  DE: [51, 10],
  TR: [39, 35],
  IR: [32, 53],
  TH: [15, 101],
  GB: [54, -2],
  FR: [46, 2],
  IT: [42.5, 12.5],
  ZA: [-29, 24],
  TZ: [-6, 35],
  KE: [0, 38],
  KR: [36, 128],
  CO: [4, -72],
  ES: [40, -4],
  AR: [-34, -64],
  UG: [1, 32],
  DZ: [28, 3],
  UA: [49, 32],
  IQ: [33, 44],
  PL: [52, 20],
  CA: [56, -106],
  MA: [32, -5],
  SA: [24, 45],
  PE: [-10, -76],
  AU: [-25, 134],
  MY: [4, 109.5],
  GH: [8, -1],
  NP: [28, 84],
  VE: [7, -66],
  MG: [-19, 47],
  CM: [6, 12],
  // Nordic & small high-HDI
  NL: [52.5, 5.5],
  CL: [-34, -71],
  SE: [62, 15],
  NO: [64, 10],
  SG: [1.3, 103.8],
  NZ: [-42, 174],
  IE: [53, -8],
  IL: [31, 35],
  AE: [24, 54],
  CH: [47, 8],
  AT: [47.5, 14.5],
  PT: [39.5, -8],
  GR: [39, 22],
  CZ: [49.8, 15.5],
  BE: [50.8, 4],
  HU: [47, 20],
  FI: [64, 26],
  DK: [56, 10],
  IS: [65, -18],
  // Africa
  CD: [-3, 22],
  SD: [16, 30],
  AO: [-12.5, 18.5],
  MZ: [-18, 35],
  CI: [7.5, -5.5],
  NE: [17, 10],
  BF: [12, -1.5],
  ML: [17, -4],
  SN: [14.5, -14.5],
  ZM: [-15, 28],
  ZW: [-19, 29.5],
  RW: [-2, 30],
  // Asia
  AF: [33, 65],
  MM: [21, 96],
  KP: [40, 127],
  MN: [46, 105],
  LK: [7.8, 80.8],
  KZ: [48, 67],
  UZ: [41, 64],
  // Latin America
  CU: [22, -79.5],
  EC: [-1.5, -78.5],
  GT: [15.5, -90.3],
  BO: [-17, -65],
  HN: [15, -86.5],
  PY: [-23, -58],
  UY: [-33, -56],
  CR: [10, -84],
  PA: [9, -80]
}, Ds = /* @__PURE__ */ new Set([
  "CN",
  "IN",
  "US",
  "BR",
  "RU",
  "JP",
  "DE",
  "GB",
  "FR",
  "AU",
  "CA",
  "MX",
  "ID",
  "SA",
  "ZA",
  "EG",
  "NG",
  "AR",
  "IT",
  "ES",
  "KR",
  "TR",
  "PL",
  "NL",
  "CH",
  "SE",
  "NO",
  "PK",
  "BD",
  "VN"
]), Os = /* @__PURE__ */ new Set(["CN", "IN", "US", "BR", "RU", "AU", "CA"]), Rs = /* @__PURE__ */ new Set(["RU", "CA", "US", "CN", "BR", "AU"]), zs = /* @__PURE__ */ new Set([
  "IN",
  "AR",
  "KZ",
  "DZ",
  "CD",
  "SA",
  "MX",
  "ID",
  "SD",
  "LY",
  "IR",
  "MN",
  "PE",
  "TD",
  "NE",
  "AO",
  "ML",
  "ZA",
  "CO",
  "ET",
  "BO",
  "MR",
  "EG",
  "TZ",
  "NG",
  "VE",
  "PK",
  "TR",
  "CL",
  "MM"
]), Ns = /* @__PURE__ */ new Set([
  "AF",
  "UA",
  "MG",
  "MZ",
  "FR",
  "ES",
  "TH",
  "CM",
  "PG",
  "JP",
  "DE",
  "VN",
  "MY",
  "CI",
  "PL",
  "IT",
  "PH",
  "EC",
  "BF",
  "NZ",
  "GB",
  "GH",
  "RO",
  "LA",
  "GY",
  "OM",
  "BY",
  "KH",
  "SN",
  "UG",
  "NO",
  "SE",
  "FI",
  "MR",
  "ZM",
  "ZW",
  "NP",
  "MA",
  "IQ",
  "BD"
]);
class Us {
  labelRenderer;
  labels = [];
  labelGroup;
  currentStyle = "none";
  sphereRadius;
  currentMorph = 0;
  globe = null;
  camera = null;
  dataIds = /* @__PURE__ */ new Set();
  reserveToolbar;
  constructor(e, t, i = !0, r = !1) {
    this.reserveToolbar = r, this.sphereRadius = t, window.getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.labelRenderer = new Xn();
    const o = e.clientWidth || 800, s = e.clientHeight || 600;
    this.labelRenderer.setSize(o, s), this.labelRenderer.domElement.style.position = "absolute", this.labelRenderer.domElement.style.top = "0", this.labelRenderer.domElement.style.left = "0", this.labelRenderer.domElement.style.pointerEvents = "none", this.labelRenderer.domElement.style.zIndex = "5", e.appendChild(this.labelRenderer.domElement), this.labelGroup = new T.Group(), this.injectStyles(), i && this.createLabels();
  }
  injectStyles() {
    const e = document.createElement("style");
    e.textContent = `
      .country-label {
        font-family: system-ui, -apple-system, sans-serif;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.9);
        text-shadow:
          0 1px 2px rgba(0, 0, 0, 1),
          0 0 3px rgba(0, 0, 0, 0.9),
          0 0 5px rgba(0, 0, 0, 0.7);
        white-space: nowrap;
        pointer-events: none;
        user-select: none;
        transform: translateX(-50%);
        transition: opacity 0.3s ease;
        letter-spacing: 0.5px;
        text-transform: uppercase;
      }

      /* Size categories - proportional to country size */
      .country-label.size-large {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 1.5px;
        color: rgba(255, 255, 255, 0.95);
      }

      .country-label.size-medium {
        font-size: 8px;
        font-weight: 500;
        letter-spacing: 1px;
        color: rgba(255, 255, 255, 0.9);
      }

      .country-label.size-small {
        font-size: 8px;
        font-weight: 500;
        letter-spacing: 0.5px;
        color: rgba(255, 255, 255, 0.8);
      }

      .country-label.size-tiny {
        font-size: 8px;
        letter-spacing: 0.2px;
        color: rgba(255, 255, 255, 0.7);
      }

      .country-label.hidden {
        opacity: 0 !important;
        visibility: hidden;
      }

      .country-label.custom-label {
        font-size: 10px;
        line-height: 1.2;
      }

      /* Minimal style - bold for the 7 largest */
      .label-style-minimal .country-label.size-large {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 2px;
        color: #fff;
      }

      /* Major style - balanced visibility */
      .label-style-major .country-label.size-large {
        font-size: 9px;
        font-weight: 600;
      }

      .label-style-major .country-label.size-medium {
        font-size: 7px;
      }

      /* All style - harmonized visibility */
      .label-style-all .country-label {
        color: rgba(255, 255, 255, 0.85);
      }

      .label-style-all .country-label.size-large {
        font-size: 8px;
        color: rgba(255, 255, 255, 0.95);
      }

      .label-style-all .country-label.size-tiny {
        font-size: 4.5px;
        color: rgba(255, 255, 255, 0.8);
      }
    `, document.head.appendChild(e);
  }
  getSizeCategory(e) {
    return Rs.has(e) ? "large" : zs.has(e) ? "medium" : Ns.has(e) ? "small" : "tiny";
  }
  createLabels() {
    Ce.forEach((e) => {
      const t = Fs[e.code];
      if (!t) return;
      const [i, r] = t, n = this.getSizeCategory(e.code), o = document.createElement("div");
      o.className = `country-label hidden size-${n}`, o.textContent = e.name;
      const s = new rr(o), l = {
        element: o,
        object: s,
        country: e,
        lat: i,
        lon: r,
        sizeCategory: n
      };
      this.labelGroup.add(s), this.labels.push(l), this.updateLabelPosition(s, l, this.currentMorph);
    });
  }
  /**
   * Add custom labels (for cities, states, or any geographic points)
   * These are added to the existing country labels
   */
  addCustomLabels(e) {
    const t = (o) => String(parseInt(o, 10) || o).toLowerCase(), i = (o) => o.toLowerCase().replace(/^the\s+/, "").trim(), r = new Set(this.labels.map((o) => t(o.country.id))), n = new Set(this.labels.map((o) => i(o.country.name)));
    e.forEach((o) => {
      const s = t(o.id), l = i(o.name);
      if (r.has(s) || n.has(l)) return;
      r.add(s), n.add(l);
      const h = o.size || "small", c = document.createElement("div");
      c.className = `country-label hidden size-${h} custom-label`, c.textContent = o.name;
      const d = new rr(c), u = {
        id: o.id,
        code: o.id,
        name: o.name
      }, f = {
        element: c,
        object: d,
        country: u,
        lat: o.lat,
        lon: o.lon,
        sizeCategory: h
      };
      this.labelGroup.add(d), this.labels.push(f), this.dataIds.add(o.id), this.updateLabelPosition(d, f, this.currentMorph);
    }), this.setStyle(this.currentStyle);
  }
  /**
   * Clear all custom labels (keeps country labels)
   */
  clearCustomLabels() {
    this.labels.filter((t) => t.element.classList.contains("custom-label")).forEach((t) => {
      this.labelGroup.remove(t.object), t.element.remove(), this.dataIds.delete(t.country.code);
    }), this.labels = this.labels.filter((t) => !t.element.classList.contains("custom-label"));
    for (const t of this.labels)
      t.object.visible = !0, t.object.parent || this.labelGroup.add(t.object);
  }
  localPos = new T.Vector3();
  worldPos = new T.Vector3();
  cameraDirection = new T.Vector3();
  labelNormal = new T.Vector3();
  updateLabelPosition(e, t, i) {
    const { lat: r, lon: n, element: o } = t, s = (n + 180) / 360, l = (r + 90) / 180, h = (s - 0.5) * 2 * Math.PI, c = (l - 0.5) * Math.PI, d = this.sphereRadius + 0.3, u = d * Math.cos(c) * Math.sin(h), f = d * Math.sin(c), m = d * Math.cos(c) * Math.cos(h), p = 2 * Math.PI * this.sphereRadius, g = Math.PI * this.sphereRadius, y = (s - 0.5) * p, b = (l - 0.5) * g, x = 0.3, w = i * i * (3 - 2 * i);
    if (this.localPos.set(
      y + w * (u - y),
      b + w * (f - b),
      x + w * (m - x)
    ), this.globe) {
      this.worldPos.copy(this.localPos), this.worldPos.applyMatrix4(this.globe.matrixWorld), e.position.copy(this.worldPos);
      let _ = 1;
      this.camera && w > 0.5 && (this.cameraDirection.copy(this.camera.position).normalize(), this.labelNormal.set(u, f, m).normalize(), this.labelNormal.applyMatrix4(this.globe.matrixWorld).normalize(), _ = this.labelNormal.dot(this.cameraDirection) > 0.15 ? 1 : 0);
      let P = 1;
      if (this.camera) {
        let C = 150;
        switch (w > 0.5 ? C = this.camera.position.length() : C = Math.abs(this.camera.position.z), t.sizeCategory) {
          case "tiny":
            P = 1 - Math.min(1, Math.max(0, (C - 120) / 30));
            break;
          case "small":
            P = 1 - Math.min(1, Math.max(0, (C - 150) / 40));
            break;
          case "medium":
            P = 1 - Math.min(1, Math.max(0, (C - 200) / 50));
            break;
          case "large":
            P = 1 - Math.min(1, Math.max(0, (C - 300) / 100));
            break;
        }
      }
      const E = _ * P;
      E < 0.05 ? o.style.opacity = "0" : o.style.opacity = String(E);
    } else {
      e.position.copy(this.localPos);
      let _ = 1;
      if (this.camera) {
        const P = Math.abs(this.camera.position.z);
        switch (t.sizeCategory) {
          case "tiny":
            _ = 1 - Math.min(1, Math.max(0, (P - 120) / 30));
            break;
          case "small":
            _ = 1 - Math.min(1, Math.max(0, (P - 150) / 40));
            break;
          case "medium":
            _ = 1 - Math.min(1, Math.max(0, (P - 200) / 50));
            break;
        }
      }
      o.style.opacity = _ < 0.05 ? "0" : String(_);
    }
  }
  /**
   * Get the label group to add to scene
   */
  getGroup() {
    return this.labelGroup;
  }
  /**
   * Set the label display style
   */
  setStyle(e) {
    this.currentStyle = e, this.labels.forEach((t) => {
      const i = t.country.code;
      let r = !1;
      switch (e) {
        case "none":
          r = !1;
          break;
        case "minimal":
          r = Os.has(i);
          break;
        case "major":
          r = Ds.has(i);
          break;
        case "all":
        case "capitals":
          r = !0;
          break;
        case "all-countries":
          r = !0;
          break;
        case "data":
          r = this.dataIds.has(i);
          break;
      }
      e === "all-countries" && t.element.classList.contains("custom-label") && (r = !1), t.element.classList.toggle("hidden", !r);
    }), this.labelRenderer.domElement.className = `label-style-${e}`;
  }
  /**
   * Update morph value to sync label positions with globe
   */
  setMorph(e) {
    this.currentMorph = e;
  }
  /**
   * Set globe reference to sync rotation
   */
  setGlobe(e) {
    this.globe = e;
  }
  /**
   * Set camera reference for backface culling
   */
  setCamera(e) {
    this.camera = e;
  }
  /**
   * Set which entity IDs have data (for "data" label mode)
   */
  setDataIds(e) {
    this.dataIds = new Set(e), this.currentStyle === "data" && this.setStyle("data");
  }
  /**
   * Update label positions (call every frame to sync with globe rotation)
   */
  update() {
    this.currentStyle !== "none" && this.labels.forEach((e) => {
      this.updateLabelPosition(e.object, e, this.currentMorph);
    });
  }
  // CSS2DRenderer still transforms and sorts transparent labels. For dense
  // layers, project the anchors first and only send legible names to the DOM.
  // Stable feature order prevents labels swapping places during a pan.
  declutter(e) {
    const { width: t, height: i } = this.labelRenderer.getSize(), r = this.currentStyle === "data" && this.dataIds.size === 1, n = [];
    for (const { object: o, element: s, country: l } of this.labels) {
      if (o.visible = !1, s.classList.contains("hidden")) continue;
      if (r) {
        o.visible = !0;
        continue;
      }
      if (s.style.opacity === "0") continue;
      const h = this.worldPos.copy(o.position).project(e);
      if (Math.abs(h.x) > 1 || Math.abs(h.y) > 1 || Math.abs(h.z) > 1) continue;
      const c = h.x * t * 0.5, d = h.y * i * 0.5, u = 5 + 4 * l.name.length;
      Math.abs(c) + u > t / 2 || Math.abs(d) + 10 > i / 2 || this.reserveToolbar && d < -i / 2 + 54 && c + u > t / 2 - 168 || n.some(
        (f) => Math.abs(f.y - d) < 21 && Math.abs(f.x - c) < f.halfWidth + u
      ) || (n.push({ x: c, y: d, halfWidth: u }), o.visible = !0);
    }
    for (const { object: o } of this.labels)
      o.visible && !o.parent && this.labelGroup.add(o), !o.visible && o.parent && this.labelGroup.remove(o);
  }
  render(e, t) {
    this.currentStyle !== "none" && (this.declutter(t), this.labelRenderer.render(e, t));
  }
  /**
   * Handle window resize
   */
  resize(e, t) {
    this.labelRenderer.setSize(e, t);
  }
  /**
   * Get current style
   */
  getStyle() {
    return this.currentStyle;
  }
  /**
   * Get visible labels with their screen positions for canvas rendering
   */
  getVisibleLabelsForCanvas(e, t, i) {
    if (this.currentStyle === "none") return [];
    const r = [], n = new T.Vector3();
    return this.labels.forEach((o) => {
      const s = o.element.style.opacity, l = s === "" ? 1 : parseFloat(s) || 0;
      if (!o.object.visible || l < 0.1 || o.element.classList.contains("hidden"))
        return;
      o.object.getWorldPosition(n), n.project(e);
      const h = (n.x * 0.5 + 0.5) * t, c = (-n.y * 0.5 + 0.5) * i;
      h >= 0 && h <= t && c >= 0 && c <= i && n.z < 1 && r.push({
        text: o.country.name,
        x: h,
        y: c,
        opacity: l
      });
    }), r;
  }
  /**
   * Dispose resources
   */
  dispose() {
    this.labels.forEach((e) => {
      this.labelGroup.remove(e.object), e.element.remove();
    }), this.labels = [], this.labelRenderer.domElement.remove();
  }
}
let $r = !1;
function Bs() {
  if ($r) return;
  $r = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-country-profile", "true"), a.textContent = `
    .gralobe-country-profile {
      position: absolute;
      top: 12px;
      left: 12px;
      width: 236px;
      max-height: calc(100% - 24px);
      display: flex;
      flex-direction: column;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 8px;
      font-family: ${Y};
      color: ${v.text};
      opacity: 0;
      transform: translateX(-10px);
      transition: opacity 0.25s ease, transform 0.25s ease;
      pointer-events: none;
      z-index: 20;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }

    .gralobe-country-profile.visible {
      opacity: 1;
      transform: translateX(0);
      pointer-events: auto;
    }

    .gralobe-cp-header {
      flex: 0 0 auto;
      padding: 9px 11px 7px;
      border-bottom: 1px solid ${v.line};
      display: flex;
      align-items: baseline;
      gap: 6px;
    }

    .gralobe-cp-name {
      font-size: 13px;
      font-weight: 600;
      color: ${v.accent};
      line-height: 1.2;
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .gralobe-cp-year {
      flex: 0 0 auto;
      font-size: 10px;
      font-variant-numeric: tabular-nums;
      color: ${v.muted};
    }

    .gralobe-cp-close {
      flex: 0 0 auto;
      width: 16px;
      height: 16px;
      border: none;
      background: transparent;
      color: ${v.muted};
      font-size: 14px;
      line-height: 1;
      cursor: pointer;
      padding: 0;
      border-radius: 3px;
      transition: color 0.15s ease, background 0.15s ease;
    }
    .gralobe-cp-close:hover {
      color: ${v.text};
      background: rgba(255, 255, 255, 0.1);
    }

    .gralobe-cp-body {
      flex: 1 1 auto;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 4px 0;
    }
    .gralobe-cp-body::-webkit-scrollbar { width: 6px; }
    .gralobe-cp-body::-webkit-scrollbar-track { background: transparent; }
    .gralobe-cp-body::-webkit-scrollbar-thumb {
      background: ${v.highlight};
      border-radius: 3px;
    }

    .gralobe-cp-row {
      padding: 5px 11px;
      border-left: 2px solid transparent;
      transition: background 0.15s ease;
    }

    .gralobe-cp-row.active {
      border-left-color: ${v.accent};
      background: ${v.highlight};
    }

    .gralobe-cp-metric {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: ${v.muted};
      margin-bottom: 2px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .gralobe-cp-row.active .gralobe-cp-metric { color: ${v.accent}; }

    .gralobe-cp-line {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .gralobe-cp-value {
      flex: 1 1 auto;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      color: ${v.text};
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .gralobe-cp-value.empty { color: ${v.muted}; font-style: italic; font-size: 11px; }

    .gralobe-cp-spark {
      flex: 0 0 auto;
      display: block;
    }

    .gralobe-cp-rank {
      flex: 0 0 auto;
      font-size: 9px;
      font-variant-numeric: tabular-nums;
      color: ${v.muted};
      white-space: nowrap;
    }
    .gralobe-cp-rank strong { color: ${v.text}; font-weight: 600; }

    .gralobe-cp-empty {
      padding: 14px 12px;
      font-size: 11px;
      color: ${v.muted};
      line-height: 1.5;
    }

    @media (max-width: 520px) {
      .gralobe-country-profile { width: 190px; top: 8px; left: 8px; }
      .gralobe-cp-name { font-size: 12px; }
    }
  `, document.head.appendChild(a);
}
function Lr(a) {
  return a.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Gs(a, e) {
  const r = a.filter((f) => f !== null && Number.isFinite(f));
  if (r.length === 0)
    return '<svg class="gralobe-cp-spark" width="46" height="14"></svg>';
  const n = Math.min(...r), s = Math.max(...r) - n, l = (f, m) => [
    a.length === 1 ? 46 / 2 : 1 + m / (a.length - 1) * 44,
    13 - (s === 0 ? 0.5 : (f - n) / s) * 12
  ], h = e === "up" ? "#7fe0a3" : e === "down" ? "#ff9a9a" : e === "flat" ? v.muted : v.line;
  let c = "", d = [];
  const u = () => {
    if (d.length === 1) {
      const [f, m] = d[0].split(",");
      c += `<circle cx="${f}" cy="${m}" r="1.2" fill="${h}" />`;
    } else d.length > 1 && (c += `<polyline points="${d.join(" ")}" fill="none" stroke="${h}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" />`);
    d = [];
  };
  return a.forEach((f, m) => {
    f === null || !Number.isFinite(f) ? u() : d.push(
      l(f, m).map((p) => p.toFixed(1)).join(",")
    );
  }), u(), '<svg class="gralobe-cp-spark" width="46" height="14" viewBox="0 0 46 14" aria-hidden="true">' + c + "</svg>";
}
class Vs {
  element;
  nameEl;
  yearEl;
  bodyEl;
  visible = !1;
  constructor(e, t = {}) {
    Bs(), getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-country-profile", this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.element.setAttribute("data-testid", "country-profile"), this.element.innerHTML = `
      <div class="gralobe-cp-header">
        <div class="gralobe-cp-name" data-testid="cp-name"></div>
        <div class="gralobe-cp-year" data-testid="cp-year"></div>
        <button class="gralobe-cp-close" type="button" aria-label="Close country profile">×</button>
      </div>
      <div class="gralobe-cp-body" data-testid="cp-body"></div>
    `, e.appendChild(this.element), this.nameEl = this.element.querySelector(".gralobe-cp-name"), this.yearEl = this.element.querySelector(".gralobe-cp-year"), this.bodyEl = this.element.querySelector(".gralobe-cp-body"), this.element.querySelector(".gralobe-cp-close").addEventListener("click", () => {
      this.hide(), t.onClose?.();
    }), this.element.addEventListener("wheel", (r) => r.stopPropagation()), this.element.addEventListener("dblclick", (r) => r.stopPropagation());
  }
  show(e, t, i) {
    this.nameEl.textContent = e, this.nameEl.title = e, this.yearEl.textContent = t, i.length === 0 ? this.bodyEl.innerHTML = '<div class="gralobe-cp-empty">No metric data loaded for this view.</div>' : this.bodyEl.innerHTML = i.map((r) => {
      const n = r.formatted === null ? '<div class="gralobe-cp-value empty">no data</div>' : `<div class="gralobe-cp-value">${Lr(r.formatted)}</div>`, o = r.rank !== null ? `<div class="gralobe-cp-rank">#<strong>${r.rank}</strong>/${r.total}</div>` : '<div class="gralobe-cp-rank">—</div>';
      return `<div class="gralobe-cp-row${r.isActive ? " active" : ""}"><div class="gralobe-cp-metric">${Lr(r.name)}</div><div class="gralobe-cp-line">${n}${Gs(r.series, r.trend)}${o}</div></div>`;
    }).join(""), this.element.classList.add("visible"), this.element.inert = !1, this.element.setAttribute("aria-hidden", "false"), this.visible = !0;
  }
  hide() {
    this.element.classList.remove("visible"), this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.visible = !1;
  }
  isVisible() {
    return this.visible;
  }
  getElement() {
    return this.element;
  }
  dispose() {
    this.element.remove();
  }
}
const yt = 1200, vt = 630;
function Ht(a, e, t, i, r, n = 28) {
  let o = i;
  for (a.font = `${r} ${o}px ${Y}`; a.measureText(e).width > t && o > n; )
    o -= 2, a.font = `${r} ${o}px ${Y}`;
  return o;
}
function Hs(a, e, t, i, r, n) {
  a.beginPath(), a.moveTo(e + n, t), a.arcTo(e + i, t, e + i, t + r, n), a.arcTo(e + i, t + r, e, t + r, n), a.arcTo(e, t + r, e, t, n), a.arcTo(e, t, e + i, t, n), a.closePath();
}
function js(a, e, t, i) {
  a.save(), a.translate(e, t), a.rotate(-32 * Math.PI / 180), a.translate(-e, -t), a.strokeStyle = v.accent, a.globalAlpha = 0.54, a.lineWidth = 2, a.beginPath(), a.arc(e, t, i, 0, Math.PI * 2), a.stroke(), a.clip(), [0.5, 0.82].forEach((r) => {
    const n = i * 0.12, o = i * Math.sqrt(1 - r * r);
    a.beginPath(), a.ellipse(e, t - i * r, o, n, 0, 0, Math.PI * 2), a.stroke(), a.beginPath(), a.ellipse(e, t + i * r, o, n, 0, 0, Math.PI * 2), a.stroke();
  }), a.beginPath(), a.ellipse(e, t, i, i * 0.16, 0, 0, Math.PI * 2), a.stroke(), [0.35, 0.7].forEach((r) => {
    a.beginPath(), a.ellipse(e, t, i * r, i, 0, 0, Math.PI * 2), a.stroke();
  }), a.restore();
}
function Ys(a) {
  const e = document.createElement("canvas");
  e.width = yt, e.height = vt;
  const t = e.getContext("2d");
  if (!t) return e;
  const [i, r, n] = a.colorScale, o = yt - 260, s = vt / 2, l = t.createRadialGradient(o, s, 0, o, s, 460);
  l.addColorStop(0, v.land), l.addColorStop(1, v.sky), t.fillStyle = l, t.fillRect(0, 0, yt, vt), js(t, o, s, 200);
  const h = t.createLinearGradient(0, 0, yt, 0);
  h.addColorStop(0, i), h.addColorStop(0.5, r), h.addColorStop(1, n), t.fillStyle = h, t.fillRect(0, vt - 6, yt, 6), t.textBaseline = "top", t.fillStyle = v.accent, t.font = `700 32px ${Y}`, t.fillText("gralobe", 64, 54);
  const c = Ht(t, a.countryName, 620, 64, 700, 32);
  t.fillStyle = v.text, t.font = `700 ${c}px ${Y}`, t.fillText(a.countryName, 64, 190, 620), t.fillStyle = v.muted;
  const d = a.statLabel.toUpperCase(), u = Ht(t, d, 620, 20, 600, 16);
  t.font = `600 ${u}px ${Y}`, t.fillText(d, 64, 280, 620);
  const f = Ht(t, a.formattedValue, 620, 96, 800, 44);
  if (t.fillStyle = v.accent, t.font = `800 ${f}px ${Y}`, t.fillText(a.formattedValue, 64, 310, 620), a.trend) {
    const { direction: m, label: p } = a.trend, g = m === "up" ? "#8fe0a8" : m === "down" ? "#f6a3a3" : "#dcdcdc", y = m === "up" ? "rgba(46,125,70,0.4)" : m === "down" ? "rgba(168,31,29,0.4)" : "rgba(150,150,150,0.35)", x = `${m === "up" ? "▲" : m === "down" ? "▼" : "●"} ${p}`, w = Ht(t, x, 584, 24, 600, 16);
    t.font = `600 ${w}px ${Y}`;
    const _ = Math.min(584, t.measureText(x).width), P = 450, E = 18;
    Hs(t, 64, P, _ + E * 2, 48, 24), t.fillStyle = y, t.fill(), t.fillStyle = g, t.textBaseline = "middle", t.fillText(x, 64 + E, P + 24, 584), t.textBaseline = "top";
  }
  return t.fillStyle = v.muted, t.font = `500 15px ${Y}`, t.fillText("Made with Gralobe — npmjs.com/package/gralobe", 64, vt - 46), e;
}
function qs(a, e) {
  a.toBlob((t) => {
    if (!t) return;
    const i = URL.createObjectURL(t), r = document.createElement("a");
    r.href = i, r.download = e, document.body.appendChild(r);
    try {
      r.click();
    } finally {
      r.remove(), setTimeout(() => URL.revokeObjectURL(i), 1e3);
    }
  }, "image/png");
}
let Ir = !1;
function Ws() {
  if (Ir) return;
  Ir = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-trend", "true"), a.textContent = `
    .gralobe-trend {
      position: absolute;
      top: 60px;
      left: 50%;
      transform: translate(-50%, -12px);
      max-width: min(340px, calc(100% - 24px));
      width: 100%;
      box-sizing: border-box;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 8px;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      color: ${v.text};
      overflow-wrap: anywhere;
      font-family: ${Y};
      z-index: 58;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      padding: 12px 14px;
    }

    .gralobe-trend.visible {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
      pointer-events: auto;
    }

    .gralobe-trend-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .gralobe-trend-title {
      font-size: 13px;
      font-weight: 600;
      color: ${v.text};
      overflow-wrap: anywhere;
    }

    .gralobe-trend-close {
      background: none;
      border: none;
      color: ${v.muted};
      font-size: 16px;
      line-height: 1;
      cursor: pointer;
      padding: 0 0 0 12px;
    }

    .gralobe-trend-close:hover {
      color: ${v.text};
    }

    .gralobe-trend-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .gralobe-trend-share {
      background: none;
      border: none;
      color: ${v.muted};
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
    }

    .gralobe-trend-share:hover {
      color: ${v.accent};
    }

    .gralobe-trend-share svg {
      width: 15px;
      height: 15px;
    }

    .gralobe-trend-pin {
      background: none;
      border: none;
      color: ${v.muted};
      cursor: pointer;
      padding: 0;
      margin-left: 6px;
      display: flex;
      align-items: center;
    }

    .gralobe-trend-pin:hover {
      color: ${v.accent};
    }

    .gralobe-trend-pin.pinned {
      color: #f5b942;
    }

    .gralobe-trend-pin svg {
      width: 15px;
      height: 15px;
    }

    .gralobe-trend-stat {
      font-size: 11px;
      color: ${v.muted};
      margin-bottom: 8px;
    }

    .gralobe-trend-value {
      font-size: 20px;
      font-weight: 700;
      color: ${v.text};
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .gralobe-trend-badge {
      display: inline-flex;
      max-width: 100%;
      box-sizing: border-box;
      align-items: center;
      gap: 4px;
      margin-top: 6px;
      padding: 3px 8px;
      border-radius: 10px;
      font-size: 11.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .gralobe-trend-badge.up {
      background: rgba(46, 125, 70, 0.25);
      color: #6fcf8e;
    }

    .gralobe-trend-badge.down {
      background: rgba(168, 31, 29, 0.25);
      color: #f28b8b;
    }

    .gralobe-trend-badge.flat {
      background: rgba(150, 150, 150, 0.2);
      color: ${v.text};
    }

    .gralobe-trend-nodata {
      margin-top: 6px;
      font-size: 11px;
      color: ${v.muted};
      font-style: italic;
    }
  `, document.head.appendChild(a);
}
const Xs = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>', Zs = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 10a7 7 0 0 1 14 0c0 4-3 5-3 8H8c0-3-3-4-3-8z"></path></svg>';
class Ks {
  element;
  latestCard = null;
  currentFeatureId = null;
  onPin;
  constructor(e, t) {
    Ws(), this.onPin = t, getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-trend", this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.element.setAttribute("role", "region"), this.element.setAttribute("aria-label", "Country statistic"), this.element.innerHTML = `
      <div class="gralobe-trend-header">
        <span class="gralobe-trend-title"></span>
        <div class="gralobe-trend-actions">
          <button type="button" class="gralobe-trend-pin" aria-label="Pin to watchlist" title="Pin to watchlist" aria-pressed="false">${Zs}</button>
          <button type="button" class="gralobe-trend-share" aria-label="Download shareable card" title="Download shareable card">${Xs}</button>
          <button type="button" class="gralobe-trend-close" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="gralobe-trend-stat"></div>
      <div class="gralobe-trend-value"></div>
      <div class="gralobe-trend-badge-slot"></div>
    `, this.element.querySelector(".gralobe-trend-close")?.addEventListener("click", () => this.hide()), this.element.querySelector(".gralobe-trend-share")?.addEventListener("click", () => {
      if (!this.latestCard) return;
      const r = Ys(this.latestCard), n = `gralobe-${this.latestCard.countryName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      qs(r, n);
    }), this.element.querySelector(".gralobe-trend-pin")?.addEventListener("click", () => {
      this.currentFeatureId && this.onPin?.(this.currentFeatureId);
    }), e.appendChild(this.element);
  }
  /**
   * @param featureId Feature id, used for pinning to the watchlist
   * @param featureName Display name for the header
   * @param statLabel Name of the active statistic
   * @param currentValue Current value, formatted for display
   * @param previousValue Prior-period value, if any real data was supplied
   * @param format Formatter used to render both values consistently
   * @param colorScale The active statistic's color scale, used for the shareable card background
   * @param isPinned Whether this country is already on the watchlist
   */
  show(e, t, i, r, n, o, s, l = !1, h = "") {
    const c = this.element.querySelector(".gralobe-trend-title"), d = this.element.querySelector(".gralobe-trend-stat"), u = this.element.querySelector(".gralobe-trend-value"), f = this.element.querySelector(".gralobe-trend-badge-slot"), m = this.element.querySelector(".gralobe-trend-share"), p = this.element.querySelector(".gralobe-trend-pin");
    this.currentFeatureId = e, this.setPinned(e, l);
    const g = r !== void 0 && Number.isFinite(r), y = n !== void 0 && Number.isFinite(n);
    p.style.display = g ? "flex" : "none", c.textContent = t, d.textContent = i;
    const b = g ? o(r) : "No data";
    u.textContent = b;
    let x = null;
    if (!g)
      f.replaceChildren();
    else if (!y)
      f.innerHTML = '<div class="gralobe-trend-nodata">No prior-period data available to compare.</div>';
    else {
      const w = r - n, _ = w > 0 ? "+" : "", P = w > 0 ? "up" : w < 0 ? "down" : "flat", E = P === "up" ? "▲" : P === "down" ? "▼" : "●", C = w / Math.abs(n) * 100;
      let S = "No change vs last period";
      P !== "flat" && (h.trim().startsWith("%") && Number.isFinite(w) ? S = `${Math.abs(w) < 0.1 ? `${w > 0 ? "+" : "−"}<0.1` : `${_}${w.toFixed(1)}`} percentage points vs last period` : n === 0 || !Number.isFinite(C) ? S = `${P === "up" ? "Increased" : "Decreased"} from ${o(n)} vs last period` : S = `${Math.abs(C) < 0.1 ? `${w > 0 ? "+" : "−"}<0.1` : `${_}${C.toFixed(1)}`}% vs last period`);
      const M = document.createElement("span");
      M.className = `gralobe-trend-badge ${P}`, M.textContent = `${E} ${S}`, f.replaceChildren(M), x = { direction: P, label: S === "No change vs last period" ? "No change" : S };
    }
    m.style.display = g ? "flex" : "none", this.latestCard = g ? {
      countryName: t,
      statLabel: i,
      formattedValue: b,
      trend: x,
      colorScale: s
    } : null, this.element.classList.add("visible"), this.element.inert = !1, this.element.setAttribute("aria-hidden", "false");
  }
  hide() {
    this.element.classList.remove("visible"), this.element.inert = !0, this.element.setAttribute("aria-hidden", "true");
  }
  isVisible() {
    return this.element.classList.contains("visible");
  }
  getFeatureId() {
    return this.currentFeatureId;
  }
  /** Update the pin icon's state without re-showing the whole panel (e.g. unpinned via the watchlist strip). */
  setPinned(e, t) {
    if (this.currentFeatureId !== e) return;
    const i = this.element.querySelector(".gralobe-trend-pin");
    i.classList.toggle("pinned", t), i.title = t ? "Unpin from watchlist" : "Pin to watchlist", i.setAttribute("aria-label", i.title), i.setAttribute("aria-pressed", String(t));
  }
  dispose() {
    this.element.remove();
  }
}
let Fr = !1;
function Qs() {
  if (Fr) return;
  Fr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-datagrid", "true"), a.textContent = `
    .gralobe-datagrid-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(16, 14, 12, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 80;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .gralobe-datagrid-overlay.visible {
      opacity: 1;
      pointer-events: auto;
    }

    .gralobe-datagrid-modal {
      width: 90%;
      height: 80%;
      max-width: 600px;
      background: ${v.surface};
      border: 1px solid ${v.line};
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
      transform: scale(0.95) translateY(10px);
      transition: transform 0.3s ease;
    }

    .gralobe-datagrid-overlay.visible .gralobe-datagrid-modal {
      transform: scale(1) translateY(0);
    }

    .gralobe-datagrid-header {
      padding: 16px 20px;
      border-bottom: 1px solid ${v.line};
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .gralobe-datagrid-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: ${v.accent};
      font-family: inherit;
    }

    .gralobe-datagrid-close {
      background: none;
      border: none;
      color: ${v.muted};
      font-size: 24px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
      transition: color 0.2s ease;
    }

    .gralobe-datagrid-close:hover {
      color: ${v.text};
    }

    .gralobe-datagrid-body {
      flex: 1;
      overflow-y: auto;
      padding: 0;
    }

    .gralobe-datagrid-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      color: ${v.text};
      font-family: inherit;
    }

    .gralobe-datagrid-table th {
      position: sticky;
      top: 0;
      background: ${v.land};
      text-align: left;
      padding: 12px 20px;
      font-weight: 600;
      color: ${v.muted};
      border-bottom: 1px solid ${v.line};
      z-index: 1;
    }

    .gralobe-datagrid-table td {
      padding: 10px 20px;
      border-bottom: 1px solid ${v.line};
    }

    .gralobe-datagrid-table tr:hover {
      background: ${v.highlight};
    }

    .gralobe-datagrid-val {
      text-align: right;
      font-family: monospace;
      color: ${v.text};
    }

    .gralobe-datagrid-name {
      font-weight: 500;
    }
  `, document.head.appendChild(a);
}
class Js {
  element;
  parentContainer;
  visible = !1;
  constructor(e) {
    Qs(), this.parentContainer = e, this.element = document.createElement("div"), this.element.className = "gralobe-datagrid-overlay", this.element.innerHTML = `
      <div class="gralobe-datagrid-modal">
        <div class="gralobe-datagrid-header">
          <h3 class="gralobe-datagrid-title">Data Explorer</h3>
          <button class="gralobe-datagrid-close">&times;</button>
        </div>
        <div class="gralobe-datagrid-body">
          <table class="gralobe-datagrid-table">
            <thead>
              <tr>
                <th>Location</th>
                <th style="text-align: right">Value</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    `, this.element.querySelector(".gralobe-datagrid-close")?.addEventListener("click", () => this.hide()), this.element.addEventListener("click", (i) => {
      i.target === this.element && this.hide();
    }), e.appendChild(this.element);
  }
  show(e, t) {
    const i = this.element.querySelector(".gralobe-datagrid-title");
    i && (i.textContent = `Data: ${e}`);
    const r = this.element.querySelector("tbody");
    if (r) {
      const n = Object.entries(t).sort((o, s) => s[1] - o[1]);
      r.innerHTML = n.map(
        ([o, s]) => `
          <tr>
            <td class="gralobe-datagrid-name">${o}</td>
            <td class="gralobe-datagrid-val">${s.toLocaleString()}</td>
          </tr>
        `
      ).join("");
    }
    this.element.classList.add("visible"), this.visible = !0;
  }
  hide() {
    this.element.classList.remove("visible"), this.visible = !1;
  }
  dispose() {
    this.element.remove();
  }
}
var ea = { trailer: 59 };
function Gn(a = 256) {
  let e = 0, t = new Uint8Array(a);
  return { get buffer() {
    return t.buffer;
  }, reset() {
    e = 0;
  }, bytesView() {
    return t.subarray(0, e);
  }, bytes() {
    return t.slice(0, e);
  }, writeByte(r) {
    i(e + 1), t[e] = r, e++;
  }, writeBytes(r, n = 0, o = r.length) {
    i(e + o);
    for (let s = 0; s < o; s++) t[e++] = r[s + n];
  }, writeBytesView(r, n = 0, o = r.byteLength) {
    i(e + o), t.set(r.subarray(n, n + o), e), e += o;
  } };
  function i(r) {
    var n = t.length;
    if (n >= r) return;
    var o = 1024 * 1024;
    r = Math.max(r, n * (n < o ? 2 : 1.125) >>> 0), n != 0 && (r = Math.max(r, 256));
    let s = t;
    t = new Uint8Array(r), e > 0 && t.set(s.subarray(0, e), 0);
  }
}
var yi = 12, Dr = 5003, ta = [0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535];
function ia(a, e, t, i, r = Gn(512), n = new Uint8Array(256), o = new Int32Array(Dr), s = new Int32Array(Dr)) {
  let l = o.length, h = Math.max(2, i);
  n.fill(0), s.fill(0), o.fill(-1);
  let c = 0, d = 0, u = h + 1, f = u, m = !1, p = f, g = (1 << p) - 1, y = 1 << u - 1, b = y + 1, x = y + 2, w = 0, _ = t[0], P = 0;
  for (let S = l; S < 65536; S *= 2) ++P;
  P = 8 - P, r.writeByte(h), C(y);
  let E = t.length;
  for (let S = 1; S < E; S++)
    e: {
      let M = t[S], $ = (M << yi) + _, k = M << P ^ _;
      if (o[k] === $) {
        _ = s[k];
        break e;
      }
      let O = k === 0 ? 1 : l - k;
      for (; o[k] >= 0; ) if (k -= O, k < 0 && (k += l), o[k] === $) {
        _ = s[k];
        break e;
      }
      C(_), _ = M, x < 1 << yi ? (s[k] = x++, o[k] = $) : (o.fill(-1), x = y + 2, m = !0, C(y));
    }
  return C(_), C(b), r.writeByte(0), r.bytesView();
  function C(S) {
    for (c &= ta[d], d > 0 ? c |= S << d : c = S, d += p; d >= 8; ) n[w++] = c & 255, w >= 254 && (r.writeByte(w), r.writeBytesView(n, 0, w), w = 0), c >>= 8, d -= 8;
    if ((x > g || m) && (m ? (p = f, g = (1 << p) - 1, m = !1) : (++p, g = p === yi ? 1 << p : (1 << p) - 1)), S == b) {
      for (; d > 0; ) n[w++] = c & 255, w >= 254 && (r.writeByte(w), r.writeBytesView(n, 0, w), w = 0), c >>= 8, d -= 8;
      w > 0 && (r.writeByte(w), r.writeBytesView(n, 0, w), w = 0);
    }
  }
}
var ra = ia;
function Vn(a, e, t) {
  return a << 8 & 63488 | e << 2 & 992 | t >> 3;
}
function Hn(a, e, t, i) {
  return a >> 4 | e & 240 | (t & 240) << 4 | (i & 240) << 8;
}
function jn(a, e, t) {
  return a >> 4 << 8 | e & 240 | t >> 4;
}
function jt(a, e, t) {
  return a < e ? e : a > t ? t : a;
}
function Zt(a) {
  return a * a;
}
function Or(a, e, t) {
  var i = 0, r = 1e100;
  let n = a[e], o = n.cnt;
  n.ac;
  let s = n.rc, l = n.gc, h = n.bc;
  for (var c = n.fw; c != 0; c = a[c].fw) {
    let u = a[c], f = u.cnt, m = o * f / (o + f);
    if (!(m >= r)) {
      var d = 0;
      d += m * Zt(u.rc - s), !(d >= r) && (d += m * Zt(u.gc - l), !(d >= r) && (d += m * Zt(u.bc - h), !(d >= r) && (r = d, i = c)));
    }
  }
  n.err = r, n.nn = i;
}
function vi() {
  return { ac: 0, rc: 0, gc: 0, bc: 0, cnt: 0, nn: 0, fw: 0, bk: 0, tm: 0, mtm: 0, err: 0 };
}
function na(a, e) {
  let t = e === "rgb444" ? 4096 : 65536, i = new Array(t), r = a.length;
  if (e === "rgba4444") for (let n = 0; n < r; ++n) {
    let o = a[n], s = o >> 24 & 255, l = o >> 16 & 255, h = o >> 8 & 255, c = o & 255, d = Hn(c, h, l, s), u = d in i ? i[d] : i[d] = vi();
    u.rc += c, u.gc += h, u.bc += l, u.ac += s, u.cnt++;
  }
  else if (e === "rgb444") for (let n = 0; n < r; ++n) {
    let o = a[n], s = o >> 16 & 255, l = o >> 8 & 255, h = o & 255, c = jn(h, l, s), d = c in i ? i[c] : i[c] = vi();
    d.rc += h, d.gc += l, d.bc += s, d.cnt++;
  }
  else for (let n = 0; n < r; ++n) {
    let o = a[n], s = o >> 16 & 255, l = o >> 8 & 255, h = o & 255, c = Vn(h, l, s), d = c in i ? i[c] : i[c] = vi();
    d.rc += h, d.gc += l, d.bc += s, d.cnt++;
  }
  return i;
}
function oa(a, e, t = {}) {
  let { format: i = "rgb565", clearAlpha: r = !0, clearAlphaColor: n = 0, clearAlphaThreshold: o = 0, oneBitAlpha: s = !1 } = t;
  if (!a || !a.buffer) throw new Error("quantize() expected RGBA Uint8Array data");
  if (!(a instanceof Uint8Array) && !(a instanceof Uint8ClampedArray)) throw new Error("quantize() expected RGBA Uint8Array data");
  let l = new Uint32Array(a.buffer), h = t.useSqrt !== !1, c = i === "rgba4444", d = na(l, i), u = d.length, f = u - 1, m = new Uint32Array(u + 1);
  for (var p = 0, g = 0; g < u; ++g) {
    let I = d[g];
    if (I != null) {
      var y = 1 / I.cnt;
      c && (I.ac *= y), I.rc *= y, I.gc *= y, I.bc *= y, d[p++] = I;
    }
  }
  Zt(e) / p < 0.022 && (h = !1);
  for (var g = 0; g < p - 1; ++g) d[g].fw = g + 1, d[g + 1].bk = g, h && (d[g].cnt = Math.sqrt(d[g].cnt));
  h && (d[g].cnt = Math.sqrt(d[g].cnt));
  var b, x, w;
  for (g = 0; g < p; ++g) {
    Or(d, g);
    var _ = d[g].err;
    for (x = ++m[0]; x > 1 && (w = x >> 1, !(d[b = m[w]].err <= _)); x = w) m[x] = b;
    m[x] = g;
  }
  var P = p - e;
  for (g = 0; g < P; ) {
    for (var E; ; ) {
      var C = m[1];
      if (E = d[C], E.tm >= E.mtm && d[E.nn].mtm <= E.tm) break;
      E.mtm == f ? C = m[1] = m[m[0]--] : (Or(d, C), E.tm = g);
      var _ = d[C].err;
      for (x = 1; (w = x + x) <= m[0] && (w < m[0] && d[m[w]].err > d[m[w + 1]].err && w++, !(_ <= d[b = m[w]].err)); x = w) m[x] = b;
      m[x] = C;
    }
    var S = d[E.nn], M = E.cnt, $ = S.cnt, y = 1 / (M + $);
    c && (E.ac = y * (M * E.ac + $ * S.ac)), E.rc = y * (M * E.rc + $ * S.rc), E.gc = y * (M * E.gc + $ * S.gc), E.bc = y * (M * E.bc + $ * S.bc), E.cnt += S.cnt, E.mtm = ++g, d[S.bk].fw = S.fw, d[S.fw].bk = S.bk, S.mtm = f;
  }
  let k = [];
  var O = 0;
  for (g = 0; ; ++O) {
    let I = jt(Math.round(d[g].rc), 0, 255), R = jt(Math.round(d[g].gc), 0, 255), z = jt(Math.round(d[g].bc), 0, 255), N = 255;
    c && (N = jt(Math.round(d[g].ac), 0, 255), s && (N = N <= (typeof s == "number" ? s : 127) ? 0 : 255), r && N <= o && (I = R = z = n, N = 0));
    let Q = c ? [I, R, z, N] : [I, R, z];
    if (sa(k, Q) || k.push(Q), (g = d[g].fw) == 0) break;
  }
  return k;
}
function sa(a, e) {
  for (let t = 0; t < a.length; t++) {
    let i = a[t], r = i[0] === e[0] && i[1] === e[1] && i[2] === e[2], n = i.length >= 4 && e.length >= 4 ? i[3] === e[3] : !0;
    if (r && n) return !0;
  }
  return !1;
}
function aa(a, e, t = "rgb565") {
  if (!a || !a.buffer) throw new Error("quantize() expected RGBA Uint8Array data");
  if (!(a instanceof Uint8Array) && !(a instanceof Uint8ClampedArray)) throw new Error("quantize() expected RGBA Uint8Array data");
  if (e.length > 256) throw new Error("applyPalette() only works with 256 colors or less");
  let i = new Uint32Array(a.buffer), r = i.length, n = t === "rgb444" ? 4096 : 65536, o = new Uint8Array(r), s = new Array(n);
  if (t === "rgba4444") for (let l = 0; l < r; l++) {
    let h = i[l], c = h >> 24 & 255, d = h >> 16 & 255, u = h >> 8 & 255, f = h & 255, m = Hn(f, u, d, c), p = m in s ? s[m] : s[m] = la(f, u, d, c, e);
    o[l] = p;
  }
  else {
    let l = t === "rgb444" ? jn : Vn;
    for (let h = 0; h < r; h++) {
      let c = i[h], d = c >> 16 & 255, u = c >> 8 & 255, f = c & 255, m = l(f, u, d), p = m in s ? s[m] : s[m] = ca(f, u, d, e);
      o[h] = p;
    }
  }
  return o;
}
function la(a, e, t, i, r) {
  let n = 0, o = 1e100;
  for (let s = 0; s < r.length; s++) {
    let l = r[s], h = l[3], c = Ke(h - i);
    if (c > o) continue;
    let d = l[0];
    if (c += Ke(d - a), c > o) continue;
    let u = l[1];
    if (c += Ke(u - e), c > o) continue;
    let f = l[2];
    c += Ke(f - t), !(c > o) && (o = c, n = s);
  }
  return n;
}
function ca(a, e, t, i) {
  let r = 0, n = 1e100;
  for (let o = 0; o < i.length; o++) {
    let s = i[o], l = s[0], h = Ke(l - a);
    if (h > n) continue;
    let c = s[1];
    if (h += Ke(c - e), h > n) continue;
    let d = s[2];
    h += Ke(d - t), !(h > n) && (n = h, r = o);
  }
  return r;
}
function Ke(a) {
  return a * a;
}
function ha(a = {}) {
  let { initialCapacity: e = 4096, auto: t = !0 } = a, i = Gn(e), r = 5003, n = new Uint8Array(256), o = new Int32Array(r), s = new Int32Array(r), l = !1;
  return { reset() {
    i.reset(), l = !1;
  }, finish() {
    i.writeByte(ea.trailer);
  }, bytes() {
    return i.bytes();
  }, bytesView() {
    return i.bytesView();
  }, get buffer() {
    return i.buffer;
  }, get stream() {
    return i;
  }, writeHeader: h, writeFrame(c, d, u, f = {}) {
    let { transparent: m = !1, transparentIndex: p = 0, delay: g = 0, palette: y = null, repeat: b = 0, colorDepth: x = 8, dispose: w = -1 } = f, _ = !1;
    if (t ? l || (_ = !0, h(), l = !0) : _ = !!f.first, d = Math.max(0, Math.floor(d)), u = Math.max(0, Math.floor(u)), _) {
      if (!y) throw new Error("First frame must include a { palette } option");
      ua(i, d, u, y, x), Rr(i, y), b >= 0 && pa(i, b);
    }
    let P = Math.round(g / 10);
    da(i, w, P, m, p);
    let E = !!y && !_;
    fa(i, d, u, E ? y : null), E && Rr(i, y), ma(i, c, d, u, x, n, o, s);
  } };
  function h() {
    Yn(i, "GIF89a");
  }
}
function da(a, e, t, i, r) {
  a.writeByte(33), a.writeByte(249), a.writeByte(4), r < 0 && (r = 0, i = !1);
  var n, o;
  i ? (n = 1, o = 2) : (n = 0, o = 0), e >= 0 && (o = e & 7), o <<= 2, a.writeByte(0 | o | 0 | n), ze(a, t), a.writeByte(r || 0), a.writeByte(0);
}
function ua(a, e, t, i, r = 8) {
  let n = 1, o = 0, s = tr(i.length) - 1, l = n << 7 | r - 1 << 4 | o << 3 | s;
  ze(a, e), ze(a, t), a.writeBytes([l, 0, 0]);
}
function pa(a, e) {
  a.writeByte(33), a.writeByte(255), a.writeByte(11), Yn(a, "NETSCAPE2.0"), a.writeByte(3), a.writeByte(1), ze(a, e), a.writeByte(0);
}
function Rr(a, e) {
  let t = 1 << tr(e.length);
  for (let i = 0; i < t; i++) {
    let r = [0, 0, 0];
    i < e.length && (r = e[i]), a.writeByte(r[0]), a.writeByte(r[1]), a.writeByte(r[2]);
  }
}
function fa(a, e, t, i) {
  if (a.writeByte(44), ze(a, 0), ze(a, 0), ze(a, e), ze(a, t), i) {
    let r = 0, n = 0, o = tr(i.length) - 1;
    a.writeByte(128 | r | n | 0 | o);
  } else a.writeByte(0);
}
function ma(a, e, t, i, r = 8, n, o, s) {
  ra(t, i, e, r, a, n, o, s);
}
function ze(a, e) {
  a.writeByte(e & 255), a.writeByte(e >> 8 & 255);
}
function Yn(a, e) {
  for (var t = 0; t < e.length; t++) a.writeByte(e.charCodeAt(t));
}
function tr(a) {
  return Math.max(Math.ceil(Math.log2(a)), 1);
}
class ga {
  renderer;
  scene;
  camera;
  isRecording = !1;
  frames = [];
  mediaRecorder = null;
  recordedChunks = [];
  captureCanvas;
  captureCtx;
  compositeCanvas;
  compositeCtx;
  gifWidth = 480;
  gifHeight = 270;
  legendElement = null;
  countryLabels = null;
  constructor(e, t, i) {
    this.renderer = e, this.scene = t, this.camera = i, this.captureCanvas = document.createElement("canvas"), this.captureCtx = this.captureCanvas.getContext("2d", { willReadFrequently: !0 }), this.compositeCanvas = document.createElement("canvas"), this.compositeCtx = this.compositeCanvas.getContext("2d");
  }
  /**
   * Set the legend element to include in exports
   */
  setLegendElement(e) {
    this.legendElement = e;
  }
  /**
   * Set the country labels component to include in exports
   */
  setCountryLabels(e) {
    this.countryLabels = e;
  }
  /**
   * Draw country labels onto canvas
   * @param camera - Optional camera to use for projection (defaults to main camera)
   */
  drawCountryLabelsOnCanvas(e, t, i, r) {
    if (this.countryLabels)
      try {
        this.countryLabels.getVisibleLabelsForCanvas(
          r || this.camera,
          t,
          i
        ).forEach((o) => {
          e.save(), e.globalAlpha = o.opacity, e.font = `bold 12px ${Y}`, e.textAlign = "center", e.textBaseline = "middle", e.strokeStyle = "rgba(0, 0, 0, 0.8)", e.lineWidth = 3, e.strokeText(o.text, o.x, o.y), e.fillStyle = v.text, e.fillText(o.text, o.x, o.y), e.restore();
        });
      } catch (n) {
        console.warn("Failed to draw country labels:", n);
      }
  }
  /**
   * Draw all overlays (legend + country labels) onto canvas
   * @param camera - Optional camera to use for label projection (defaults to main camera)
   */
  drawOverlaysOnCanvas(e, t, i, r) {
    this.drawCountryLabelsOnCanvas(e, t, i, r), this.drawLegendOnCanvas(e, t, i);
  }
  /**
   * Draw legend onto canvas at specified position
   */
  drawLegendOnCanvas(e, t, i) {
    try {
      if (!this.legendElement || !this.legendElement.classList.contains("visible")) return;
      const r = this.legendElement, n = r.querySelector(".gralobe-legend-title") || r.querySelector(".legend-title"), o = r.querySelector(".gralobe-legend-gradient") || r.querySelector(".legend-gradient"), s = r.querySelector(".gralobe-legend-min") || r.querySelector(".legend-min"), l = r.querySelector(".gralobe-legend-max") || r.querySelector(".legend-max"), h = r.querySelector(".gralobe-legend-description") || r.querySelector(".legend-description");
      if (!n || !o) return;
      const c = 280, d = 100, u = 20, f = t - c - u, m = i - d - u, p = 12;
      e.fillStyle = v.panel, e.strokeStyle = v.line, e.lineWidth = 2, e.beginPath(), e.roundRect ? e.roundRect(f, m, c, d, p) : e.rect(f, m, c, d), e.fill(), e.stroke(), e.fillStyle = v.accent, e.font = `bold 18px ${Y}`, e.fillText(n.textContent || "", f + 16, m + 28, c - 32);
      const g = f + 16, y = m + 40, b = c - 32, x = 20, w = o.style.background || "";
      let _ = [];
      const P = w.match(/rgba?\([^)]+\)/g);
      if (P && P.length >= 2)
        _ = P;
      else {
        const E = w.match(/#[0-9a-fA-F]{3,8}/g);
        E && E.length >= 2 && (_ = E);
      }
      if (_.length >= 2) {
        const E = e.createLinearGradient(g, 0, g + b, 0);
        E.addColorStop(0, _[0]), _.length >= 3 ? (E.addColorStop(0.5, _[1]), E.addColorStop(1, _[2])) : E.addColorStop(1, _[1]), e.fillStyle = E, e.beginPath(), e.roundRect ? e.roundRect(g, y, b, x, 4) : e.rect(g, y, b, x), e.fill();
      } else {
        const E = e.createLinearGradient(g, 0, g + b, 0);
        E.addColorStop(0, "#cc6600"), E.addColorStop(0.5, "#ffaa44"), E.addColorStop(1, "#ffeecc"), e.fillStyle = E, e.beginPath(), e.roundRect ? e.roundRect(g, y, b, x, 4) : e.rect(g, y, b, x), e.fill(), console.log("Legend gradient style:", w);
      }
      if (e.fillStyle = v.text, e.font = `14px ${Y}`, s && e.fillText(s.textContent || "", g, m + 78), l) {
        const E = l.textContent || "", C = e.measureText(E).width;
        e.fillText(E, g + b - C, m + 78);
      }
      h && h.textContent && (e.fillStyle = v.muted, e.font = `italic 12px ${Y}`, e.fillText(h.textContent, g, m + 95, b));
    } catch (r) {
      console.warn("Failed to draw legend on canvas:", r);
    }
  }
  /**
   * Capture a single screenshot (includes legend if visible)
   * Uses an offscreen renderer to avoid disturbing the main display
   */
  screenshot(e = {}) {
    const { width: t = 1920, height: i = 1080, filename: r } = e, n = new T.WebGLRenderer({
      antialias: !0,
      preserveDrawingBuffer: !0
    });
    n.setSize(t, i), n.setPixelRatio(1);
    const o = this.camera.clone();
    o.aspect = t / i, o.updateProjectionMatrix(), n.render(this.scene, o), this.compositeCanvas.width = t, this.compositeCanvas.height = i, this.compositeCtx.drawImage(n.domElement, 0, 0), this.drawOverlaysOnCanvas(this.compositeCtx, t, i, o);
    const s = this.compositeCanvas.toDataURL("image/png");
    n.dispose(), this.downloadFile(s, this.outputName(r, "png"));
  }
  /**
   * Start recording video using MediaRecorder
   * Prefers MP4 format when available, falls back to WebM
   * Includes legend overlay if visible
   * Returns a promise that resolves when recording has started
   */
  startVideoRecording(e = {}) {
    return new Promise((t) => {
      if (this.isRecording) {
        t();
        return;
      }
      const i = this.renderer.domElement;
      this.compositeCanvas.width = i.width, this.compositeCanvas.height = i.height, this.compositeCtx.drawImage(i, 0, 0), this.drawOverlaysOnCanvas(
        this.compositeCtx,
        this.compositeCanvas.width,
        this.compositeCanvas.height
      );
      const r = this.compositeCanvas.captureStream(60), n = [
        { mime: "video/mp4;codecs=avc1", ext: "mp4" },
        { mime: "video/mp4", ext: "mp4" },
        { mime: "video/webm;codecs=h264", ext: "webm" },
        { mime: "video/webm;codecs=vp9", ext: "webm" },
        { mime: "video/webm;codecs=vp8", ext: "webm" },
        { mime: "video/webm", ext: "webm" }
      ];
      let o = "video/webm", s = "webm";
      for (const { mime: h, ext: c } of n)
        if (MediaRecorder.isTypeSupported(h)) {
          o = h, s = c, console.log(`Video recording using: ${h}`);
          break;
        }
      this.mediaRecorder = new MediaRecorder(r, {
        mimeType: o,
        videoBitsPerSecond: 8e6
      }), this.recordedChunks = [];
      const l = s;
      this.mediaRecorder.ondataavailable = (h) => {
        h.data.size > 0 && this.recordedChunks.push(h.data);
      }, this.mediaRecorder.onstop = () => {
        const h = o.split(";")[0], c = new Blob(this.recordedChunks, { type: h }), d = URL.createObjectURL(c);
        this.downloadFile(d, this.outputName(e.filename, l)), URL.revokeObjectURL(d);
      }, this.mediaRecorder.onstart = () => {
        this.isRecording = !0, setTimeout(() => t(), 50);
      }, this.mediaRecorder.start(100);
    });
  }
  /**
   * Update video frame - call this in animation loop while recording video
   * Composites the renderer output with the legend overlay
   */
  updateVideoFrame() {
    if (!this.isRecording || !this.mediaRecorder) return;
    const e = this.compositeCanvas.width, t = this.compositeCanvas.height;
    this.compositeCtx.drawImage(this.renderer.domElement, 0, 0, e, t), this.drawOverlaysOnCanvas(this.compositeCtx, e, t);
  }
  /**
   * Stop video recording
   */
  stopVideoRecording() {
    !this.isRecording || !this.mediaRecorder || (this.mediaRecorder.stop(), this.isRecording = !1);
  }
  /**
   * Start GIF capture (frame collection)
   */
  startGifCapture(e = {}) {
    if (this.isRecording) return;
    this.frames = [], this.isRecording = !0;
    const { width: t = 480, height: i = 270 } = e;
    this.gifWidth = t, this.gifHeight = i, this.captureCanvas.width = t, this.captureCanvas.height = i;
  }
  /**
   * Capture a single GIF frame (call this in animation loop)
   * Captures RGBA data directly from canvas, includes legend if visible
   */
  captureGifFrame() {
    if (!this.isRecording) return;
    const e = this.renderer.domElement, t = this.gifWidth, i = this.gifHeight;
    this.captureCtx.drawImage(e, 0, 0, t, i), this.drawOverlaysOnCanvas(this.captureCtx, t, i);
    const r = this.captureCtx.getImageData(0, 0, t, i);
    this.frames.push({
      data: new Uint8ClampedArray(r.data),
      width: t,
      height: i
    });
  }
  /**
   * Stop GIF capture and generate GIF using gifenc
   * Uses a single global palette for smooth animation (no flickering)
   */
  async stopGifCapture(e = {}) {
    if (!this.isRecording) return;
    if (this.isRecording = !1, this.frames.length === 0) {
      console.warn("No frames captured for GIF");
      return;
    }
    const { fps: t = 20, filename: i } = e, r = Math.round(1e3 / t);
    console.log(`Generating GIF with ${this.frames.length} frames at ${t} fps...`);
    try {
      const n = this.frames[0], o = n.width, s = n.height, l = oa(n.data, 256), h = ha();
      for (let m = 0; m < this.frames.length; m++) {
        const p = this.frames[m], g = aa(p.data, l);
        h.writeFrame(g, o, s, {
          palette: m === 0 ? l : void 0,
          // Only first frame needs palette
          delay: r,
          repeat: m === 0 ? 0 : void 0
          // 0 = loop forever
        }), m % 10 === 0 && await new Promise((y) => setTimeout(y, 0));
      }
      h.finish();
      const c = h.bytes(), d = new Blob([c], { type: "image/gif" }), u = URL.createObjectURL(d), f = this.outputName(i, "gif");
      this.downloadFile(u, f), setTimeout(() => URL.revokeObjectURL(u), 1e3), console.log(
        `GIF saved: ${f} (${this.frames.length} frames, ${(d.size / 1024).toFixed(1)}KB)`
      );
    } catch (n) {
      console.error("Failed to generate GIF:", n);
    }
    this.frames = [];
  }
  /**
   * Check if currently recording
   */
  getIsRecording() {
    return this.isRecording;
  }
  /**
   * Get frame count for GIF
   */
  getFrameCount() {
    return this.frames.length;
  }
  /** Accept names with or without the extension that matches the exported format. */
  outputName(e, t) {
    const i = e || `globe-${Date.now()}`;
    return i.toLowerCase().endsWith(`.${t}`) ? i : `${i}.${t}`;
  }
  downloadFile(e, t) {
    const i = document.createElement("a");
    i.href = e, i.download = t, i.style.display = "none", document.body.appendChild(i), i.click(), document.body.removeChild(i);
  }
}
let zr = !1, ba = 0;
function xa() {
  if (zr) return;
  zr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-help", "true"), a.textContent = `
    .gralobe-help-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(16, 14, 12, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 97;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .gralobe-help-overlay.visible {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .gralobe-help-modal {
      width: 90%;
      height: 80%;
      box-sizing: border-box;
      min-height: 0;
      max-width: 520px;
      background: ${v.surface};
      border: 1px solid ${v.line};
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
      transform: scale(0.95) translateY(10px);
      transition: transform 0.3s ease;
      color: ${v.text};
      font-family: ${Y};
    }

    .gralobe-help-overlay.visible .gralobe-help-modal {
      transform: scale(1) translateY(0);
    }

    .gralobe-help-header {
      padding: 16px 20px;
      border-bottom: 1px solid ${v.line};
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }

    .gralobe-help-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: ${v.accent};
    }

    .gralobe-help-close {
      background: none;
      border: none;
      color: ${v.muted};
      font-size: 24px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
      transition: color 0.2s ease;
    }

    .gralobe-help-close:hover {
      color: ${v.text};
    }

    .gralobe-help-body {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 4px 20px 20px;
      font-size: 13px;
      line-height: 1.6;
    }

    .gralobe-help-body h4 {
      color: ${v.text};
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin: 18px 0 8px;
      color: ${v.accent};
    }

    .gralobe-help-body p {
      margin: 0 0 8px;
    }

    .gralobe-help-body ul {
      margin: 0 0 8px;
      padding-left: 18px;
    }

    .gralobe-help-body li {
      margin-bottom: 4px;
    }

    .gralobe-help-body kbd {
      background: ${v.highlight};
      border: 1px solid ${v.line};
      border-radius: 3px;
      padding: 1px 5px;
      font-size: 11px;
      font-family: monospace;
      color: ${v.text};
    }

    .gralobe-help-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 8px 0;
    }

    .gralobe-help-icon {
      flex: 0 0 30px;
      width: 30px;
      height: 30px;
      border-radius: 6px;
      background: ${v.panel};
      border: 1px solid ${v.line};
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${v.text};
    }

    .gralobe-help-icon svg {
      width: 16px;
      height: 16px;
    }

    .gralobe-help-icon.text {
      font-family: monospace;
      font-size: 11px;
      font-weight: 700;
      color: ${v.accent};
    }

    .gralobe-help-row-text {
      flex: 1;
      padding-top: 4px;
    }

    .gralobe-help-row-title {
      color: ${v.text};
      font-weight: 600;
      font-size: 12.5px;
      margin-bottom: 2px;
    }

    .gralobe-help-row-desc {
      color: ${v.muted};
      font-size: 12px;
      line-height: 1.5;
    }

    .gralobe-help-pill {
      flex: 0 0 auto;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 6px;
      padding: 6px 12px;
      font-size: 11px;
      color: ${v.text};
      white-space: nowrap;
      min-width: 78px;
      text-align: center;
    }
  `, document.head.appendChild(a);
}
const ya = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>', va = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2-2h3"></path></svg>', wa = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>', _a = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M6 15l5-6 4 3 6-8"></path></svg>';
function Ee(a, e, t, i = !1) {
  return `
    <div class="gralobe-help-row">
      <div class="gralobe-help-icon${i ? " text" : ""}">${a}</div>
      <div class="gralobe-help-row-text">
        <div class="gralobe-help-row-title">${e}</div>
        <div class="gralobe-help-row-desc">${t}</div>
      </div>
    </div>
  `;
}
function ot(a, e) {
  return `
    <div class="gralobe-help-row">
      <div class="gralobe-help-pill">${a}</div>
      <div class="gralobe-help-row-text">
        <div class="gralobe-help-row-desc">${e}</div>
      </div>
    </div>
  `;
}
const Ea = `
  <h4>Moving around</h4>
  ${Ee("&#8942;", "Drag the map", "Click and drag anywhere on the globe to rotate it (or pan, in flat map view).", !0)}
  ${Ee("&#43;", "Scroll or pinch", "Zoom in and out.", !0)}
  ${Ee("&#128204;", "Click a country", "A single click opens a small panel showing that country's current value. A trend appears when real prior-period data is available; percentage statistics show changes in percentage points. Use the download icon to save a shareable image card, or the pin icon to add the country to your watchlist.", !0)}
  ${Ee("&#8853;", "Double-click a country", "Zoom in and open its country profile with metric values and history. Double-click again anywhere on the map, or close the profile, to return to the full view.", !0)}
  ${Ee("&#128269;", "Search box (top-left)", "Type a country name and press Enter, or pick from the dropdown, to fly straight to it instead of dragging to find it.", !0)}
  ${Ee("&#128204;", "Watchlist strip (bottom)", "Countries you've pinned stay here, each showing its value for whatever statistic is active. Click a chip to fly back to it, or the &times; to unpin.", !0)}

  <h4>The bottom-right toolbar buttons</h4>
  ${Ee(_a, "Compare countries in a chart", "Open the chart view and choose Line to compare countries over time, or Bar to compare values in the selected year. Change the metric and year with the dropdowns; open Countries and search to select the countries to compare. Use Globe to return to the map with the selected metric and year.")}
  ${Ee(ya, "Switch to Flat Map / Switch to Globe", "This icon changes depending on the current view: a map icon means you're on the globe and this switches to the flat map; a globe icon means you're on the flat map and this switches back. Same as pressing <kbd>G</kbd>.")}
  ${Ee(va, "Toggle Fullscreen", "Expands the view to fill your whole screen. Same as pressing <kbd>F</kbd>.")}
  ${Ee(wa, "Help", "Opens this manual.")}

  <h4>The side panel (top-right)</h4>
  <p>Click the arrow button in the very top-right corner of the map to open a column of buttons. Each one opens a small panel of controls:</p>
  ${ot("Texture", "Changes the base Earth image &mdash; satellite photo, night lights, terrain, and more.")}
  ${ot("Navigation", "Jump straight to the globe or flat view, or drag the Morph slider to stop partway between the two.")}
  ${ot("Data", "Switch which statistic is colored on the map (life expectancy, GDP, CO&#8322; emissions, etc).")}
  ${ot("Effects", "Turn on visual extras &mdash; clouds, atmosphere glow, city lights, grid lines, and a few stylized modes (hologram, thermal, blueprint).")}
  ${ot("Settings", "Country label density, auto-rotate, a one-click screenshot button, and a switch for keyboard shortcuts.")}
  ${ot("Hover Info", "Turn the hover tooltip on or off, and control how close you need to zoom in before it appears.")}

  <h4>Keyboard shortcuts</h4>
  <p>Click the globe once so it has focus, then: <kbd>G</kbd> switches between globe and flat map, <kbd>F</kbd> toggles fullscreen. They only apply to the globe you last clicked &mdash; handy when a page has more than one.</p>

  <h4>For developers embedding Gralobe</h4>
  <ul>
    <li>Await <code>globe.ready</code> before calling other methods.</li>
    <li>Call <code>globe.destroy()</code> when removing a globe from the page &mdash; browsers cap how many can run at once.</li>
    <li>The trend badge compares values with the prior period supplied by a timeline, or a <code>previousValues</code> map you pass alongside <code>values</code> in a custom <code>StatisticData</code>.</li>
  </ul>
`;
class Ca {
  element;
  previousFocus = null;
  constructor(e) {
    xa(), getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-help-overlay", this.element.inert = !0, this.element.setAttribute("aria-hidden", "true");
    const t = `gralobe-help-title-${ba++}`;
    this.element.innerHTML = `
      <div class="gralobe-help-modal" role="dialog" aria-modal="true" aria-labelledby="${t}">
        <div class="gralobe-help-header">
          <h3 class="gralobe-help-title" id="${t}">Gralobe &mdash; Quick Manual</h3>
          <button type="button" class="gralobe-help-close" aria-label="Close help">&times;</button>
        </div>
        <div class="gralobe-help-body" tabindex="0" aria-label="Manual content">${Ea}</div>
      </div>
    `, this.element.querySelector(".gralobe-help-close")?.addEventListener("click", () => this.hide()), this.element.addEventListener("click", (i) => {
      i.target === this.element && this.hide();
    }), this.element.addEventListener("keydown", (i) => {
      if (i.key === "Escape")
        i.preventDefault(), i.stopPropagation(), this.hide();
      else if (i.key === "Tab") {
        const r = this.element.querySelectorAll(
          'button, a[href], input, select, textarea, [tabindex="0"]'
        ), n = r[0], o = r[r.length - 1];
        i.shiftKey && document.activeElement === n ? (i.preventDefault(), o?.focus()) : !i.shiftKey && document.activeElement === o && (i.preventDefault(), n?.focus());
      }
    }), e.appendChild(this.element);
  }
  show() {
    this.element.classList.contains("visible") || (this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null, this.element.classList.add("visible"), this.element.inert = !1, this.element.setAttribute("aria-hidden", "false"), this.element.querySelector(".gralobe-help-close")?.focus());
  }
  hide() {
    this.element.classList.remove("visible"), this.element.inert = !0, this.element.setAttribute("aria-hidden", "true"), this.previousFocus?.isConnected && this.previousFocus.focus(), this.previousFocus = null;
  }
  dispose() {
    this.hide(), this.element.remove();
  }
}
let Nr = !1;
function Sa() {
  if (Nr) return;
  Nr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-legend", "true"), a.textContent = `
    .gralobe-legend {
      position: absolute;
      bottom: 10px;
      left: 10px;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 6px;
      padding: 8px 12px;
      font-family: ${Y};
      color: ${v.text};
      opacity: 0;
      transform: translateY(8px) scale(0.95);
      transition: opacity 0.3s ease, transform 0.3s ease;
      pointer-events: none;
      z-index: 10;
      transform-origin: bottom left;
    }

    .gralobe-legend.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    /* Size variants based on container size */
    .gralobe-legend.size-lg {
      padding: 10px 14px;
      min-width: 180px;
      max-width: 280px;
      border-radius: 8px;
      bottom: 15px;
      left: 15px;
    }
    .gralobe-legend.size-lg .gralobe-legend-title { font-size: 13px; margin-bottom: 6px; }
    .gralobe-legend.size-lg .gralobe-legend-gradient { height: 10px; margin-bottom: 4px; }
    .gralobe-legend.size-lg .gralobe-legend-labels { font-size: 10px; margin-bottom: 6px; }
    .gralobe-legend.size-lg .gralobe-legend-description { font-size: 10px; }
    .gralobe-legend.size-lg .gralobe-legend-hint { font-size: 9px; margin-bottom: 6px; padding-bottom: 5px; }

    .gralobe-legend.size-md {
      padding: 7px 10px;
      min-width: 140px;
      max-width: 220px;
      bottom: 10px;
      left: 10px;
    }
    .gralobe-legend.size-md .gralobe-legend-title { font-size: 11px; margin-bottom: 4px; }
    .gralobe-legend.size-md .gralobe-legend-gradient { height: 8px; margin-bottom: 3px; }
    .gralobe-legend.size-md .gralobe-legend-labels { font-size: 9px; margin-bottom: 4px; }
    .gralobe-legend.size-md .gralobe-legend-description { font-size: 9px; }
    .gralobe-legend.size-md .gralobe-legend-hint { font-size: 8px; margin-bottom: 4px; padding-bottom: 4px; }

    .gralobe-legend.size-sm {
      padding: 5px 8px;
      min-width: 100px;
      max-width: 160px;
      border-radius: 4px;
      bottom: 6px;
      left: 6px;
    }
    .gralobe-legend.size-sm .gralobe-legend-title { font-size: 10px; margin-bottom: 3px; }
    .gralobe-legend.size-sm .gralobe-legend-gradient { height: 6px; margin-bottom: 2px; border-radius: 2px; }
    .gralobe-legend.size-sm .gralobe-legend-labels { font-size: 8px; margin-bottom: 0; }
    .gralobe-legend.size-sm .gralobe-legend-description { display: none; }
    .gralobe-legend.size-sm .gralobe-legend-hint { display: none; }

    .gralobe-legend.size-xs {
      padding: 3px 5px;
      min-width: 60px;
      max-width: 100px;
      border-radius: 3px;
      bottom: 4px;
      left: 4px;
    }
    .gralobe-legend.size-xs .gralobe-legend-title { font-size: 7px; margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .gralobe-legend.size-xs .gralobe-legend-gradient { height: 3px; margin-bottom: 1px; border-radius: 1px; }
    .gralobe-legend.size-xs .gralobe-legend-labels { font-size: 6px; margin-bottom: 0; }
    .gralobe-legend.size-xs .gralobe-legend-description { display: none; }
    .gralobe-legend.size-xs .gralobe-legend-hint { display: none; }

    /* Mobile-specific: even smaller for very small screens */
    @media (max-width: 480px) {
      .gralobe-legend.size-sm {
        padding: 4px 6px;
        min-width: 80px;
        max-width: 130px;
      }
      .gralobe-legend.size-sm .gralobe-legend-title { font-size: 8px; }
      .gralobe-legend.size-sm .gralobe-legend-gradient { height: 5px; }
      .gralobe-legend.size-sm .gralobe-legend-labels { font-size: 7px; }
      .gralobe-legend.size-sm .gralobe-legend-description { display: none; }
      .gralobe-legend.size-sm .gralobe-legend-hint { display: none; }
      
      .gralobe-legend.size-md {
        padding: 5px 8px;
        min-width: 100px;
        max-width: 160px;
      }
      .gralobe-legend.size-md .gralobe-legend-title { font-size: 9px; }
      .gralobe-legend.size-md .gralobe-legend-gradient { height: 6px; }
      .gralobe-legend.size-md .gralobe-legend-labels { font-size: 8px; }
      .gralobe-legend.size-md .gralobe-legend-description { display: none; }
      .gralobe-legend.size-md .gralobe-legend-hint { display: none; }
    }

    .gralobe-legend-title {
      font-weight: 600;
      color: ${v.accent};
      line-height: 1.3;
    }

    .gralobe-legend-gradient {
      border-radius: 3px;
    }

    .gralobe-legend-labels {
      display: flex;
      gap: 6px;
      overflow-wrap: anywhere;
      justify-content: space-between;
      color: ${v.muted};
    }
    .gralobe-legend-max { text-align: right; }
    :has(> .gralobe-toolbar) > .gralobe-legend.compact-controls {
      box-sizing: border-box;
      min-width: 0;
      max-width: calc(100% - 180px);
    }
    :has(> .gralobe-toolbar) > .gralobe-legend.stacked-controls { bottom: 52px; }

    .gralobe-legend-description {
      color: ${v.muted};
      font-style: italic;
      line-height: 1.3;
    }

    .gralobe-legend-hint {
      color: ${v.muted};
      border-bottom: 1px solid ${v.line};
    }
  `, document.head.appendChild(a);
}
class Pa {
  element;
  parentContainer;
  visible = !1;
  resizeObserver = null;
  constructor(e) {
    Sa(), this.parentContainer = e, getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-legend", this.element.setAttribute("data-testid", "globe-legend"), this.element.innerHTML = `
      <div class="gralobe-legend-title" data-testid="legend-title"></div>
      <div class="gralobe-legend-gradient"></div>
      <div class="gralobe-legend-labels">
        <span class="gralobe-legend-min" data-testid="legend-min"></span>
        <span class="gralobe-legend-max" data-testid="legend-max"></span>
      </div>
      <div class="gralobe-legend-description" data-testid="legend-description"></div>
    `, e.appendChild(this.element), this.updateSize(), this.resizeObserver = new ResizeObserver(() => this.updateSize()), this.resizeObserver.observe(e);
  }
  getSizeClass(e, t) {
    const i = Math.min(e, t);
    return i < 200 ? "xs" : i < 300 ? "sm" : i < 450 ? "md" : "lg";
  }
  updateSize() {
    const e = this.parentContainer.clientWidth, t = this.parentContainer.clientHeight, i = this.getSizeClass(e, t);
    this.element.classList.remove("size-xs", "size-sm", "size-md", "size-lg"), this.element.classList.add(`size-${i}`), this.element.classList.toggle("compact-controls", e >= 280 && e < 410), this.element.classList.toggle("stacked-controls", e < 280);
  }
  show(e) {
    const t = this.element.querySelector(".gralobe-legend-title"), i = this.element.querySelector(".gralobe-legend-gradient"), r = this.element.querySelector(".gralobe-legend-min"), n = this.element.querySelector(".gralobe-legend-max"), o = this.element.querySelector(".gralobe-legend-description");
    t.textContent = e.name, o.textContent = e.description;
    const [s, l, h] = e.colorScale;
    i.style.background = `linear-gradient(to right, ${s}, ${l}, ${h})`;
    const c = e.format ?? Et(e.unit);
    r.textContent = c(e.domain[0]), n.textContent = c(e.domain[1]), this.element.classList.add("visible"), this.visible = !0;
  }
  hide() {
    this.element.classList.remove("visible"), this.visible = !1;
  }
  isVisible() {
    return this.visible;
  }
  getElement() {
    return this.element;
  }
  dispose() {
    this.resizeObserver?.disconnect(), this.element.remove();
  }
}
const D = 50, Ta = `
uniform float uMorph;
uniform float uTime;
uniform float uParchment;
uniform float uExtremeParchment;
uniform sampler2D uDataTexture;
uniform float uExtrudeHeight;
uniform float uDataOverlay;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vTornEdge;
varying float vCornerCurl;
varying float vCrease;
varying float vTornCorner;
varying float vDiscard;
varying float vExtrudeAmount;

const float PI = 3.14159265359;
const float RADIUS = ${D.toFixed(1)};

// Hash functions for procedural variation
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float hash3(vec3 p) {
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

// Smooth noise
float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// 3D noise for seamless spherical sampling
float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    
    float n000 = hash3(i);
    float n100 = hash3(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash3(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash3(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash3(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash3(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash3(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash3(i + vec3(1.0, 1.0, 1.0));
    
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    
    return mix(nxy0, nxy1, f.z);
}

// FBM using 3D noise for seamless spherical clouds
float fbm3D(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amplitude * noise3D(p);
        p *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

// Fractal Brownian Motion for natural-looking tears
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amplitude * noise(p);
        p *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

void main() {
    vUv = uv;
    vTornEdge = 0.0;
    vCornerCurl = 0.0;
    vCrease = 0.0;
    vTornCorner = 0.0;
    vDiscard = 0.0;
    vExtrudeAmount = 0.0;

    // Sample data texture to get statistic value for height extrusion
    vec4 dataColor = texture2D(uDataTexture, uv);
    float dataLuminance = dot(dataColor.rgb, vec3(0.299, 0.587, 0.114));
    float hasData = step(0.15, dataLuminance) * uDataOverlay;
    float extrudeValue = dataLuminance * hasData * uExtrudeHeight;
    vExtrudeAmount = extrudeValue;

    // Longitude and latitude from UV
    float lon = (uv.x - 0.5) * 2.0 * PI;
    float lat = (uv.y - 0.5) * PI;

    // Spherical position with height extrusion
    float extrudedRadius = RADIUS + extrudeValue * 15.0;
    vec3 spherePos = vec3(
        extrudedRadius * cos(lat) * sin(lon),
        extrudedRadius * sin(lat),
        extrudedRadius * cos(lat) * cos(lon)
    );

    // Flat position (Mercator-like) with height extrusion
    float flatWidth = 2.0 * PI * RADIUS;
    float flatHeight = PI * RADIUS;
    vec3 flatPos = vec3(
        (uv.x - 0.5) * flatWidth,
        (uv.y - 0.5) * flatHeight,
        extrudeValue * 20.0
    );

    // Parchment curl effect - only when completely flat
    if (uMorph < 0.01 && uParchment > 0.01) {
        float edgeL = uv.x;
        float edgeR = 1.0 - uv.x;
        float edgeB = uv.y;
        float edgeT = 1.0 - uv.y;
        float minEdge = min(min(edgeL, edgeR), min(edgeB, edgeT));

        float boundaryFade = smoothstep(0.0, 0.02, edgeL) * smoothstep(0.0, 0.02, edgeR)
                           * smoothstep(0.0, 0.02, edgeB) * smoothstep(0.0, 0.02, edgeT);

        // Torn edges
        float tearNoiseL = fbm(vec2(uv.y * 15.0, 1.0)) * 0.03;
        float tearNoiseR = fbm(vec2(uv.y * 12.0, 2.0)) * 0.035;
        float tearNoiseB = fbm(vec2(uv.x * 14.0, 3.0)) * 0.025;
        float tearNoiseT = fbm(vec2(uv.x * 11.0, 4.0)) * 0.04;

        float tornL = smoothstep(tearNoiseL + 0.02, tearNoiseL, edgeL);
        float tornR = smoothstep(tearNoiseR + 0.025, tearNoiseR, edgeR);
        float tornB = smoothstep(tearNoiseB + 0.015, tearNoiseB, edgeB);
        float tornT = smoothstep(tearNoiseT + 0.03, tearNoiseT, edgeT);
        vTornEdge = max(max(tornL, tornR), max(tornB, tornT)) * uParchment;

        // Corner curls
        vec2 cornerBL = vec2(edgeL, edgeB);
        vec2 cornerBR = vec2(edgeR, edgeB);
        vec2 cornerTL = vec2(edgeL, edgeT);
        vec2 cornerTR = vec2(edgeR, edgeT);

        float distBL = length(cornerBL);
        float distBR = length(cornerBR);
        float distTL = length(cornerTL);
        float distTR = length(cornerTR);

        float curlBL = pow(1.0 - smoothstep(0.0, 0.22, distBL), 3.0) * 1.4;
        curlBL *= (0.8 + 0.4 * noise(cornerBL * 10.0));
        float curlBR = pow(1.0 - smoothstep(0.0, 0.28, distBR), 2.5) * 1.6;
        curlBR *= (0.7 + 0.5 * noise(cornerBR * 8.0));
        float curlTL = pow(1.0 - smoothstep(0.0, 0.18, distTL), 2.8) * 1.1;
        curlTL *= (0.9 + 0.3 * noise(cornerTL * 12.0));
        float curlTR = pow(1.0 - smoothstep(0.0, 0.32, distTR), 2.2) * 2.0;
        curlTR *= (0.6 + 0.6 * noise(cornerTR * 7.0));

        float totalCornerCurl = curlBL + curlBR + curlTL + curlTR;
        vCornerCurl = totalCornerCurl * uParchment;

        // Edge curls
        float curlL = pow(1.0 - smoothstep(0.02, 0.12, edgeL), 2.2);
        curlL *= (0.5 + 0.7 * noise(vec2(uv.y * 6.0, 1.0)));
        float curlR = pow(1.0 - smoothstep(0.02, 0.14, edgeR), 2.0);
        curlR *= (0.6 + 0.6 * noise(vec2(uv.y * 5.0, 2.0)));
        float curlB = pow(1.0 - smoothstep(0.02, 0.10, edgeB), 2.3);
        curlB *= (0.7 + 0.5 * noise(vec2(uv.x * 7.0, 3.0)));
        float curlT = pow(1.0 - smoothstep(0.02, 0.09, edgeT), 2.5);
        curlT *= (0.4 + 0.8 * noise(vec2(uv.x * 8.0, 4.0)));

        // Fold creases
        float crease1 = abs(uv.x + uv.y - 1.0);
        crease1 = 1.0 - smoothstep(0.0, 0.02, crease1);
        crease1 *= smoothstep(0.1, 0.3, minEdge);
        float crease2 = abs(uv.y - 0.5);
        crease2 = 1.0 - smoothstep(0.0, 0.015, crease2);
        crease2 *= smoothstep(0.05, 0.15, min(edgeL, edgeR));
        float crease3 = abs(uv.x - 0.5);
        crease3 = 1.0 - smoothstep(0.0, 0.012, crease3);
        crease3 *= smoothstep(0.05, 0.15, min(edgeB, edgeT));
        float totalCrease = (crease1 * 0.6 + crease2 * 0.4 + crease3 * 0.3);
        vCrease = totalCrease * uParchment;

        // Apply deformations
        float p = uParchment;
        float cornerZ = (curlBL * 25.0 + curlBR * 30.0 + curlTL * 20.0 + curlTR * 35.0);
        float edgeZ = (curlL + curlR + curlB + curlT) * 15.0;
        float creaseZ = totalCrease * 8.0;

        flatPos.z -= (cornerZ + edgeZ) * p * boundaryFade;
        flatPos.z += creaseZ * p * boundaryFade;

        float inwardX = (curlBR + curlTR - curlBL - curlTL) * 8.0;
        float inwardY = (curlTL + curlTR - curlBL - curlBR) * 7.0;
        flatPos.x += inwardX * p * boundaryFade;
        flatPos.y += inwardY * p * boundaryFade;

        flatPos.x += (curlR - curlL) * 5.0 * p * boundaryFade;
        flatPos.y += (curlT - curlB) * 4.0 * p * boundaryFade;

        float tornDisp = vTornEdge * 2.0;
        flatPos.z -= tornDisp * boundaryFade;

        // Surface waviness
        float interiorFade = smoothstep(0.0, 0.1, minEdge);
        float wave1 = sin(uv.x * 20.0 + uv.y * 12.0) * 0.4;
        float wave2 = sin(uv.y * 25.0 - uv.x * 8.0) * 0.3;
        float wave3 = sin((uv.x + uv.y) * 35.0) * 0.2;
        float wave4 = noise(uv * 40.0) * 0.5;
        float waves = (wave1 + wave2 + wave3 + wave4) * p * interiorFade;
        flatPos.z += waves * 0.6;

        flatPos.z += crease1 * 3.0 * p * boundaryFade;
        flatPos.z += crease2 * 2.0 * p * boundaryFade;
        flatPos.z += crease3 * 1.5 * p * boundaryFade;
    }

    // Smooth morph with easing
    float t = uMorph;
    t = t * t * (3.0 - 2.0 * t);

    vec3 pos = mix(flatPos, spherePos, t);

    // Normal calculation
    vec3 sphereNormal = normalize(spherePos);
    vec3 flatNormal = vec3(0.0, 0.0, 1.0);
    vNormal = normalize(mix(flatNormal, sphereNormal, t));

    vPosition = pos;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`, Ma = `
uniform sampler2D uTexture;
uniform sampler2D uDataTexture;
uniform sampler2D uCloudTexture;
uniform sampler2D uNightTexture;
uniform float uDataOpacity;
uniform vec3 uSunDir;
uniform float uMorph;
uniform float uParchment;
uniform float uExtremeParchment;
uniform float uTime;
uniform float uTransitionEffect;

// Effect uniforms
uniform float uClouds;
uniform float uCloudSpeed;
uniform float uCloudOpacity;
uniform float uAtmosphereIntensity;
uniform float uAurora;
uniform float uAuroraIntensity;
uniform float uCityLights;
uniform float uCityLightsIntensity;
uniform float uOceanSpecular;
uniform float uSpecularIntensity;
uniform float uSunGlow;
uniform float uGridLines;
uniform float uGridOpacity;
uniform float uScanEffect;
uniform float uScanSpeed;
uniform float uHologram;
uniform vec3 uHologramColor;
uniform float uVintage;
uniform float uThermal;
uniform float uBlueprint;
uniform float uGlowPulse;
uniform vec3 uGlowColor;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vTornEdge;
varying float vCornerCurl;
varying float vCrease;
varying float vTornCorner;
varying float vDiscard;
varying float vExtrudeAmount;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
        value += amplitude * noise(p);
        p *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

// 3D hash for volumetric noise
float hash3(vec3 p) {
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

// 3D noise for seamless spherical sampling
float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    
    float n000 = hash3(i);
    float n100 = hash3(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash3(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash3(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash3(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash3(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash3(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash3(i + vec3(1.0, 1.0, 1.0));
    
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    
    return mix(nxy0, nxy1, f.z);
}

// FBM using 3D noise for seamless spherical clouds
float fbm3D(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amplitude * noise3D(p);
        p *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

void main() {
    if (vDiscard > 0.5) {
        discard;
    }

    vec3 normal = normalize(vNormal);
    vec3 sunDir = normalize(uSunDir);

    float sunDot = dot(normal, sunDir);
    float dayFactor = smoothstep(-0.2, 0.4, sunDot);

    vec4 baseColor = texture2D(uTexture, vUv);
    vec4 dataColor = texture2D(uDataTexture, vUv);

    // Shade the terrain, keeping statistic colors comparable across the terminator.
    vec3 terrain = baseColor.rgb * (0.4 + 0.6 * dayFactor);
    vec3 color = mix(terrain, dataColor.rgb, uDataOpacity * dataColor.a);

    float viewDot = max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0);
    float rim = 1.0 - viewDot;

    // Atmosphere effect
    if (uAtmosphereIntensity > 0.01) {
        float innerGlow = pow(rim, 2.0) * 0.4;
        float midGlow = pow(rim, 4.0) * 0.6;
        float outerGlow = pow(rim, 6.0) * 0.8;

        vec3 atmosphereInner = vec3(0.4, 0.7, 1.0);
        vec3 atmosphereMid = vec3(0.3, 0.5, 0.9);
        vec3 atmosphereOuter = vec3(0.5, 0.3, 0.8);

        vec3 atmosColor = atmosphereInner * innerGlow +
                          atmosphereMid * midGlow +
                          atmosphereOuter * outerGlow;

        float fresnelAtmos = pow(1.0 - viewDot, 3.0) * uMorph * uAtmosphereIntensity;
        color += atmosColor * fresnelAtmos * 0.35;

        float sunRim = max(dot(normal, sunDir), 0.0);
        float scatter = pow(rim, 2.5) * sunRim * uMorph * uAtmosphereIntensity;
        color += vec3(1.0, 0.9, 0.7) * scatter * 0.15;
    }

    // Cloud layer - use spherical 3D coordinates for seamless wrapping
    if (uClouds > 0.01) {
        // Convert UV to spherical 3D coordinates (naturally wraps without seams)
        float lon = vUv.x * 2.0 * 3.14159;
        float lat = (vUv.y - 0.5) * 3.14159;
        
        // Add time-based rotation for cloud movement
        float cloudLon = lon + uTime * uCloudSpeed * 0.02;
        
        // Create 3D point on sphere surface
        vec3 spherePoint = vec3(
            cos(lat) * cos(cloudLon),
            sin(lat),
            cos(lat) * sin(cloudLon)
        );
        
        // Sample noise at different scales using 3D coordinates
        float cloud1 = fbm3D(spherePoint * 3.0 + uTime * uCloudSpeed * 0.01);
        float cloud2 = fbm3D(spherePoint * 6.0 - uTime * uCloudSpeed * 0.005);
        float cloud3 = fbm3D(spherePoint * 1.5 + uTime * uCloudSpeed * 0.003);

        float clouds = cloud1 * 0.5 + cloud2 * 0.3 + cloud3 * 0.2;
        clouds = smoothstep(0.35, 0.65, clouds);

        vec3 cloudColor = vec3(1.0, 1.0, 1.0);
        float cloudLight = 0.7 + 0.3 * dayFactor;
        cloudColor *= cloudLight;

        color *= 1.0 - clouds * 0.15 * uClouds;
        color = mix(color, cloudColor, clouds * uCloudOpacity * uClouds);
    }

    // Grid lines
    if (uGridLines > 0.01) {
        float latLine = abs(sin(vUv.y * 3.14159 * 12.0));
        latLine = 1.0 - smoothstep(0.97, 1.0, latLine);
        float lonLine = abs(sin(vUv.x * 3.14159 * 24.0));
        lonLine = 1.0 - smoothstep(0.97, 1.0, lonLine);
        float equator = 1.0 - smoothstep(0.005, 0.01, abs(vUv.y - 0.5));
        float primeMeridian = 1.0 - smoothstep(0.003, 0.006, abs(vUv.x - 0.5));
        float gridTotal = max(max(latLine, lonLine), max(equator * 2.0, primeMeridian * 2.0));
        vec3 gridColor = vec3(0.3, 0.6, 1.0);
        color = mix(color, gridColor, gridTotal * uGridOpacity * uGridLines);
    }

    // Glow pulse
    if (uGlowPulse > 0.01) {
        float glowPulseIntensity = sin(uTime * 2.0) * 0.5 + 0.5;
        float edgePulse = pow(rim, 2.0) * glowPulseIntensity;
        color += uGlowColor * edgePulse * 0.4 * uGlowPulse * uMorph;
    }

    gl_FragColor = vec4(color, 1.0);
}
`, Aa = `
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uMorph;

const float PI = 3.14159265359;
const float RADIUS = ${D.toFixed(1)};

void main() {
    vNormal = normalize(normalMatrix * normal);

    float lon = (uv.x - 0.5) * 2.0 * PI;
    float lat = (uv.y - 0.5) * PI;

    float atmosRadius = RADIUS * 1.15;
    vec3 spherePos = vec3(
        atmosRadius * cos(lat) * sin(lon),
        atmosRadius * sin(lat),
        atmosRadius * cos(lat) * cos(lon)
    );

    float flatWidth = 2.0 * PI * atmosRadius;
    float flatHeight = PI * atmosRadius;
    vec3 flatPos = vec3(
        (uv.x - 0.5) * flatWidth,
        (uv.y - 0.5) * flatHeight,
        -5.0
    );

    float t = uMorph * uMorph * (3.0 - 2.0 * uMorph);
    vec3 pos = mix(flatPos, spherePos, t);

    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`, ka = `
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uOpacity;
uniform float uMorph;

void main() {
    float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    intensity *= uMorph;

    vec3 innerColor = vec3(0.3, 0.6, 1.0);
    vec3 outerColor = vec3(0.1, 0.2, 0.5);
    vec3 color = mix(innerColor, outerColor, intensity);

    gl_FragColor = vec4(color, intensity * 0.6 * uOpacity);
}
`, $a = `
attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uTwinkle;
varying float vOpacity;

void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

    float twinkle = sin(uTime * 2.0 + aPhase) * 0.3 + 0.7;
    twinkle = mix(1.0, twinkle, uTwinkle);
    vOpacity = twinkle;

    gl_PointSize = aSize * (300.0 / -mvPosition.z) * twinkle;
    gl_Position = projectionMatrix * mvPosition;
}
`, La = `
uniform float uOpacity;
varying float vOpacity;

void main() {
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    float alpha = 1.0 - smoothstep(0.3, 0.5, dist);

    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha * vOpacity * 0.9 * uOpacity);
}
`, Ur = Math.PI / 180, Ia = new T.Vector3(0, 1, 0);
function Br(a, e, t = D) {
  const i = a * Ur, r = e * Ur, n = t * Math.cos(i);
  return new T.Vector3(
    n * Math.sin(r),
    t * Math.sin(i),
    n * Math.cos(r)
  );
}
function Fa(a, e) {
  const t = 2 * Math.PI * D, i = Math.PI * D;
  return new T.Vector3(e / 180 * (t / 2), a / 90 * (i / 2), 0);
}
const Da = {
  style: "spike",
  color: v.accent,
  maxHeight: 15,
  pulseAnimation: !0,
  opacity: 0.9
};
class Oa {
  group;
  markers = [];
  config;
  markerMeshes = [];
  glowMeshes = [];
  morph = 1;
  // Cached materials
  markerMaterial;
  glowMaterial;
  constructor(e = {}) {
    this.group = new T.Group(), this.config = { ...Da, ...e }, this.markerMaterial = new T.MeshBasicMaterial({
      color: new T.Color(this.config.color),
      transparent: !0,
      opacity: this.config.opacity
    }), this.glowMaterial = new T.ShaderMaterial({
      uniforms: {
        uColor: { value: new T.Color(this.config.color) },
        uTime: { value: 0 },
        uPulse: { value: this.config.pulseAnimation ? 1 : 0 }
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uPulse;
        varying vec3 vNormal;
        
        void main() {
          float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          float pulse = 1.0 + sin(uTime * 3.0) * 0.3 * uPulse;
          vec3 glow = uColor * intensity * pulse;
          float alpha = intensity * 0.6 * pulse;
          gl_FragColor = vec4(glow, alpha);
        }
      `,
      transparent: !0,
      blending: T.AdditiveBlending,
      side: T.BackSide,
      depthWrite: !1
    });
  }
  /**
   * Get the Three.js group containing all markers
   */
  getGroup() {
    return this.group;
  }
  /**
   * Set marker data and rebuild meshes
   */
  setMarkers(e) {
    this.markers = e, this.rebuild();
  }
  /**
   * Update configuration
   */
  setConfig(e) {
    this.config = { ...this.config, ...e }, e.color && (this.markerMaterial.color.set(e.color), this.glowMaterial.uniforms.uColor.value.set(e.color)), e.opacity !== void 0 && (this.markerMaterial.opacity = e.opacity), e.pulseAnimation !== void 0 && (this.glowMaterial.uniforms.uPulse.value = e.pulseAnimation ? 1 : 0), this.rebuild();
  }
  /**
   * Set morph value (0 = flat, 1 = globe)
   */
  setMorph(e) {
    this.morph = e, this.updatePositions();
  }
  /**
   * Update animation time
   */
  update(e) {
    this.glowMaterial.uniforms.uTime.value = e;
  }
  /**
   * Clear and rebuild all marker meshes
   */
  rebuild() {
    if (this.clearMeshes(), this.markers.length === 0) return;
    const e = this.markers.map((i) => i.value), t = Math.max(...e, 1);
    for (const i of this.markers) {
      const r = i.value / t, n = this.createMarkerMesh(i, r);
      if (this.markerMeshes.push(n), this.group.add(n), this.config.style !== "dot") {
        const o = this.createGlowMesh(i, r);
        this.glowMeshes.push(o), this.group.add(o);
      }
    }
    this.updatePositions();
  }
  /**
   * Create a single marker mesh
   */
  createMarkerMesh(e, t) {
    let i;
    const r = 2 + t * this.config.maxHeight;
    switch (this.config.style) {
      case "dot":
        i = new T.SphereGeometry(1 + t * 2, 16, 12);
        break;
      case "pin":
        i = new T.ConeGeometry(1.5, r, 8);
        break;
      default:
        i = new T.CylinderGeometry(0.3, 1.2, r, 8);
        break;
    }
    const n = e.color ? new T.MeshBasicMaterial({
      color: new T.Color(e.color),
      transparent: !0,
      opacity: this.config.opacity
    }) : this.markerMaterial, o = new T.Mesh(i, n);
    return o.userData = { marker: e, height: r }, o;
  }
  /**
   * Create glow mesh for marker
   */
  createGlowMesh(e, t) {
    const i = 2 + t * 3, r = new T.SphereGeometry(i, 16, 12), n = e.color ? new T.ShaderMaterial({
      ...this.glowMaterial,
      uniforms: {
        ...this.glowMaterial.uniforms,
        uColor: { value: new T.Color(e.color) }
      }
    }) : this.glowMaterial, o = new T.Mesh(r, n);
    return o.userData = { marker: e }, o;
  }
  /**
   * Update marker positions based on morph value
   */
  updatePositions() {
    for (let e = 0; e < this.markerMeshes.length; e++) {
      const t = this.markerMeshes[e], i = t.userData.marker, r = t.userData.height, n = Br(i.lat, i.lng, D), o = Fa(i.lat, i.lng), s = this.morph * this.morph * (3 - 2 * this.morph);
      if (t.position.lerpVectors(o, n, s), this.config.style !== "dot") {
        const l = Br(i.lat * s, i.lng * s, 1);
        t.quaternion.setFromUnitVectors(Ia, l), t.position.addScaledVector(l, r / 2);
      }
      this.glowMeshes[e] && this.glowMeshes[e].position.copy(t.position);
    }
  }
  /**
   * Find marker at screen position (for click/hover)
   */
  getMarkerAtPosition(e, t, i) {
    e.setFromCamera(i, t);
    const r = e.intersectObjects(this.markerMeshes);
    return r.length > 0 ? r[0].object.userData.marker : null;
  }
  /**
   * Dispose of all resources
   */
  dispose() {
    this.clearMeshes(), this.markerMaterial.dispose(), this.glowMaterial.dispose();
  }
  clearMeshes() {
    this.group.clear();
    for (const e of this.markerMeshes)
      e.geometry.dispose(), e.material !== this.markerMaterial && e.material.dispose();
    for (const e of this.glowMeshes)
      e.geometry.dispose(), e.material !== this.glowMaterial && e.material.dispose();
    this.markerMeshes = [], this.glowMeshes = [];
  }
}
let Ra = 0, Gr = !1;
function za() {
  if (Gr) return;
  Gr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-search", "true"), a.textContent = `
    .gralobe-search {
      position: absolute;
      top: 12px;
      left: 12px;
      z-index: 55;
      font-family: ${Y};
      width: 190px;
      max-width: calc(100% - 24px);
    }

    .gralobe-search-input {
      width: 100%;
      box-sizing: border-box;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 6px;
      color: ${v.text};
      font-size: 12px;
      font-family: inherit;
      padding: 7px 10px;
      outline: none;
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    }

    .gralobe-search-input:focus {
      border-color: ${v.accent};
    }

    .gralobe-search-input::placeholder {
      color: ${v.muted};
    }

    .gralobe-search-suggestions {
      margin-top: 4px;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 6px;
      overflow: hidden;
      display: none;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
    }

    .gralobe-search-suggestions.visible {
      display: block;
    }

    .gralobe-search-item {
      padding: 6px 10px;
      font-size: 12px;
      color: ${v.text};
      cursor: pointer;
    }

    .gralobe-search-item:hover,
    .gralobe-search-item.active {
      background: ${v.highlight};
      color: ${v.text};
    }
  `, document.head.appendChild(a);
}
class Na {
  element;
  input;
  suggestionsEl;
  countries = [];
  matches = [];
  activeIndex = -1;
  onSelect;
  blurTimeout;
  constructor(e, t) {
    za(), this.onSelect = t, getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-search", this.element.innerHTML = `
      <input class="gralobe-search-input" type="text" placeholder="Search country…" aria-label="Search country" role="combobox" aria-autocomplete="list" aria-expanded="false" autocomplete="off" />
      <div class="gralobe-search-suggestions" role="listbox" aria-label="Countries"></div>
    `, this.input = this.element.querySelector(".gralobe-search-input"), this.suggestionsEl = this.element.querySelector(".gralobe-search-suggestions"), this.suggestionsEl.id = `gralobe-search-${Ra++}`, this.input.setAttribute("aria-controls", this.suggestionsEl.id), this.input.addEventListener("input", () => this.updateSuggestions()), this.input.addEventListener("keydown", (r) => this.handleKeydown(r)), this.input.addEventListener("blur", () => {
      this.blurTimeout = setTimeout(() => this.hideSuggestions(), 150);
    }), this.input.addEventListener("focus", () => {
      clearTimeout(this.blurTimeout), this.updateSuggestions();
    }), e.appendChild(this.element);
  }
  /** The full set of countries this search box can jump to. */
  setCountries(e) {
    this.countries = e.map((t) => ({ ...t })), this.hideSuggestions(), document.activeElement === this.input && this.updateSuggestions();
  }
  updateSuggestions() {
    const e = this.input.value.trim().toLowerCase();
    if (!e) {
      this.hideSuggestions();
      return;
    }
    if (this.matches = this.countries.filter((t) => t.name.toLowerCase().includes(e)).sort((t, i) => t.name.toLowerCase().indexOf(e) - i.name.toLowerCase().indexOf(e)).slice(0, 6), this.activeIndex = -1, this.matches.length === 0) {
      this.hideSuggestions();
      return;
    }
    this.suggestionsEl.replaceChildren(), this.input.removeAttribute("aria-activedescendant"), this.matches.forEach((t, i) => {
      const r = document.createElement("div");
      r.className = "gralobe-search-item", r.id = `${this.suggestionsEl.id}-${i}`, r.setAttribute("role", "option"), r.setAttribute("aria-selected", "false"), r.textContent = t.name, r.addEventListener("mousedown", (n) => {
        n.preventDefault();
      }), r.addEventListener("click", () => {
        this.selectMatch(i);
      }), this.suggestionsEl.appendChild(r);
    }), this.suggestionsEl.classList.add("visible"), this.input.setAttribute("aria-expanded", "true");
  }
  handleKeydown(e) {
    if (!e.isComposing) {
      if (e.key === "Escape") {
        e.preventDefault(), this.hideSuggestions();
        return;
      }
      if (!this.matches.length && (e.key === "ArrowDown" || e.key === "ArrowUp") && this.updateSuggestions(), !this.matches.length) {
        e.key === "Enter" && (e.preventDefault(), this.tryDirectMatch());
        return;
      }
      e.key === "ArrowDown" ? (e.preventDefault(), this.activeIndex = Math.min(this.activeIndex + 1, this.matches.length - 1), this.highlightActive()) : e.key === "ArrowUp" ? (e.preventDefault(), this.activeIndex = Math.max(this.activeIndex - 1, 0), this.highlightActive()) : e.key === "Enter" && (e.preventDefault(), this.selectMatch(this.activeIndex >= 0 ? this.activeIndex : 0));
    }
  }
  highlightActive() {
    this.suggestionsEl.querySelectorAll(".gralobe-search-item").forEach((e, t) => {
      e.classList.toggle("active", t === this.activeIndex), e.setAttribute("aria-selected", String(t === this.activeIndex)), t === this.activeIndex && this.input.setAttribute("aria-activedescendant", e.id);
    });
  }
  tryDirectMatch() {
    const e = this.input.value.trim().toLowerCase();
    if (!e) return;
    const t = this.countries.find((i) => i.name.toLowerCase() === e);
    t && (this.hideSuggestions(), this.onSelect(t.id));
  }
  selectMatch(e) {
    const t = this.matches[e];
    t && (this.input.value = t.name, this.hideSuggestions(), this.onSelect(t.id));
  }
  hideSuggestions() {
    this.matches = [], this.activeIndex = -1, this.suggestionsEl.classList.remove("visible"), this.suggestionsEl.replaceChildren(), this.input.setAttribute("aria-expanded", "false"), this.input.removeAttribute("aria-activedescendant");
  }
  dispose() {
    clearTimeout(this.blurTimeout), this.element.remove();
  }
}
let Vr = !1;
function qn() {
  if (Vr) return;
  Vr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-toolbar", "true"), a.textContent = `
    [data-gralobe-expanded] {
      position: fixed !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100dvh !important;
      z-index: 2147483647;
    }
    body:has([data-gralobe-expanded]) { overflow: hidden; }

    .gralobe-toolbar {
      position: absolute;
      bottom: 12px;
      right: 12px;
      display: flex;
      gap: 8px;
      z-index: 50;
      pointer-events: auto;
    }

    .gralobe-toolbar-btn {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      background: ${v.panel};
      border: 1px solid ${v.line};
      color: ${v.text};
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 16px;
      padding: 0;
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      position: relative; /* Anchor for pseudo-elements */
      overflow: visible;
    }

    .gralobe-toolbar-btn:hover {
      background: ${v.land};
      border-color: ${v.accent};
      color: ${v.text};
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .gralobe-toolbar-btn:active {
      transform: translateY(0);
    }

    .gralobe-toolbar-btn svg {
      width: 18px;
      height: 18px;
    }

    /* Shortcut Badge */
    .gralobe-toolbar-btn[data-shortcut]::after {
      content: attr(data-shortcut);
      position: absolute;
      bottom: -4px;
      right: -2px;
      font-size: 9px;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.4);
      opacity: 0;
      transition: opacity 0.2s ease;
      pointer-events: none;
      text-shadow: 0 1px 2px rgba(0,0,0,0.8);
    }

    .gralobe-toolbar-btn.show-shortcut::after {
      opacity: 1;
    }
  `, document.head.appendChild(a);
}
function Ua(a) {
  return document.fullscreenElement === a || a.hasAttribute("data-gralobe-expanded");
}
async function Ba(a) {
  if (a.hasAttribute("data-gralobe-expanded"))
    a.removeAttribute("data-gralobe-expanded");
  else if (document.fullscreenElement === a)
    await document.exitFullscreen();
  else {
    if (document.fullscreenEnabled)
      try {
        await a.requestFullscreen();
        return;
      } catch {
      }
    qn(), a.setAttribute("data-gralobe-expanded", "");
  }
}
class Mt {
  element;
  parentContainer;
  projectionBtn;
  fsBtn;
  shortcutsEnabled = !1;
  fullscreen = !1;
  isGlobeView = !0;
  // Track current view state
  // SVG icons for projection button
  static GLOBE_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  `;
  static MAP_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
      <line x1="8" y1="2" x2="8" y2="18"></line>
      <line x1="16" y1="6" x2="16" y2="22"></line>
    </svg>
  `;
  constructor(e, t) {
    if (qn(), this.parentContainer = e, this.element = document.createElement("div"), this.element.className = "gralobe-toolbar", this.element.setAttribute("role", "group"), this.element.setAttribute("aria-label", "Map controls"), this.projectionBtn = document.createElement("button"), this.projectionBtn.type = "button", this.projectionBtn.className = "gralobe-toolbar-btn", this.projectionBtn.title = "Toggle Projection (G)", this.projectionBtn.setAttribute("data-shortcut", "G"), this.projectionBtn.innerHTML = Mt.MAP_ICON, this.projectionBtn.onclick = (r) => {
      r.stopPropagation(), t.onToggleProjection();
    }, this.fsBtn = document.createElement("button"), this.fsBtn.type = "button", this.fsBtn.className = "gralobe-toolbar-btn", this.fsBtn.setAttribute("data-shortcut", "F"), this.updateFullscreenIcon(!1), this.fsBtn.onclick = (r) => {
      r.stopPropagation(), t.onToggleFullscreen();
    }, t.onShowChart) {
      const r = document.createElement("button");
      r.type = "button", r.className = "gralobe-toolbar-btn", r.title = "Compare countries in a chart", r.setAttribute("data-testid", "toolbar-chart"), r.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="21" x2="21" y2="21"></line>
          <rect x="5" y="11" width="3.5" height="8"></rect>
          <rect x="10.25" y="6" width="3.5" height="13"></rect>
          <rect x="15.5" y="14" width="3.5" height="5"></rect>
        </svg>
      `, r.onclick = (n) => {
        n.stopPropagation(), t.onShowChart?.();
      }, this.element.appendChild(r);
    }
    if (this.element.appendChild(this.projectionBtn), this.element.appendChild(this.fsBtn), t.onShowHelp) {
      const r = document.createElement("button");
      r.type = "button", r.className = "gralobe-toolbar-btn", r.title = "Help / Manual", r.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      `, r.onclick = (n) => {
        n.stopPropagation(), t.onShowHelp?.();
      }, this.element.appendChild(r);
    }
    getComputedStyle(e).position === "static" && (e.style.position = "relative"), e.appendChild(this.element);
  }
  /**
   * Update the projection button icon based on current view state
   * @param isGlobe - true if currently in globe view, false if flat
   */
  updateProjectionIcon(e) {
    this.isGlobeView = e, e ? (this.projectionBtn.innerHTML = Mt.MAP_ICON, this.projectionBtn.title = `View as Flat Map${this.shortcutsEnabled ? " (G)" : ""}`) : (this.projectionBtn.innerHTML = Mt.GLOBE_ICON, this.projectionBtn.title = `View as Globe${this.shortcutsEnabled ? " (G)" : ""}`), this.projectionBtn.setAttribute("aria-label", this.projectionBtn.title);
  }
  updateFullscreenIcon(e) {
    this.fullscreen = e, this.fsBtn.title = `${e ? "Exit" : "Enter"} Fullscreen${this.shortcutsEnabled ? " (F)" : ""}`, this.fsBtn.setAttribute("aria-label", this.fsBtn.title);
    const t = e ? "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6" : "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5";
    this.fsBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${t}"/></svg>`;
  }
  /**
   * Enable or disable shortcut indicators
   */
  setShortcutsEnabled(e) {
    this.shortcutsEnabled = e, e ? (this.projectionBtn.classList.add("show-shortcut"), this.fsBtn.classList.add("show-shortcut")) : (this.projectionBtn.classList.remove("show-shortcut"), this.fsBtn.classList.remove("show-shortcut")), this.updateProjectionIcon(this.isGlobeView), this.updateFullscreenIcon(this.fullscreen);
    for (const t of [this.projectionBtn, this.fsBtn])
      e ? t.setAttribute("aria-keyshortcuts", t.dataset.shortcut) : t.removeAttribute("aria-keyshortcuts");
  }
  /** Hide/show the whole toolbar (used while the chart overlay is open). */
  setVisible(e) {
    this.element.style.display = e ? "" : "none";
  }
  dispose() {
    this.element.remove();
  }
}
let Hr = !1;
function Ga() {
  if (Hr) return;
  Hr = !0;
  const a = document.createElement("style");
  a.setAttribute("data-gralobe-watchlist", "true"), a.textContent = `
    .gralobe-watchlist {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 55;
      display: flex;
      gap: 6px;
      max-width: calc(100% - 24px);
      overflow-x: auto;
      padding-bottom: 2px;
    }

    .gralobe-watchlist-chip {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 6px;
      background: ${v.panel};
      border: 1px solid ${v.line};
      border-radius: 999px;
      padding: 5px 6px 5px 12px;
      font-family: ${Y};
      font-size: 11.5px;
      color: ${v.text};
      cursor: pointer;
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      white-space: nowrap;
    }

    .gralobe-watchlist-chip:hover {
      border-color: ${v.accent};
    }

    .gralobe-watchlist-select {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 0;
      padding: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      white-space: nowrap;
    }

    .gralobe-watchlist-select:focus-visible,
    .gralobe-watchlist-unpin:focus-visible {
      outline: 2px solid ${v.accent};
      outline-offset: 3px;
    }

    .gralobe-watchlist-name {
      font-weight: 600;
      color: ${v.text};
    }

    .gralobe-watchlist-value {
      color: ${v.muted};
      font-variant-numeric: tabular-nums;
    }

    .gralobe-watchlist-unpin {
      background: rgba(255, 255, 255, 0.08);
      border: none;
      border-radius: 50%;
      width: 16px;
      height: 16px;
      color: ${v.muted};
      font-size: 12px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }

    .gralobe-watchlist-unpin:hover {
      background: rgba(255, 100, 100, 0.3);
      color: ${v.text};
    }
  `, document.head.appendChild(a);
}
class Va {
  element;
  parentContainer;
  onSelect;
  onUnpin;
  resizeObserver;
  mutationObserver;
  bottomControls = [];
  constructor(e, t, i) {
    Ga(), this.parentContainer = e, this.onSelect = t, this.onUnpin = i, getComputedStyle(e).position === "static" && (e.style.position = "relative"), this.element = document.createElement("div"), this.element.className = "gralobe-watchlist", this.element.setAttribute("role", "group"), this.element.setAttribute("aria-label", "Pinned countries"), e.appendChild(this.element), this.resizeObserver = new ResizeObserver(() => this.updateDock()), this.resizeObserver.observe(e), this.mutationObserver = new MutationObserver((n) => {
      n.some((o) => o.type === "childList") && this.observeBottomControls(), this.updateDock();
    }), this.observeBottomControls(), this.updateDock();
  }
  /** Controls can be created after this strip, or replaced by an embedding app. */
  observeBottomControls() {
    for (const e of this.bottomControls) this.resizeObserver.unobserve(e);
    this.bottomControls = Array.from(this.parentContainer.children).filter(
      (e) => e instanceof HTMLElement && e.matches(".gralobe-legend, .gralobe-toolbar")
    ), this.mutationObserver.disconnect(), this.mutationObserver.observe(this.parentContainer, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "style"]
    });
    for (const e of this.bottomControls)
      this.resizeObserver.observe(e), this.mutationObserver.observe(e, {
        attributes: !0,
        attributeFilter: ["class", "style"]
      });
  }
  /** Keep the entire scrollable row above the actual bottom controls. */
  updateDock() {
    let e = 12;
    for (const t of this.bottomControls) {
      const i = getComputedStyle(t);
      i.display === "none" || i.visibility === "hidden" || t.matches(".gralobe-legend") && !t.classList.contains("visible") || (e = Math.max(e, this.parentContainer.clientHeight - t.offsetTop + 8));
    }
    this.element.style.bottom = `${e}px`;
  }
  update(e, t) {
    const i = this.element.contains(document.activeElement) ? document.activeElement : null, r = document.createDocumentFragment();
    for (const n of e) {
      const o = document.createElement("div");
      o.className = "gralobe-watchlist-chip", o.dataset.id = n.id;
      const s = document.createElement("button");
      s.type = "button", s.className = "gralobe-watchlist-select", s.dataset.id = n.id, s.dataset.action = "select", s.setAttribute("aria-label", `Show ${n.name}`), s.addEventListener("click", () => this.onSelect(n.id));
      const l = document.createElement("span");
      l.className = "gralobe-watchlist-name", l.textContent = n.name;
      const h = document.createElement("span");
      h.className = "gralobe-watchlist-value", h.textContent = n.value !== void 0 && Number.isFinite(n.value) ? t(n.value) : "—", s.append(l, h);
      const c = document.createElement("button");
      c.type = "button", c.className = "gralobe-watchlist-unpin", c.dataset.id = n.id, c.dataset.action = "unpin", c.setAttribute("aria-label", `Unpin ${n.name}`), c.textContent = "×", c.addEventListener("click", () => this.onUnpin(n.id)), o.append(s, c), r.appendChild(o);
    }
    if (this.element.replaceChildren(r), this.updateDock(), i) {
      const n = Array.from(this.element.querySelectorAll("button"));
      (n.find(
        (s) => s.dataset.id === i.dataset.id && s.dataset.action === i.dataset.action
      ) ?? n[0])?.focus();
    }
  }
  dispose() {
    this.resizeObserver.disconnect(), this.mutationObserver.disconnect(), this.bottomControls = [], this.element.remove();
  }
}
const st = {
  lifeExpectancy: {
    id: "lifeExpectancy",
    name: "Life Expectancy",
    unit: "years",
    description: "Average life expectancy at birth",
    colorScale: ["#feedde", "#fdbe85", "#d94701"],
    domain: [55, 85],
    format: (a) => `${a.toFixed(1)} years`
  },
  humanDevIndex: {
    id: "humanDevIndex",
    name: "Human Development Index",
    unit: "",
    description: "UN composite index of life expectancy, education, and income",
    colorScale: ["#fee5d9", "#fcae91", "#cb181d"],
    domain: [0.4, 1],
    format: (a) => a.toFixed(3)
  },
  gdpPerCapita: {
    id: "gdpPerCapita",
    name: "GDP per Capita (PPP)",
    unit: "$",
    description: "Purchasing power parity adjusted GDP per person",
    colorScale: ["#edf8e9", "#74c476", "#006d2c"],
    domain: [1e3, 8e4],
    format: (a) => `$${(a / 1e3).toFixed(1)}k`
  },
  co2Emissions: {
    id: "co2Emissions",
    name: "CO₂ Emissions",
    unit: "t/capita",
    description: "Carbon dioxide emissions per capita",
    colorScale: ["#f7fbff", "#6baed6", "#08306b"],
    domain: [0, 20],
    format: (a) => `${a.toFixed(1)}t`
  },
  renewableEnergy: {
    id: "renewableEnergy",
    name: "Renewable Energy",
    unit: "%",
    description: "Share of renewable energy in total energy consumption",
    colorScale: ["#f7fcf5", "#74c476", "#00441b"],
    domain: [0, 100],
    format: (a) => `${a.toFixed(0)}%`
  },
  internetUsers: {
    id: "internetUsers",
    name: "Internet Penetration",
    unit: "%",
    description: "Percentage of population using the internet",
    colorScale: ["#f2f0f7", "#9e9ac8", "#54278f"],
    domain: [0, 100],
    format: (a) => `${a.toFixed(0)}%`
  },
  urbanPopulation: {
    id: "urbanPopulation",
    name: "Urbanization",
    unit: "%",
    description: "Percentage of population living in urban areas",
    colorScale: ["#fff5eb", "#fd8d3c", "#7f2704"],
    domain: [15, 100],
    format: (a) => `${a.toFixed(0)}%`
  },
  healthExpenditure: {
    id: "healthExpenditure",
    name: "Health Spending",
    unit: "% GDP",
    description: "Total health expenditure as percentage of GDP",
    colorScale: ["#fff5f0", "#fb6a4a", "#99000d"],
    domain: [2, 18],
    format: (a) => `${a.toFixed(1)}%`
  },
  forestArea: {
    id: "forestArea",
    name: "Forest Coverage",
    unit: "%",
    description: "Forest area as percentage of total land area",
    colorScale: ["#f7fcf5", "#41ab5d", "#00441b"],
    domain: [0, 75],
    format: (a) => `${a.toFixed(0)}%`
  },
  population: {
    id: "population",
    name: "Population",
    unit: "millions",
    description: "Total population",
    colorScale: ["#fff7bc", "#fec44f", "#d95f0e"],
    domain: [1, 1500],
    format: (a) => `${a.toFixed(0)}M`
  },
  accessElectricity: {
    id: "accessElectricity",
    name: "Electricity Access",
    unit: "%",
    description: "Percentage of population with access to electricity",
    colorScale: ["#ffeda0", "#feb24c", "#f03b20"],
    domain: [20, 100],
    format: (a) => `${a.toFixed(0)}%`
  },
  educationExpenditure: {
    id: "educationExpenditure",
    name: "Education Spending",
    unit: "% GDP",
    description: "Government expenditure on education as percentage of GDP",
    colorScale: ["#edf8fb", "#7bccc4", "#0868ac"],
    domain: [1, 10],
    format: (a) => `${a.toFixed(1)}%`
  }
};
st.lifeExpectancy;
const Fi = {
  satellite: {
    type: "url",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg"
  },
  natural: {
    type: "url",
    url: "https://unpkg.com/three-globe@2.45.0/example/img/earth-blue-marble.jpg"
  },
  dark: {
    type: "url",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_lights_2048.png"
  },
  light: {
    type: "url",
    url: "https://raw.githubusercontent.com/turban/webgl-earth/master/images/2_no_clouds_4k.jpg"
  },
  night: {
    type: "url",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_lights_2048.png"
  },
  topographic: {
    type: "url",
    url: "https://unpkg.com/three-globe@2.45.0/example/img/earth-topology.png"
  },
  day: {
    type: "url",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_day_4096.jpg"
  },
  bathymetry: {
    type: "url",
    url: "https://unpkg.com/three-globe@2.45.0/example/img/earth-water.png"
  },
  atlas: {
    type: "svg",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5e/BlankMap-World-Sovereign_Nations.svg",
    width: 8192,
    height: 4096
  }
}, Ha = Object.keys(Fi), ja = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_urban_areas.geojson";
class J {
  static urbanFeatures = null;
  static isLoading = !1;
  static loadPromise = null;
  /**
   * Load the base urban areas topology
   */
  static async loadBaseTopology() {
    return J.urbanFeatures ? J.urbanFeatures : (J.loadPromise || (J.isLoading = !0, J.loadPromise = (async () => {
      try {
        const e = await fetch(ja);
        if (!e.ok) throw new Error("Failed to load urban areas");
        const t = await e.json();
        return J.urbanFeatures = t.features, J.urbanFeatures || [];
      } catch (e) {
        return console.error("UrbanMapper load error:", e), [];
      } finally {
        J.isLoading = !1;
      }
    })()), J.loadPromise);
  }
  /**
   * Generate a synthetic circular polygon (approximate) for a point
   * @param lat Latitude
   * @param lon Longitude
   * @param radiusKm Radius in km (default 5km)
   */
  static generateSyntheticBoundary(e, t, i = 85) {
    const n = [], s = i / 6371 * (180 / Math.PI), l = s / Math.cos(e * Math.PI / 180);
    for (let h = 0; h <= 16; h++) {
      const c = h / 16 * 2 * Math.PI, d = e + s * Math.sin(c), u = t + l * Math.cos(c);
      n.push([u, d]);
    }
    return {
      type: "Feature",
      id: `synthetic_${e.toFixed(4)}_${t.toFixed(4)}_${i}`,
      properties: {
        name: "Unknown City",
        featurecla: "Synthetic Urban Area"
      },
      geometry: {
        type: "Polygon",
        coordinates: [n]
      }
    };
  }
  /**
   * Map points to urban areas or generate synthetic ones
   */
  static async mapPointsToTopology(e, t = 85, i = !1) {
    console.log(
      "UrbanMapper.mapPointsToTopology called with radius:",
      t,
      "forceSynthetic:",
      i
    );
    const r = i ? [] : await J.loadBaseTopology(), n = [], o = {}, s = /* @__PURE__ */ new Set();
    for (const l of e) {
      let h = null;
      if (!i) {
        for (const c of r)
          if (J.isPointInFeature(l, c)) {
            h = c;
            break;
          }
      }
      if (h) {
        const c = h.properties.name_conve || h.properties.name || `ua_${Math.random()}`, d = s.has(c) ? null : JSON.parse(JSON.stringify(h));
        d && (d.id = c, l.name ? d.properties.name = l.name : d.properties.name || (d.properties.name = c), n.push(d), s.add(c)), o[c] = (o[c] || 0) + l.value;
      } else {
        const c = J.generateSyntheticBoundary(l.lat, l.lon, t);
        l.id && (c.id = l.id), l.name && (c.properties.name = l.name), n.push(c), o[c.id] = l.value;
      }
    }
    return {
      features: n,
      statistics: o
    };
  }
  // Minimal Ray-Casting algorithm for Polygon/MultiPolygon
  static isPointInFeature(e, t) {
    const { lat: i, lon: r } = e, n = t.geometry;
    if (!n) return !1;
    const o = n.coordinates;
    if (n.type === "Polygon")
      return J.pointInPolygon([r, i], o);
    if (n.type === "MultiPolygon") {
      for (const s of o)
        if (J.pointInPolygon([r, i], s)) return !0;
    }
    return !1;
  }
  static pointInPolygon(e, t) {
    const i = e[0], r = e[1];
    let n = !1;
    const o = t[0];
    for (let s = 0, l = o.length - 1; s < o.length; l = s++) {
      const h = o[s][0], c = o[s][1], d = o[l][0], u = o[l][1];
      c > r != u > r && i < (d - h) * (r - c) / (u - c) + h && (n = !n);
    }
    return n;
  }
}
const Yt = {
  texture: "satellite",
  labels: "data",
  statistic: "lifeExpectancy",
  autoRotate: !1,
  pauseOffscreen: !1,
  idleFrameRate: 0,
  initialView: "globe",
  initialGlobeZoom: 1,
  showControls: !1,
  showDebug: !1,
  showToolbar: !0,
  showLegend: !0,
  showTrend: !1,
  showHelp: !0,
  showSearch: !1,
  showWatchlist: !1,
  effects: {
    atmosphereIntensity: 0,
    atmosphere: !1,
    clouds: !1,
    cloudSpeed: 1,
    cloudOpacity: 0.6,
    starTwinkle: !0,
    aurora: !1,
    cityLights: !1,
    oceanSpecular: !1,
    gridLines: !1,
    gridOpacity: 0.5,
    hologramMode: !1,
    vintageMode: !1,
    thermalMode: !1,
    blueprintMode: !1,
    glowPulse: !1
  },
  hover: {
    enabled: !0,
    minZoom: 0,
    showValue: !0
  },
  extrudeHeight: !1,
  pointRadius: 140,
  enableShortcuts: !0
};
class Xa {
  container;
  config;
  // Three.js core
  scene;
  camera;
  renderer;
  controls;
  // Globe components
  globe = null;
  material = null;
  atmosphere = null;
  stars = null;
  // Helper components
  categoryGUIs = [];
  choropleth = null;
  legend = null;
  exporter = null;
  countryLabels = null;
  markerLayer = null;
  toolbar = null;
  dataGrid = null;
  countryProfile = null;
  chartPanel = null;
  /**
   * Palette slot per country id. Colour follows the *entity*, so unchecking one
   * country in the chart never repaints the others; a freed slot is reused by
   * the next country selected.
   */
  chartColorSlots = /* @__PURE__ */ new Map();
  chartSelection = [];
  trendPanel = null;
  helpManual = null;
  searchBar = null;
  watchlistStrip = null;
  pinnedCountries = /* @__PURE__ */ new Set();
  textureLoader = new T.TextureLoader();
  dataTexture = null;
  // State
  morph = 0;
  currentStatistic = null;
  /** Definition behind the values currently painted (built-in or custom). */
  currentDefinition = null;
  currentValues = null;
  currentPreviousValues = null;
  animationId = null;
  nextIdleFrame = 0;
  lastDrawnMorph = -1;
  lastDrawnOpacity = -1;
  invalidateFrame = () => {
    this.nextIdleFrame = 0;
  };
  isDestroyed = !1;
  urbanPoints = null;
  resizeObserver = null;
  visibilityObserver = null;
  // Timeline / time-lapse state
  timelineData = null;
  timelineSeriesOptions = null;
  timelineSteps = [];
  timelineIndex = 0;
  timelinePlaying = !1;
  timelineConfig = {
    fps: 1,
    loop: !0,
    interpolate: !0,
    transitionMs: 850
  };
  timelineTween = null;
  timelineStepHandle = null;
  // "Data" GUI panel controls (Metric + Year), built lazily in createGUI()
  statsGUIFolder = null;
  metricState = { stat: "" };
  metricCtrl = null;
  yearState = { year: "" };
  yearCtrl = null;
  lastContainerWidth = 0;
  lastContainerHeight = 0;
  // Hover state
  hoverTooltip = null;
  currentHoveredFeature = null;
  /** Feature id currently zoomed into via double-click, or null when at the default view. */
  zoomedFeatureId = null;
  lastHoverTime = 0;
  HOVER_THROTTLE_MS = 16;
  // ~60fps
  /** Promise that resolves when fully initialized */
  ready;
  resolveReady;
  rejectReady;
  /**
   * Create a new GlobeViz instance
   * @param container CSS selector or HTMLElement
   * @param config Configuration options
   */
  constructor(e, t = {}) {
    if (typeof e == "string") {
      const i = document.querySelector(e);
      if (!i) throw new Error(`Container not found: ${e}`);
      this.container = i;
    } else
      this.container = e;
    this.container.classList.add("gralobe-viz-container"), this.textureLoader.setCrossOrigin("anonymous"), this.config = {
      ...Yt,
      ...t,
      showToolbar: t.showToolbar ?? t.showControls ?? Yt.showToolbar,
      effects: { ...Yt.effects, ...t.effects || {} },
      hover: { ...Yt.hover, ...t.hover || {} }
    }, console.log("GlobeViz v5 initialized", this.config.effects), this.ready = new Promise((i, r) => {
      this.resolveReady = i, this.rejectReady = r;
    }), this.init();
  }
  async init() {
    try {
      const e = this.config.width || this.container.clientWidth || 800, t = this.config.height || this.container.clientHeight || 600;
      if (this.scene = new T.Scene(), this.scene.background = new T.Color(v.sky), this.camera = new T.PerspectiveCamera(50, e / t, 0.1, 1e3), this.camera.position.set(0, 0, this.config.initialView === "flat" ? 350 : 150), this.renderer = new T.WebGLRenderer({ antialias: !0 }), this.renderer.setSize(e, t), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.container.appendChild(this.renderer.domElement), this.controls = new Wn(this.camera, this.renderer.domElement), this.controls.addEventListener("change", this.invalidateFrame), this.controls.enableDamping = !0, this.config.initialGlobeFocus && (this.controls.dampingFactor = 0.22), this.controls.minDistance = 2, this.controls.maxDistance = 400, this.choropleth = new ct(
        this.config.topology,
        (r, n) => {
          this.config.onLoadProgress?.(r, n);
        },
        () => {
          this.invalidateFrame(), this.material && this.material.uniforms.uDataTexture.value && (this.material.uniforms.uDataTexture.value.needsUpdate = !0, this.material.uniforms.uDataOverlay.value = 1, this.material.uniforms.uDataOpacity.value === 0 && L.to(this.material.uniforms.uDataOpacity, {
            value: 0.7,
            duration: 1
          }));
        }
      ), this.config.showLegend && (this.legend = new Pa(this.container)), this.config.showTrend && (this.trendPanel = new Ks(
        this.container,
        (r) => this.togglePin(r)
      )), this.config.showSearch && (this.searchBar = new Na(
        this.container,
        (r) => this.focusOnCountry(r)
      ), this.searchBar.setCountries(Ce.map((r) => ({ id: r.id, name: r.name })))), this.config.showWatchlist && (this.watchlistStrip = new Va(
        this.container,
        (r) => this.focusOnCountry(r),
        (r) => this.togglePin(r)
      )), await this.createGlobe(), this.isDestroyed || !this.scene || (this.createStars(), this.config.effects.atmosphere && this.createAtmosphere(), this.countryLabels = new Us(
        this.container,
        D,
        !this.config.topology?.disableNormalization,
        this.config.showToolbar
      ), this.scene.add(this.countryLabels.getGroup()), this.globe && this.countryLabels.setGlobe(this.globe), this.countryLabels.setCamera(this.camera), this.countryLabels.setStyle(this.config.labels), this.exporter = new ga(this.renderer, this.scene, this.camera), this.legend && this.exporter.setLegendElement(this.legend.getElement()), this.countryLabels && this.exporter.setCountryLabels(this.countryLabels), (this.config.showControls || this.config.showDebug) && this.createGUI(), this.setupInteraction(), await this.choropleth.waitForLoad(), this.isDestroyed)) return;
      const i = this.choropleth.getFeatureLabels();
      i.length > 0 && this.addCustomLabels(i), this.setStatistic(this.config.statistic), this.morph = this.config.initialView === "globe" ? 1 : 0, this.material && (this.material.uniforms.uMorph.value = this.morph), this.countryLabels?.setMorph(this.morph), this.config.initialView === "globe" && this.config.initialGlobeFocus && this.focusRegion(0), window.addEventListener("resize", this.handleResize), this.resizeObserver = new ResizeObserver((r) => {
        if (!this.isDestroyed)
          for (const n of r) {
            const { width: o, height: s } = n.contentRect;
            (o !== this.lastContainerWidth || s !== this.lastContainerHeight) && (this.lastContainerWidth = o, this.lastContainerHeight = s, this.handleResize());
          }
      }), this.resizeObserver.observe(this.container), document.addEventListener("fullscreenchange", this.handleFullscreenChange), this.renderer.domElement.tabIndex = 0, this.renderer.domElement.style.outline = "none", this.renderer.domElement.addEventListener("mousedown", () => {
        this.renderer.domElement.focus();
      }), this.renderer.domElement.addEventListener("keydown", this.handleKeydown), this.animate(), this.config.pauseOffscreen && typeof IntersectionObserver < "u" && (this.visibilityObserver = new IntersectionObserver((r) => {
        this.isDestroyed || (r[r.length - 1].isIntersecting ? this.animationId === null && (this.invalidateFrame(), this.animate()) : this.animationId !== null && (cancelAnimationFrame(this.animationId), this.animationId = null));
      }), this.visibilityObserver.observe(this.container)), this.config.showToolbar && (this.toolbar = new Mt(this.container, {
        onShowData: () => {
          const n = (this.currentStatistic ? this.getStatisticMetadata(this.currentStatistic) : null)?.definition.name || "Current Data";
          this.dataGrid?.show(n, this.getCurrentData());
        },
        onToggleFullscreen: () => this.toggleFullscreen(),
        onToggleProjection: () => this.toggleProjection(),
        onShowChart: this.config.statistic ? () => this.showChart() : void 0,
        onShowHelp: this.config.showHelp ? () => this.helpManual?.show() : void 0
      }), this.dataGrid = new Js(this.container), this.config.showHelp && (this.helpManual = new Ca(this.container)), this.toolbar.updateProjectionIcon(this.config.initialView === "globe"), this.toolbar.setShortcutsEnabled(!!this.config.enableShortcuts)), this.lastContainerWidth = this.container.clientWidth, this.lastContainerHeight = this.container.clientHeight, this.handleResize(), this.resolveReady();
    } catch (e) {
      console.error("GlobeViz init failed:", e), this.rejectReady(e);
    }
  }
  // ... (existing code)
  handleKeydown = (e) => {
    this.isDestroyed || document.activeElement === this.renderer.domElement && (!this.config.enableShortcuts || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.isComposing || ((e.key === "g" || e.key === "G") && this.toggleProjection(), (e.key === "f" || e.key === "F") && this.toggleFullscreen()));
  };
  async createGlobe() {
    const e = this.loadTextureSource(Fi[this.config.texture]), t = new Promise(
      (o, s) => setTimeout(() => s(new Error("Texture load timed out after 10s")), 1e4)
    ), i = await Promise.race([e, t]);
    if (this.isDestroyed || !this.renderer) return;
    i.anisotropy = this.renderer.capabilities.getMaxAnisotropy(), i.minFilter = T.LinearMipmapLinearFilter, i.magFilter = T.LinearFilter;
    const r = document.createElement("canvas");
    r.width = 2048, r.height = 1024, this.dataTexture = new T.CanvasTexture(r);
    const n = new T.PlaneGeometry(
      Math.PI * 2 * D,
      Math.PI * D,
      256,
      128
    );
    this.material = new T.ShaderMaterial({
      vertexShader: Ta,
      fragmentShader: Ma,
      uniforms: {
        // Core uniforms
        uMorph: { value: 0 },
        uTime: { value: 0 },
        uParchment: { value: 0 },
        uExtremeParchment: { value: 0 },
        uTransitionEffect: { value: 0 },
        uTexture: { value: i },
        uDataTexture: { value: this.dataTexture },
        uCloudTexture: { value: null },
        uNightTexture: { value: null },
        uDataOpacity: {
          value: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.7 : 0
        },
        uDataOverlay: { value: 0 },
        uExtrudeHeight: { value: this.config.extrudeHeight ? 1 : 0 },
        uSunDir: { value: new T.Vector3(1, 0.5, 1).normalize() },
        // Effect uniforms
        uClouds: { value: this.config.effects.clouds ? 1 : 0 },
        uCloudSpeed: { value: this.config.effects.cloudSpeed || 1 },
        uCloudOpacity: { value: this.config.effects.cloudOpacity || 0.6 },
        uAtmosphereIntensity: {
          value: this.config.effects.atmosphereIntensity || 0
        },
        uAurora: { value: this.config.effects.aurora ? 1 : 0 },
        uAuroraIntensity: { value: 1 },
        uCityLights: { value: this.config.effects.cityLights ? 1 : 0 },
        uCityLightsIntensity: { value: 1 },
        uOceanSpecular: { value: this.config.effects.oceanSpecular ? 1 : 0 },
        uSpecularIntensity: { value: 1 },
        uSunGlow: { value: 0 },
        uGridLines: { value: this.config.effects.gridLines ? 1 : 0 },
        uGridOpacity: { value: this.config.effects.gridOpacity || 0.5 },
        uScanEffect: { value: 0 },
        uScanSpeed: { value: 1 },
        uHologram: { value: this.config.effects.hologramMode ? 1 : 0 },
        uHologramColor: { value: new T.Color(65535) },
        uVintage: { value: this.config.effects.vintageMode ? 1 : 0 },
        uThermal: { value: this.config.effects.thermalMode ? 1 : 0 },
        uBlueprint: { value: this.config.effects.blueprintMode ? 1 : 0 },
        uGlowPulse: { value: this.config.effects.glowPulse ? 1 : 0 },
        uGlowColor: { value: new T.Color(4491519) }
      },
      side: T.DoubleSide
    }), this.globe = new T.Mesh(n, this.material), this.markerLayer && this.globe.add(this.markerLayer.getGroup()), this.scene.add(this.globe);
  }
  createAtmosphere() {
    if (this.isDestroyed || !this.scene) return;
    const e = new T.PlaneGeometry(
      Math.PI * 2 * D * 1.15,
      Math.PI * D * 1.15,
      128,
      64
    ), t = new T.ShaderMaterial({
      vertexShader: Aa,
      fragmentShader: ka,
      uniforms: {
        uMorph: { value: 0 },
        uOpacity: { value: 1 }
      },
      side: T.BackSide,
      transparent: !0,
      blending: T.AdditiveBlending,
      depthWrite: !1
    });
    this.atmosphere = new T.Mesh(e, t), this.scene.add(this.atmosphere);
  }
  createStars() {
    if (this.isDestroyed || !this.scene) return;
    const e = 3e3, t = new T.BufferGeometry(), i = new Float32Array(e * 3), r = new Float32Array(e), n = new Float32Array(e);
    for (let s = 0; s < e; s++) {
      const l = 300 + Math.random() * 300, h = Math.random() * Math.PI * 2, c = Math.acos(2 * Math.random() - 1);
      i[s * 3] = l * Math.sin(c) * Math.cos(h), i[s * 3 + 1] = l * Math.sin(c) * Math.sin(h), i[s * 3 + 2] = l * Math.cos(c), r[s] = 0.5 + Math.random() * 1.5, n[s] = Math.random() * Math.PI * 2;
    }
    t.setAttribute("position", new T.BufferAttribute(i, 3)), t.setAttribute("aSize", new T.BufferAttribute(r, 1)), t.setAttribute("aPhase", new T.BufferAttribute(n, 1));
    const o = new T.ShaderMaterial({
      vertexShader: $a,
      fragmentShader: La,
      uniforms: {
        uTime: { value: 0 },
        uTwinkle: { value: this.config.effects.starTwinkle ? 1 : 0 },
        uOpacity: { value: 1 }
      },
      transparent: !0,
      blending: T.AdditiveBlending,
      depthWrite: !1
    });
    this.stars = new T.Points(t, o), this.scene.add(this.stars);
  }
  createGUI() {
    getComputedStyle(this.container).position === "static" && (this.container.style.position = "relative"), console.warn("Creating GUI v6 (Two-Stage Navigation)");
    let t = document.querySelector("style#gralobe-gui-style");
    t || (t = document.createElement("style"), t.id = "gralobe-gui-style", document.head.appendChild(t)), t.textContent = `
        /* Root container helper */
        .gralobe-viz-container {
            position: relative;
        }

        /* 1. Main Toggle Button (Top Right) */
        .gralobe-gui-toggle {
          position: absolute !important;
          top: 12px !important;
          right: 12px !important;
          width: 32px !important;
          height: 32px !important;
          background: ${v.panel} !important;
          border: 1px solid ${v.line} !important;
          border-radius: 6px !important;
          color: ${v.text} !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          z-index: 95 !important;
          backdrop-filter: blur(4px) !important;
          -webkit-backdrop-filter: blur(4px) !important;
          transition: all 0.2s ease !important;
          padding: 0 !important;
        }

        .gralobe-gui-toggle:hover {
          background: ${v.land} !important;
          border-color: ${v.accent} !important;
          color: ${v.text} !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;
        }

        .gralobe-gui-toggle.expanded svg {
          transform: rotate(180deg) !important;
          color: ${v.accent} !important;
        }
        
        .gralobe-gui-toggle svg {
           width: 18px !important;
           height: 18px !important;
           stroke: currentColor !important;
           transition: transform 0.3s ease !important;
        }

        /* 2. Category Toolbar (Vertical Stack beneath Toggle) */
        .gralobe-category-bar {
          position: absolute !important;
          top: 50px !important;
          right: 12px !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 6px !important;
          z-index: 90 !important;
          transition: opacity 0.2s ease, transform 0.2s ease !important;
          pointer-events: none !important;
          opacity: 0 !important;
          transform: translateX(20px) !important;
        }

        .gralobe-category-bar.visible {
          pointer-events: auto !important;
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .gralobe-category-btn {
          background: ${v.panel} !important;
          border: 1px solid ${v.line} !important;
          color: ${v.text} !important;
          padding: 6px 12px !important;
          border-radius: 4px !important;
          font-family: ${Y} !important;
          font-size: 8px !important;
          text-align: right !important;
          cursor: pointer !important;
          backdrop-filter: blur(8px) !important;
          transition: all 0.2s ease !important;
          min-width: 80px !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3) !important;
        }

        .gralobe-category-btn:hover {
          background: ${v.land} !important;
          border-color: ${v.accent} !important;
          color: ${v.text} !important;
          transform: translateX(-2px) !important;
        }

        .gralobe-category-btn.active {
          background: ${v.land} !important;
          border-color: ${v.accent} !important;
          color: ${v.accent} !important;
          font-weight: 600 !important;
        }

        /* 3. Transient Panels (lil-gui instances) */
        .gralobe-viz-container .lil-gui.root {
          position: absolute !important;
          top: 50px !important; /* Align with top of toolbar */
          right: 100px !important; /* To the left of the toolbar */
          width: 160px !important;
          z-index: 70 !important;
          
          --background-color: ${v.panel} !important;
          --text-color: ${v.text} !important;
          --widget-color: ${v.highlight} !important;
          --hover-color: rgba(255, 148, 87, 0.35) !important;
          --focus-color: ${v.accent} !important;
          --number-color: ${v.accent} !important;
          
          border-radius: 6px !important;
          border: 1px solid ${v.line} !important;
          backdrop-filter: blur(12px) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6) !important;
          
          transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
          opacity: 0 !important;
          pointer-events: none !important;
          transform: translateX(10px) !important;
          display: none !important; /* Hide by default */
        }

        .gralobe-viz-container .lil-gui.root.active-panel {
          opacity: 1 !important;
          pointer-events: auto !important;
          transform: translateX(0) !important;
          display: flex !important;
        }

        /* 4. Global Font Overrides */
        .gralobe-viz-container .lil-gui,
        .gralobe-viz-container .lil-gui * {
          font-size: 7px !important;
          font-family: ${Y} !important;
          line-height: 1.2 !important;
        }
        
        /* Hide internal titles - Ultra Aggressive & Global */
        /* Note: We need titles for sub-folders (like Atmosphere, Lighting) to be clickable/accordion */
        .gralobe-viz-container .lil-gui.root > .title {
            display: none !important;
        }
        
        /* But allow nested folders to show their title bars */
        .gralobe-viz-container .lil-gui .lil-folder > .lil-title {
            display: block !important;
            height: 20px !important;
            line-height: 20px !important;
            padding-left: 4px !important;
            font-weight: 600 !important;
            background: rgba(255, 255, 255, 0.05) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
            margin-bottom: 2px !important;
            cursor: pointer !important;
        }
        
        /* Remove root padding/spacing and ensure no gaps */
        .gralobe-viz-container .lil-gui.root {
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
        }

        .gralobe-viz-container .lil-gui.root > .children {
            padding: 2px !important; /* Tiny padding for content */
            margin: 0 !important;
            gap: 1px !important; /* Strict gap control between controllers */
            display: flex !important;
            flex-direction: column !important;
        }

        /* Compact inputs */
        .gralobe-viz-container .lil-gui input[type="checkbox"] {
          width: 8px !important; height: 8px !important; margin-top: 1px !important;
        }
        .gralobe-viz-container .lil-gui input[type="text"],
        .gralobe-viz-container .lil-gui input[type="number"],
        .gralobe-viz-container .lil-gui select {
            height: 14px !important; /* Slightly more room for text */
            font-size: 8px !important; /* Readable but small */
            padding: 0 24px 0 2px !important; /* Larger margin from right controls */
            margin: 0 !important;
            line-height: 14px !important; /* Center text vertically */
            vertical-align: middle !important;
            background-position: right 2px center !important; /* If custom arrow */
            text-indent: 0 !important;
            padding-bottom: 0 !important;
        }
        
        /* Fix the display text overlay for selects */
        .gralobe-viz-container .lil-gui .lil-display {
            height: 14px !important;
            line-height: 14px !important;
            font-size: 8px !important;
            padding: 0 24px 0 4px !important; /* Larger margin from right border */
            display: block !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            border-radius: 2px !important;
            max-width: 100% !important;
        }
        .gralobe-viz-container .lil-gui .controller {
            margin: 1px 0 !important; /* Tighter vertical spacing */
            min-height: 14px !important;
        }
        /* FORCE OVERFLOW VISIBLE FOR TOOLTIPS */
        .gralobe-viz-container .lil-gui .lil-controller,
        .gralobe-viz-container .lil-gui .lil-name {
            overflow: visible !important;
        }

        /* FLEX LAYOUT FOR NAME TO SUPPORT ICON */
        .gralobe-viz-container .lil-gui .lil-name {
            display: flex !important;
            align-items: center !important;
            min-height: 24px !important;
            width: 35% !important; /* Force more space for label */
        }

        /* SLIDER SPACING FIX */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget {
            display: flex !important;
            align-items: center !important;
        }
        
        /* The slider track */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="range"] {
            flex: 1 !important;
            margin-right: 20px !important; /* Force larger gap */
        }

        /* The number input */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="text"],
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="number"] {
            flex: 0 0 35px !important; /* Smaller width for number */
            width: 35px !important;
            font-size: 0.9em !important;
            margin-left: 0 !important;
        }
    `, this.categoryGUIs.forEach((A) => {
      A.destroy();
    }), this.categoryGUIs = [];
    const i = this.container.querySelector(".gralobe-gui-toggle");
    i && i.remove();
    const r = this.container.querySelector(".gralobe-category-bar");
    r && r.remove();
    const n = document.createElement("button");
    n.className = "gralobe-gui-toggle", n.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    `, n.title = "Toggle Toolbar", this.container.appendChild(n);
    const o = document.createElement("div");
    o.className = "gralobe-category-bar", this.container.appendChild(o);
    let s = !1, l = null;
    const h = {}, c = {}, d = () => {
      Object.keys(h).forEach((A) => {
        h[A].domElement.classList.remove("active-panel"), c[A].classList.remove("active");
      }), l = null;
    }, u = (A) => {
      l === A ? d() : (d(), l = A, h[A].domElement.classList.add("active-panel"), c[A].classList.add("active"));
    }, f = (A) => {
      s = A, s ? (o.classList.add("visible"), n.classList.add("expanded")) : (o.classList.remove("visible"), n.classList.remove("expanded"), d());
    };
    n.onclick = (A) => {
      A.stopPropagation(), f(!s);
    }, f(!1);
    const m = (A, ne) => {
      const re = document.createElement("button");
      re.className = "gralobe-category-btn", re.innerText = ne, re.onclick = (Ut) => {
        Ut.stopPropagation(), u(A);
      }, o.appendChild(re), c[A] = re;
      const _e = new Ji({ container: this.container, title: "" });
      this.categoryGUIs.push(_e), _e.domElement.classList.add("root");
      const ir = _e.domElement.querySelector(".title");
      if (ir)
        ir.remove();
      else if (_e.domElement.children.length > 0) {
        const Ut = _e.domElement.children[0];
        Ut.classList.contains("children") || Ut.remove();
      }
      return h[A] = _e, _e;
    }, g = m("texture", "Texture").add(this.config, "texture", Ha).name("Theme").onChange((A) => this.setTexture(A));
    this.addTooltip(
      g,
      "<b>Visual Theme</b><br><br>Change the base texture of the globe. Options include satellite imagery, natural earth, dark mode (lights), and more."
    );
    const y = m("nav", "Navigation"), b = y.add({ toGlobe: () => this.toGlobe() }, "toGlobe").name("→ Globe"), x = y.add({ toFlat: () => this.toFlat() }, "toFlat").name("→ Flat"), w = y.add({ morph: this.morph }, "morph", 0, 1).name("Morph").listen().onChange((A) => this.setMorph(A));
    this.addTooltip(
      b,
      "<b>Switch to Globe View</b><br><br>Smoothly animate to the 3D spherical view."
    ), this.addTooltip(
      x,
      "<b>Switch to Map View</b><br><br>Smoothly flatten the globe into a 2D map projection."
    ), this.addTooltip(
      w,
      "<b>Projection Morph</b><br><br>Manually control the transition between Globe (1) and Flat Map (0)."
    );
    const _ = m("stats", "Data");
    this.statsGUIFolder = _;
    const P = typeof this.config.statistic == "string" ? this.config.statistic : this.config.statistic.definition.id;
    this.metricState.stat = P, this.metricCtrl = _.add(this.metricState, "stat", Object.keys(st)).name("Metric").onChange((A) => this.selectMetric(A)), this.addTooltip(
      this.metricCtrl,
      "<b>Data Metric</b><br><br>Select the statistical dataset to visualize on the globe. Metrics with historical data also reveal a Year dropdown right below."
    ), this.rebuildYearControl();
    const E = m("fx", "Effects"), C = this.config.effects, S = E.addFolder("Atmosphere"), M = S.add(C, "atmosphere").onChange((A) => {
      this.material && (this.material.uniforms.uAtmosphereIntensity.value = A ? 1 : 0);
    }), $ = S.add(C, "clouds").onChange((A) => {
      this.material && (this.material.uniforms.uClouds.value = A ? 1 : 0);
    });
    this.addTooltip(
      M,
      "<b>Atmosphere Glow</b><br><br>Toggle the outer atmospheric glow effect."
    ), this.addTooltip($, "<b>Cloud Layer</b><br><br>Toggle the moving cloud layer."), S.add(C, "cloudSpeed", 0, 5).name("Cloud Speed").onChange((A) => {
      this.material && (this.material.uniforms.uCloudSpeed.value = A);
    }), S.add(C, "cloudOpacity", 0, 1).name("Cloud Opacity").onChange((A) => {
      this.material && (this.material.uniforms.uCloudOpacity.value = A);
    }), S.add(C, "aurora").name("Aurora").onChange((A) => {
      this.material && (this.material.uniforms.uAurora.value = A ? 1 : 0);
    }), S.add(C, "starTwinkle").name("Star Twinkle"), S.close();
    const k = E.addFolder("Lighting");
    k.add(C, "cityLights").name("City Lights").onChange((A) => {
      this.material && (this.material.uniforms.uCityLights.value = A ? 1 : 0);
    }), k.add(C, "oceanSpecular").name("Ocean Specular").onChange((A) => {
      this.material && (this.material.uniforms.uOceanSpecular.value = A ? 1 : 0);
    }), k.close();
    const O = E.addFolder("Grid System");
    O.add(C, "gridLines").name("Enable Grid").onChange((A) => {
      this.material && (this.material.uniforms.uGridLines.value = A ? 1 : 0);
    }), O.add(C, "gridOpacity", 0, 1).name("Opacity").onChange((A) => {
      this.material && (this.material.uniforms.uGridOpacity.value = A);
    }), O.close();
    const I = (A) => {
      A.forEach((ne) => {
        const re = ne.open;
        ne.open = function() {
          return re.apply(this), A.forEach((_e) => {
            _e !== this && _e.close();
          }), this;
        };
      });
    }, R = E.addFolder("Special Modes");
    R.add(C, "hologramMode").name("Hologram").onChange((A) => {
      this.material && (this.material.uniforms.uHologram.value = A ? 1 : 0);
    }), R.add(C, "vintageMode").name("Vintage").onChange((A) => {
      this.material && (this.material.uniforms.uVintage.value = A ? 1 : 0);
    }), R.add(C, "thermalMode").name("Thermal").onChange((A) => {
      this.material && (this.material.uniforms.uThermal.value = A ? 1 : 0);
    }), R.add(C, "blueprintMode").name("Blueprint").onChange((A) => {
      this.material && (this.material.uniforms.uBlueprint.value = A ? 1 : 0);
    }), R.add(C, "glowPulse").name("Glow Pulse").onChange((A) => {
      this.material && (this.material.uniforms.uGlowPulse.value = A ? 1 : 0);
    }), R.close(), I([S, k, O, R]);
    const z = m("settings", "Settings"), N = z.add(this.config, "labels", ["none", "minimal", "all", "data"]).onChange((A) => this.setLabels(A));
    this.addTooltip(
      N,
      "<b>Label Visibility</b><br><br>Control which labels are shown.<br>• <b>none</b>: No labels<br>• <b>minimal</b>: Top 7 major countries<br>• <b>all</b>: All countries<br>• <b>data</b>: Only entities with active data"
    );
    const Q = z.add(this.config, "pointRadius", 50, 500).name("Point Radius").onChange(() => {
      this.urbanPoints ? this.setUrbanData(this.urbanPoints) : this.currentValues && this.currentDefinition && this.paintValues(this.currentValues, this.currentDefinition);
    });
    this.addTooltip(
      Q,
      "<b>Synthetic Geometry Radius</b><br><br>If our data consists of point locations (like cities) without defined 2D borders, we generate synthetic circular boundaries for them.<br><br>This control scales the size (in km) of these generated circles. Larger values make small cities more visible on the global map."
    ), z.add(this.config, "extrudeHeight", 0, 2).name("Extrude").onChange((A) => {
      this.material && (this.material.uniforms.uExtrudeRaw.value = A);
    }), z.add(this.config, "autoRotate").name("Auto Rotate"), z.add({ screenshot: () => this.screenshot({ width: 1920, height: 1080 }) }, "screenshot").name("Screenshot"), z.add(this.config, "enableShortcuts").name("Keyboard Shortcuts").onChange((A) => {
      this.toolbar?.setShortcutsEnabled(A);
    });
    const we = m("hover", "Hover Info"), je = we.add(this.config.hover, "enabled").name("Enable Hover");
    this.addTooltip(
      je,
      "<b>Hover Information</b><br><br>Show a tooltip with feature information when hovering over countries or regions."
    );
    const Ye = we.add(this.config.hover, "minZoom", 0, 1).name("Min Zoom Level").step(0.1);
    this.addTooltip(
      Ye,
      "<b>Minimum Zoom Level</b><br><br>Only show hover information when zoomed in past this level.<br>• <b>0</b>: Always show<br>• <b>1</b>: Only when very close"
    );
    const ke = we.add(this.config.hover, "showValue").name("Show Value");
    this.addTooltip(
      ke,
      "<b>Show Value</b><br><br>Display the data value in the hover tooltip (if available for the current statistic)."
    );
  }
  handleResize = () => {
    if (this.isDestroyed) return;
    const e = this.config.width || this.container.clientWidth, t = this.config.height || this.container.clientHeight;
    this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), this.renderer.setSize(e, t), this.countryLabels?.resize(e, t), this.invalidateFrame();
  };
  handleFullscreenChange = () => {
    this.isDestroyed || (this.toolbar?.updateFullscreenIcon(this.isFullscreen()), setTimeout(() => this.handleResize(), 50));
  };
  animate = () => {
    if (this.isDestroyed) return;
    if (this.animationId = requestAnimationFrame(this.animate), this.config.initialGlobeFocus) {
      this.controls.minDistance = this.morph === 1 ? D + 2 : 2;
      const r = Math.max(2, this.controls.getDistance() - D), n = T.MathUtils.degToRad(this.camera.fov / 2);
      this.controls.rotateSpeed = Math.min(
        1,
        r * Math.tan(n) / (Math.PI * D)
      );
    }
    this.controls.update();
    const e = performance.now(), t = this.config.idleFrameRate;
    if (t > 0) {
      const r = this.material?.uniforms.uDataOpacity.value;
      if (e < this.nextIdleFrame && !this.config.autoRotate && !this.timelinePlaying && !this.markerLayer && this.morph === this.lastDrawnMorph && r === this.lastDrawnOpacity)
        return;
      this.nextIdleFrame = e + 1e3 / t, this.lastDrawnMorph = this.morph, this.lastDrawnOpacity = r;
    }
    const i = e * 1e-3;
    this.material && (this.material.uniforms.uTime.value = i), this.stars && (this.stars.material.uniforms.uTime.value = i), this.config.autoRotate && this.globe && (this.globe.rotation.y += 2e-3 * this.morph), this.countryLabels?.update(), this.markerLayer?.update(i), this.renderer.render(this.scene, this.camera), this.countryLabels?.render(this.scene, this.camera);
  };
  // Public API Implementation
  cancelNavigation() {
    L.killTweensOf(this), L.killTweensOf([this.camera.position, this.camera.up, this.controls.target]), this.globe && L.killTweensOf([this.globe.rotation, this.globe.quaternion]), this.atmosphere && L.killTweensOf(this.atmosphere.rotation);
  }
  toGlobe(e) {
    this.cancelNavigation(), this.zoomedFeatureId = null, this.countryProfile?.hide(), this.controls.enabled = !0, this.controls.enableRotate = !0, this.controls.minAzimuthAngle = -1 / 0, this.controls.maxAzimuthAngle = 1 / 0, this.controls.minPolarAngle = 0, this.controls.maxPolarAngle = Math.PI, this.controls.screenSpacePanning = !1, this.controls.touches.ONE = T.TOUCH.ROTATE, this.controls.mouseButtons = {
      LEFT: T.MOUSE.ROTATE,
      MIDDLE: T.MOUSE.DOLLY,
      RIGHT: T.MOUSE.PAN
    };
    let t = 0;
    const i = this.choropleth?.getBounds();
    if (i) {
      const [r, n, o, s] = i;
      t = -((r + o) / 2) * (Math.PI / 180);
    }
    L.to(this, {
      morph: 1,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        this.material && (this.material.uniforms.uMorph.value = this.morph), this.atmosphere && (this.atmosphere.material.uniforms.uMorph.value = this.morph), this.countryLabels?.setMorph(this.morph), this.markerLayer?.setMorph(this.morph), this.config.onViewChange?.("globe", this.morph);
      },
      onComplete: () => {
        this.isDestroyed || (e ? this.fitCameraToPointGlobe(e, 1.3) : this.config.initialGlobeFocus && this.focusRegion(1.3));
      }
    }), L.to(this.camera.position, {
      x: 0,
      y: 0,
      z: 200,
      duration: 2.5,
      ease: "power2.inOut"
    }), L.to(this.controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        this.controls.update();
      }
    }), this.globe && L.to(this.globe.rotation, {
      y: t,
      x: 0,
      z: 0,
      duration: 2.5,
      ease: "power2.inOut"
    }), this.stars && L.to(this.stars.material.uniforms.uOpacity, {
      value: 1,
      duration: 1
    }), this.atmosphere && L.to(this.atmosphere.material.uniforms.uOpacity, {
      value: 1,
      duration: 1
    }), this.toolbar?.updateProjectionIcon(!0);
  }
  toFlat() {
    this.cancelNavigation(), this.countryProfile?.hide(), this.zoomedFeatureId = null;
    const e = this.choropleth?.getBounds(), t = Math.PI * 2 * D, i = Math.PI * D;
    let r = 0, n = 0, o = t, s = i;
    if (e) {
      const [f, m, p, g] = e, y = f / 180 * (t / 2), b = p / 180 * (t / 2), x = m / 90 * (i / 2), w = g / 90 * (i / 2);
      r = (y + b) / 2, n = (x + w) / 2, o = (b - y) * 1.2, s = (w - x) * 1.2;
    }
    const l = this.camera.fov * Math.PI / 180, h = this.camera.aspect, c = s / 2 / Math.tan(l / 2), d = o / (2 * Math.tan(l / 2) * h), u = Math.max(c, d);
    this.controls.enabled = !1, L.to(this, {
      morph: 0,
      duration: 2,
      ease: "power3.inOut",
      onUpdate: () => {
        this.material && (this.material.uniforms.uMorph.value = this.morph), this.atmosphere && (this.atmosphere.material.uniforms.uMorph.value = this.morph), this.countryLabels?.setMorph(this.morph), this.markerLayer?.setMorph(this.morph), this.config.onViewChange?.("flat", this.morph);
      },
      onComplete: () => {
        this.controls.enabled = !0, this.controls.enableRotate = !1, this.controls.enableZoom = !0, this.controls.enablePan = !0, this.controls.minAzimuthAngle = 0, this.controls.maxAzimuthAngle = 0, this.controls.minPolarAngle = Math.PI / 2, this.controls.maxPolarAngle = Math.PI / 2, this.controls.target.set(r, n, 0), this.controls.update();
      }
    }), this.globe && L.to(this.globe.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2,
      ease: "power3.inOut"
    }), this.atmosphere && L.to(this.atmosphere.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2,
      ease: "power3.inOut"
    }), L.to(this.camera.position, {
      x: r,
      y: n,
      z: u,
      duration: 2,
      ease: "power3.inOut"
    }), L.to(this.controls.target, {
      x: r,
      y: n,
      z: 0,
      duration: 2,
      ease: "power3.inOut"
    }), L.to(this.camera.up, {
      x: 0,
      y: 1,
      z: 0,
      duration: 2,
      ease: "power3.inOut"
    }), this.controls.screenSpacePanning = !0, this.controls.touches.ONE = T.TOUCH.PAN, this.controls.mouseButtons = {
      LEFT: T.MOUSE.PAN,
      MIDDLE: T.MOUSE.DOLLY,
      RIGHT: T.MOUSE.ROTATE
    }, this.stars && L.to(this.stars.material.uniforms.uOpacity, {
      value: 0,
      duration: 1
    }), this.atmosphere && L.to(this.atmosphere.material.uniforms.uOpacity, {
      value: 0,
      duration: 1
    }), this.toolbar?.updateProjectionIcon(!1);
  }
  /**
   * Setup mouse interactions (Click to Zoom, Hover, etc.)
   */
  setupInteraction() {
    const e = new T.Raycaster(), t = new T.Vector2(), i = new T.Plane(new T.Vector3(0, 0, 1), 0), r = new T.Vector3();
    let n = !1;
    const o = new T.Vector2();
    this.createHoverTooltip(), this.renderer.domElement.addEventListener("mousedown", (s) => {
      n = !1, o.set(s.clientX, s.clientY);
    }), this.renderer.domElement.addEventListener("mousemove", (s) => {
      if (Math.hypot(s.clientX - o.x, s.clientY - o.y) > 5 && (n = !0), n && s.buttons) {
        this.hideHoverTooltip();
        return;
      }
      this.config.hover?.enabled && this.handleHover(s, e, t, i, r);
    }), this.renderer.domElement.addEventListener("mouseleave", () => {
      this.hideHoverTooltip();
    }), this.renderer.domElement.addEventListener("click", (s) => {
      if (L.getTweensOf(this).length > 0 || n) return;
      const l = this.renderer.domElement.getBoundingClientRect();
      if (t.x = (s.clientX - l.left) / l.width * 2 - 1, t.y = -((s.clientY - l.top) / l.height) * 2 + 1, this.handleFeatureClick(t, e, i, r), this.morph < 0.1 && (e.setFromCamera(t, this.camera), e.ray.intersectPlane(i, r), r)) {
        const h = Math.PI * D, c = Math.PI * D / 2;
        if (Math.abs(r.x) <= h && Math.abs(r.y) <= c) {
          this.cancelNavigation();
          const d = 50;
          L.to(this.controls.target, {
            x: r.x,
            y: r.y,
            z: 0,
            duration: 1.5,
            ease: "power2.inOut"
          }), L.to(this.camera.position, {
            x: r.x,
            y: r.y,
            z: d,
            duration: 1.5,
            ease: "power2.inOut"
          });
        }
      }
    }), this.renderer.domElement.addEventListener("dblclick", (s) => {
      if (s.preventDefault(), L.getTweensOf(this).length > 0) return;
      if (this.zoomedFeatureId) {
        this.resetCountryZoom();
        return;
      }
      const l = this.latLonFromEvent(s, e, t, i, r);
      if (!l) return;
      const h = this.findFeatureAtLatLon(l.lat, l.lon), c = h?.id || h?.properties?.id;
      c && this.zoomToCountry(c);
    });
  }
  /**
   * Zoom the camera in to fit a single country/region, in either flat or
   * globe mode. Hover keeps working normally at any zoom level since
   * `handleHover`/`latLonFromEvent` don't depend on camera distance.
   */
  zoomToCountry(e) {
    if (this.choropleth) {
      if (this.morph < 0.5) {
        const t = this.choropleth.getFeatureBounds(e);
        if (!t) return;
        this.zoomedFeatureId = e, this.fitCameraToBoundsFlat(t, 1.3);
      } else {
        const t = this.choropleth.getFeatureCentroid(e);
        if (!t) return;
        this.zoomedFeatureId = e, this.fitCameraToPointGlobe(t, 1.3);
      }
      this.showCountryProfile(e);
    }
  }
  /** Revert from a double-click country zoom back to the default full view. */
  resetCountryZoom() {
    this.zoomedFeatureId = null, this.countryProfile?.hide(), this.morph < 0.5 ? this.toFlat() : (L.to(this.camera.position, { x: 0, y: 0, z: 200, duration: 1.3, ease: "power2.inOut" }), L.to(this.controls.target, { x: 0, y: 0, z: 0, duration: 1.3, ease: "power2.inOut" }));
  }
  /**
   * Build and display the profile panel for one country: every loaded metric
   * at the selected year, each with its trend sparkline and world rank.
   */
  showCountryProfile(e) {
    if (this.isDestroyed) return;
    const t = this.choropleth?.getFeatureName(e) ?? e, i = this.timelineSteps[this.timelineIndex] ?? "", r = this.buildProfileMetrics(e);
    this.countryProfile || (this.countryProfile = new Vs(this.container, {
      // Closing the panel also drops the zoom, so the two never disagree.
      onClose: () => this.resetCountryZoom()
    })), this.countryProfile.show(t, i, r);
  }
  /** Re-render the profile panel in place when the year or metric changes. */
  refreshCountryProfile() {
    this.zoomedFeatureId && this.countryProfile?.isVisible() && this.showCountryProfile(this.zoomedFeatureId);
  }
  /**
   * For each loaded time series, pull this country's value at the selected
   * year, rank it against every other country that reported that year, and
   * collect its full trend for the sparkline.
   *
   * Falls back to the single active statistic when no time series is loaded,
   * so the panel still says something useful in plain-statistic mode.
   */
  buildProfileMetrics(e) {
    const t = this.timelineData ? this.timelineSeriesOptions ?? { [this.timelineData.definition.id]: this.timelineData } : null;
    if (!t) {
      if (!this.currentValues || !this.currentStatistic) return [];
      const r = this.currentDefinition, n = this.currentValues[e], o = Object.values(this.currentValues).filter((s) => Number.isFinite(s));
      return [
        {
          id: this.currentStatistic,
          name: r?.name ?? this.currentStatistic,
          formatted: n === void 0 ? null : this.formatWithDefinition(n, r),
          rank: n === void 0 ? null : o.filter((s) => s > n).length + 1,
          total: o.length,
          series: [],
          trend: null,
          isActive: !0
        }
      ];
    }
    const i = this.timelineSteps[this.timelineIndex];
    return Object.entries(t).map(([r, n]) => {
      const o = Object.keys(n.frames).sort((p, g) => {
        const y = Number(p), b = Number(g);
        return !Number.isNaN(y) && !Number.isNaN(b) ? y - b : p.localeCompare(g);
      }), s = (p) => {
        const g = n.frames[p];
        return g instanceof Map ? Object.fromEntries(g) : g ?? {};
      }, l = [];
      o.forEach((p) => {
        const g = s(p)[e];
        l.push(g !== void 0 && Number.isFinite(g) ? g : null);
      });
      const h = i ? s(i) : {}, c = h[e];
      let d = null;
      const u = i ? o.indexOf(i) : -1;
      if (c !== void 0 && Number.isFinite(c) && u >= 0) {
        const p = (y) => {
          const b = s(o[y])[e];
          return b !== void 0 && Number.isFinite(b) ? b : void 0;
        }, g = (y) => Math.abs(y) < 1e-9 ? "flat" : y > 0 ? "up" : "down";
        for (let y = u - 1; y >= 0; y--) {
          const b = p(y);
          if (b !== void 0) {
            d = g(c - b);
            break;
          }
        }
        if (d === null)
          for (let y = u + 1; y < o.length; y++) {
            const b = p(y);
            if (b !== void 0) {
              d = g(b - c);
              break;
            }
          }
      }
      const f = Object.values(h).filter((p) => Number.isFinite(p)), m = c === void 0 || !Number.isFinite(c) ? null : f.filter((p) => p > c).length + 1;
      return {
        id: r,
        name: n.definition.name,
        formatted: c === void 0 || !Number.isFinite(c) ? null : this.formatWithDefinition(c, n.definition),
        rank: m,
        total: f.length,
        series: l,
        trend: d,
        isActive: r === this.currentStatistic
      };
    });
  }
  // --- Chart view (line / bar comparison of picked countries) --------------
  /** Open the chart overlay, creating it on first use. */
  showChart() {
    if (!this.isDestroyed) {
      if (this.chartPanel || (this.chartPanel = new Ls(this.container, {
        onSelectionChange: (e) => {
          this.setChartSelection(e);
        },
        onTypeChange: () => this.renderChart(),
        onMetricChange: (e) => this.selectMetric(e),
        onYearChange: (e) => this.setTimelineStep(e),
        onClose: () => this.setGlobeChromeVisible(!0)
      })), this.chartSelection.length === 0) {
        const e = this.zoomedFeatureId ? [this.zoomedFeatureId] : [], t = this.timelineData ? this.getTimelineFrameValues(this.timelineIndex) : this.currentValues ?? {}, i = this.availableChartCountries().filter((r) => Number.isFinite(t[r.id])).sort((r, n) => t[n.id] - t[r.id]);
        for (const r of i) {
          if (e.length >= 3) break;
          e.includes(r.id) || e.push(r.id);
        }
        this.setChartSelection(
          e,
          /* skipRender */
          !0
        );
      }
      this.setGlobeChromeVisible(!1), this.chartPanel.show(), this.renderChart();
    }
  }
  /** Close the chart overlay. */
  hideChart() {
    this.chartPanel?.hide(), this.setGlobeChromeVisible(!0);
  }
  /**
   * Show/hide the globe's own chrome (the settings chevron, its category bar,
   * and the toolbar). The chart overlay covers the canvas, and these float
   * above it, so they'd otherwise sit on top of the chart.
   */
  setGlobeChromeVisible(e) {
    const t = (i) => {
      i && (e ? i.style.removeProperty("display") : i.style.setProperty("display", "none", "important"));
    };
    t(this.container.querySelector(".gralobe-gui-toggle")), t(this.container.querySelector(".gralobe-category-bar")), this.container.querySelectorAll(".gralobe-trend, .gralobe-search, .gralobe-watchlist").forEach(t), e || (this.categoryGUIs.forEach((i) => {
      i.domElement.classList.remove("active-panel");
    }), this.container.querySelectorAll(".gralobe-category-btn").forEach((i) => {
      i.classList.remove("active");
    })), this.toolbar?.setVisible(e);
  }
  setChartSelection(e, t = !1) {
    const i = e.slice(0, Tt);
    for (const r of [...this.chartColorSlots.keys()])
      i.includes(r) || this.chartColorSlots.delete(r);
    for (const r of i) {
      if (this.chartColorSlots.has(r)) continue;
      const n = new Set(this.chartColorSlots.values());
      let o = 0;
      for (; n.has(o) && o < Tt; ) o++;
      this.chartColorSlots.set(r, o % Tt);
    }
    this.chartSelection = i, t || this.renderChart();
  }
  chartColorFor(e) {
    return er[this.chartColorSlots.get(e) ?? 0];
  }
  /** Countries that have data in the active series, sorted by name. */
  availableChartCountries() {
    const e = /* @__PURE__ */ new Set();
    if (this.timelineData)
      for (const t of this.timelineSteps) {
        const i = this.timelineData.frames[t], r = i instanceof Map ? Object.fromEntries(i) : i ?? {};
        Object.keys(r).forEach((n) => {
          e.add(n);
        });
      }
    else this.currentValues && Object.keys(this.currentValues).forEach((t) => {
      e.add(t);
    });
    return [...e].map((t) => ({ id: t, name: this.choropleth?.getFeatureName(t) })).filter((t) => typeof t.name == "string" && t.name !== "").sort((t, i) => t.name.localeCompare(i.name));
  }
  /** Rebuild and push the current chart data into the panel. */
  renderChart() {
    if (!this.chartPanel) return;
    const e = this.availableChartCountries();
    this.chartPanel.setCountries(e, this.chartSelection, (s) => this.chartColorFor(s));
    const t = this.timelineSeriesOptions ? Object.entries(this.timelineSeriesOptions).map(([s, l]) => ({
      id: s,
      name: l.definition.name
    })) : Object.keys(st).map((s) => ({ id: s, name: s }));
    this.chartPanel.setMetrics(t, this.currentStatistic ?? t[0]?.id ?? ""), this.chartPanel.setYears([...this.timelineSteps], this.timelineIndex);
    const i = this.timelineData?.definition ?? this.currentDefinition, r = [...this.timelineSteps], n = (s) => this.choropleth?.getFeatureName(s) ?? s, o = this.chartSelection.map((s) => {
      const l = r.map((c) => {
        const d = this.timelineData?.frames[c], f = (d instanceof Map ? Object.fromEntries(d) : d ?? {})[s];
        return f !== void 0 && Number.isFinite(f) ? f : null;
      }), h = this.currentValues?.[s];
      return {
        id: s,
        name: n(s),
        color: this.chartColorFor(s),
        values: r.length > 0 ? l : [],
        valueAtYear: r.length > 0 ? l[this.timelineIndex] ?? null : h !== void 0 && Number.isFinite(h) ? h : null
      };
    });
    this.chartPanel.render({
      metricName: i?.name ?? this.currentStatistic ?? "Value",
      year: r[this.timelineIndex] ?? "",
      years: r,
      series: o,
      format: (s) => this.formatWithDefinition(s, i)
    });
  }
  /** Keep an open chart in sync when the metric or year changes. */
  refreshChart() {
    this.chartPanel?.isVisible() && this.renderChart();
  }
  /** Format a value using a statistic definition's own formatter/unit. */
  formatWithDefinition(e, t) {
    return t?.format ? t.format(e) : t?.unit ? `${e.toLocaleString()} ${t.unit}` : e.toLocaleString();
  }
  /** Fit the flat-map camera to a lon/lat bounding box (same projection math as `toFlat()`). */
  fitCameraToBoundsFlat(e, t) {
    this.cancelNavigation();
    const [i, r, n, o] = e, s = Math.PI * 2 * D, l = Math.PI * D, h = i / 180 * (s / 2), c = n / 180 * (s / 2), d = r / 90 * (l / 2), u = o / 90 * (l / 2), f = (h + c) / 2, m = (d + u) / 2, p = Math.max((c - h) * 1.6, 6), g = Math.max((u - d) * 1.6, 6), y = this.camera.fov * Math.PI / 180, b = this.camera.aspect, x = g / 2 / Math.tan(y / 2), w = p / (2 * Math.tan(y / 2) * b), _ = Math.max(x, w, 8);
    L.to(this.controls.target, {
      x: f,
      y: m,
      z: 0,
      duration: t,
      ease: "power2.inOut"
    }), L.to(this.camera.position, {
      x: f,
      y: m,
      z: _,
      duration: t,
      ease: "power2.inOut"
    });
  }
  focusRegion(e) {
    if (!this.config.initialGlobeFocus) return;
    const t = T.MathUtils.clamp(this.config.initialGlobeZoom || 1, 0.25, 10), i = D * (1 + 0.5 / t * Math.max(1, 1.55 / this.camera.aspect));
    this.fitCameraToPointGlobe(this.config.initialGlobeFocus, e, i);
  }
  /**
   * Move the globe-mode camera to look at a lon/lat point from close range.
   * Computes the direction in the globe's local (unrotated) space -- matching
   * the shader's lat/lon convention -- then applies the mesh's current
   * rotation, so this works correctly regardless of any prior rotation.
   */
  fitCameraToPointGlobe(e, t, i = D * 1.5) {
    if (!this.globe) return;
    this.cancelNavigation();
    const [r, n] = e, o = n * (Math.PI / 180), s = r * (Math.PI / 180), h = new T.Vector3(
      Math.cos(o) * Math.sin(s),
      Math.sin(o),
      Math.cos(o) * Math.cos(s)
    ).applyQuaternion(this.globe.quaternion);
    L.to(this.camera.position, {
      x: h.x * i,
      y: h.y * i,
      z: h.z * i,
      duration: t,
      ease: "power2.inOut"
    }), L.to(this.controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: t,
      ease: "power2.inOut"
    });
  }
  /**
   * Create the hover tooltip element
   */
  createHoverTooltip() {
    this.hoverTooltip = document.createElement("div"), this.hoverTooltip.className = "gralobe-hover-tooltip";
    const e = this.config.hover?.style || {};
    Object.assign(this.hoverTooltip.style, {
      position: "absolute",
      display: "none",
      pointerEvents: "none",
      zIndex: "60",
      padding: "8px 12px",
      borderRadius: "6px",
      fontSize: "12px",
      fontFamily: Y,
      lineHeight: "1.4",
      maxWidth: "200px",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
      transition: "opacity 0.15s ease",
      background: e.background || v.panel,
      color: e.color || v.text,
      border: `1px solid ${e.borderColor || v.line}`
    }), this.container.appendChild(this.hoverTooltip);
  }
  /**
   * Convert a mouse event to a lat/lon on the globe/map, handling both flat
   * (plane-intersection) and globe (sphere-intersection, rotation-aware)
   * modes. Shared by hover detection and the double-click zoom handler.
   */
  latLonFromEvent(e, t, i, r, n) {
    const o = this.renderer.domElement.getBoundingClientRect();
    if (i.x = (e.clientX - o.left) / o.width * 2 - 1, i.y = -((e.clientY - o.top) / o.height) * 2 + 1, this.morph < 0.5) {
      if (t.setFromCamera(i, this.camera), t.ray.intersectPlane(r, n)) {
        const h = Math.PI * D, c = Math.PI * D / 2;
        if (Math.abs(n.x) <= h && Math.abs(n.y) <= c) {
          const d = n.x / (Math.PI * D) * 180;
          return { lat: n.y / (Math.PI * D / 2) * 90, lon: d };
        }
      }
      return null;
    }
    t.setFromCamera(i, this.camera);
    const s = this.raySphereIntersection(
      t.ray.origin,
      t.ray.direction,
      D
    );
    if (s && this.globe) {
      const l = new T.Quaternion();
      this.globe.getWorldQuaternion(l), l.invert();
      const h = s.clone().applyQuaternion(l), c = D, d = Math.asin(h.y / c) * (180 / Math.PI), u = Math.atan2(h.x, h.z) * (180 / Math.PI);
      return { lat: d, lon: u };
    }
    return null;
  }
  /**
   * Handle hover interactions with throttling for performance
   */
  handleHover(e, t, i, r, n) {
    if (!this.choropleth || !this.hoverTooltip) return;
    const o = performance.now();
    if (o - this.lastHoverTime < this.HOVER_THROTTLE_MS) return;
    this.lastHoverTime = o;
    const s = this.camera.position.length(), h = 400 - (this.config.hover?.minZoom ?? 0) * 350;
    if (s > h) {
      this.hideHoverTooltip();
      return;
    }
    const c = this.latLonFromEvent(e, t, i, r, n), d = c?.lat ?? null, u = c?.lon ?? null;
    if (d !== null && u !== null) {
      const f = this.findFeatureAtLatLon(d, u);
      if (f) {
        const m = f.id || f.properties?.id, p = this.choropleth.getFeatureName(m) || m;
        let g;
        this.timelineData && m ? g = this.getTimelineFrameValues(this.timelineIndex)[m] : this.currentValues && m && (g = this.currentValues[m]), this.showHoverTooltip(e, p, m, g), this.currentHoveredFeature !== m && (this.currentHoveredFeature = m, this.config.onHover?.(m, p, g));
      } else
        this.hideHoverTooltip(), this.currentHoveredFeature !== null && (this.currentHoveredFeature = null, this.config.onHover?.(null, null));
    } else
      this.hideHoverTooltip(), this.currentHoveredFeature !== null && (this.currentHoveredFeature = null, this.config.onHover?.(null, null));
  }
  /**
   * Identify the country/region clicked at the current mouse position (in
   * either flat or globe projection) and notify onCountryClick plus the
   * summary panel, if configured.
   */
  handleFeatureClick(e, t, i, r) {
    if (!this.choropleth) return;
    let n = null, o = null;
    if (this.morph < 0.5) {
      if (t.setFromCamera(e, this.camera), t.ray.intersectPlane(i, r), r) {
        const d = Math.PI * D, u = Math.PI * D / 2;
        Math.abs(r.x) <= d && Math.abs(r.y) <= u && (o = r.x / (Math.PI * D) * 180, n = r.y / (Math.PI * D / 2) * 90);
      }
    } else if (this.globe) {
      t.setFromCamera(e, this.camera);
      const d = this.raySphereIntersection(
        t.ray.origin,
        t.ray.direction,
        D
      );
      if (d) {
        const u = new T.Quaternion();
        this.globe.getWorldQuaternion(u), u.invert();
        const f = d.clone().applyQuaternion(u), m = D;
        n = Math.asin(f.y / m) * (180 / Math.PI), o = Math.atan2(f.x, f.z) * (180 / Math.PI);
      }
    }
    if (n === null || o === null) return;
    const s = this.findFeatureAtLatLon(n, o);
    if (!s) return;
    const l = s.id || s.properties?.id;
    if (!l) return;
    const h = this.choropleth.getFeatureName(l) || l, c = this.currentValues ? this.currentValues[l] : void 0;
    if (this.config.onCountryClick?.(l, h, c), this.trendPanel) {
      const d = this.currentDefinition, u = this.currentPreviousValues ? this.currentPreviousValues[l] : void 0, f = d?.format ?? Et(d?.unit ?? ""), m = d?.colorScale ?? [v.land, v.accent, v.secondary];
      this.trendPanel.show(
        l,
        h,
        d?.name ?? "Value",
        c,
        u,
        f,
        m,
        this.pinnedCountries.has(l),
        d?.unit
      );
    }
  }
  /**
   * Resolve a display name for a feature id, falling back to the
   * WORLD_STATISTICS name when the country has no polygon in the loaded
   * topology (e.g. small nations dropped at 110m border resolution) and
   * finally to the raw id if truly unknown.
   */
  resolveFeatureDisplayName(e) {
    const t = this.choropleth?.getFeatureName(e);
    return t || Ce.find((r) => r.id === e)?.name || e;
  }
  /**
   * Rotate the globe to bring a country's centroid to face the camera.
   * Used by the search bar and the watchlist strip's "click to fly there".
   */
  focusOnCountry(e) {
    if (!this.globe || !this.choropleth) return;
    const t = this.choropleth.getFeatureCentroid(e);
    t && (this.zoomedFeatureId = null, this.countryProfile?.hide(), this.morph < 0.99 ? this.toGlobe(t) : this.fitCameraToPointGlobe(t, 1.3));
  }
  /**
   * Pin or unpin a country on the watchlist strip, and keep the trend
   * panel's pin icon in sync if it's currently showing that same country.
   */
  togglePin(e) {
    this.pinnedCountries.has(e) ? this.pinnedCountries.delete(e) : this.pinnedCountries.add(e), this.trendPanel?.setPinned(e, this.pinnedCountries.has(e)), this.updateWatchlist();
  }
  /**
   * Refresh the watchlist strip with each pinned country's value for the
   * currently active statistic.
   */
  updateWatchlist() {
    if (!this.watchlistStrip) return;
    const e = this.currentDefinition, t = e?.format ?? Et(e?.unit ?? ""), i = Array.from(this.pinnedCountries).map((r) => ({
      id: r,
      name: this.resolveFeatureDisplayName(r),
      value: this.currentValues ? this.currentValues[r] : void 0
    }));
    this.watchlistStrip.update(i, t);
  }
  /**
   * Mathematical ray-sphere intersection
   * Returns the closest intersection point on the front face of the sphere,
   * or null if the ray doesn't hit the sphere.
   *
   * This is necessary because the globe mesh is a PlaneGeometry that's morphed
   * to a sphere via GPU shaders - raycasting against the mesh would hit the
   * original plane geometry, not the visual sphere.
   *
   * @param rayOrigin - Ray origin point
   * @param rayDirection - Normalized ray direction vector
   * @param radius - Sphere radius (centered at origin)
   * @returns Intersection point or null
   */
  raySphereIntersection(e, t, i) {
    const r = t.dot(t), n = 2 * e.dot(t), o = e.dot(e) - i * i, s = n * n - 4 * r * o;
    if (s < 0)
      return null;
    const l = Math.sqrt(s), h = (-n - l) / (2 * r), c = (-n + l) / (2 * r);
    let d = null;
    return h > 1e-3 ? d = h : c > 1e-3 && (d = c), d === null ? null : e.clone().add(t.clone().multiplyScalar(d));
  }
  /**
   * Find feature at given lat/lon using point-in-polygon test
   */
  findFeatureAtLatLon(e, t) {
    if (!this.choropleth) return null;
    const i = this.choropleth.getFeatures();
    if (!i || i.length === 0) return null;
    for (const r of i)
      if (this.isPointInFeature(t, e, r))
        return r;
    return null;
  }
  /**
   * Check if a point is inside a feature geometry
   */
  isPointInFeature(e, t, i) {
    const r = i.geometry;
    if (!r) return !1;
    if (r.type === "Polygon")
      return this.isPointInPolygon(e, t, r.coordinates);
    if (r.type === "MultiPolygon")
      return r.coordinates.some(
        (n) => this.isPointInPolygon(e, t, n)
      );
    if (r.type === "Point") {
      const [n, o] = r.coordinates;
      return Math.sqrt((e - n) ** 2 + (t - o) ** 2) < 2;
    }
    return !1;
  }
  /**
   * Ray casting algorithm for point-in-polygon test
   */
  isPointInPolygon(e, t, i) {
    const r = i[0];
    if (!r || r.length < 3) return !1;
    let n = !1;
    for (let o = 0, s = r.length - 1; o < r.length; s = o++) {
      const l = r[o][0], h = r[o][1], c = r[s][0], d = r[s][1];
      h > t != d > t && e < (c - l) * (t - h) / (d - h) + l && (n = !n);
    }
    return n;
  }
  /**
   * Show hover tooltip at mouse position
   */
  showHoverTooltip(e, t, i, r) {
    if (!this.hoverTooltip) return;
    const n = (d) => d.replace(
      /[&<>"']/g,
      (u) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[u]
    );
    let o = `<strong>${n(t)}</strong>`;
    if (this.config.hover?.showValue !== !1 && r !== void 0) {
      const d = this.currentDefinition, u = (f) => d?.format ? d.format(f) : d?.unit ? `${f.toLocaleString()} ${d.unit}` : f.toLocaleString();
      if (o += `<br><span style="color: rgba(255,255,255,0.7); font-size: 11px;">${n(u(r))}</span>`, this.timelineData && i && this.timelineIndex > 0) {
        const f = this.getTimelineFrameValues(this.timelineIndex - 1)[i];
        if (f !== void 0) {
          const m = r - f, p = this.timelineSteps[this.timelineIndex - 1];
          if (Math.abs(m) < 1e-9)
            o += `<br><span style="color: #888; font-size: 10px;">— no change vs ${n(p)}</span>`;
          else {
            const g = m > 0 ? "▲" : "▼", y = m > 0 ? "#5fd88f" : "#ff6b6b", x = d?.unit?.includes("%") ?? !1 ? `${m > 0 ? "+" : ""}${m.toFixed(2)} pp` : (() => {
              const w = f !== 0 ? m / Math.abs(f) * 100 : null;
              return w !== null ? `${u(Math.abs(m))} (${w > 0 ? "+" : ""}${w.toFixed(1)}%)` : u(Math.abs(m));
            })();
            o += `<br><span style="color: ${y}; font-size: 10px;">${g} ${n(x)} vs ${n(p)}</span>`;
          }
        }
      }
    }
    this.hoverTooltip.innerHTML = o, this.hoverTooltip.style.display = "block";
    const s = this.container.getBoundingClientRect(), l = this.hoverTooltip.getBoundingClientRect();
    let h = e.clientX - s.left + 15, c = e.clientY - s.top + 15;
    h + l.width > s.width && (h = e.clientX - s.left - l.width - 15), c + l.height > s.height && (c = e.clientY - s.top - l.height - 15), this.hoverTooltip.style.left = `${h}px`, this.hoverTooltip.style.top = `${c}px`;
  }
  /**
   * Hide hover tooltip
   */
  hideHoverTooltip() {
    this.hoverTooltip && (this.hoverTooltip.style.display = "none");
  }
  setMorph(e) {
    this.morph = e, this.material && (this.material.uniforms.uMorph.value = e), this.atmosphere && (this.atmosphere.material.uniforms.uMorph.value = e), this.countryLabels?.setMorph(e), this.markerLayer?.setMorph(e);
  }
  getMorph() {
    return this.morph;
  }
  setStatistic(e) {
    if (this.isDestroyed) return;
    this.pauseTimeline(), this.timelineData = null, this.timelineSteps = [], this.timelineIndex = 0;
    let t;
    if (typeof e == "string") {
      this.currentStatistic = e;
      const i = this.getStatisticMetadata(e);
      i && (t = i);
    } else
      t = e, this.currentStatistic = t.definition.id;
    if (t) {
      const i = this.normalizeValues(t.values);
      this.currentPreviousValues = t.previousValues ? this.normalizeValues(t.previousValues) : null, this.paintValues(i, t.definition);
    }
    this.syncStatsGUI(), this.refreshCountryProfile(), this.refreshChart();
  }
  /**
   * Repaint the choropleth (data texture, legend, active labels) for a given
   * set of country values. Shared by `setStatistic` and timeline playback
   * (which calls this repeatedly with blended values between two steps).
   */
  normalizeValues(e) {
    return this.config.topology?.disableNormalization ? e instanceof Map ? Object.fromEntries(e) : e : jr(e);
  }
  paintValues(e, t) {
    if (this.currentValues = e, this.currentDefinition = t, this.countryLabels) {
      const r = new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
      this.config.topology?.disableNormalization || Ce.forEach((s) => {
        r.has(s.id) ? (n.add(s.code), o.add(s.id)) : r.has(s.code) && (n.add(s.code), o.add(s.code));
      }), r.forEach((s) => {
        o.has(s) || n.add(s);
      }), this.countryLabels.setDataIds(Array.from(n));
    }
    if (this.choropleth) {
      const r = this.choropleth.renderCustomTexture(
        e,
        t.colorScale,
        t.domain
      );
      if (this.material && r) {
        const n = this.material.uniforms.uDataTexture.value, o = new T.CanvasTexture(r);
        o.anisotropy = this.renderer.capabilities.getMaxAnisotropy(), o.needsUpdate = !0, this.material.uniforms.uDataTexture.value = o, this.material.uniforms.uDataOverlay.value = 1, n && n !== this.dataTexture && n.dispose(), this.material.uniforms.uDataOpacity.value === 0 && L.to(this.material.uniforms.uDataOpacity, {
          value: 0.7,
          duration: 1
        });
      }
      this.legend && this.legend.show(t);
    }
    this.updateWatchlist();
    const i = this.trendPanel?.getFeatureId();
    if (i && this.trendPanel?.isVisible()) {
      const r = t.format ?? Et(t.unit ?? "");
      this.trendPanel.show(
        i,
        this.resolveFeatureDisplayName(i),
        t.name,
        e[i],
        this.currentPreviousValues?.[i],
        r,
        t.colorScale,
        this.pinnedCountries.has(i),
        t.unit
      );
    }
  }
  // --- Timeline: year + data selectors live in the "Data" GUI panel -------
  /**
   * Load a single time series (one statistic sampled across steps). Frame
   * labels (typically years) are sorted numerically when possible, otherwise
   * alphabetically. Jumps to the first step and, if the GUI is enabled,
   * reveals a Year dropdown in the "Data" panel next to Metric.
   */
  setTimeSeries(e) {
    this.isDestroyed || (this.timelineSeriesOptions = null, this.applyTimeSeries(this.normalizeTimeSeries(e)));
  }
  /**
   * Load several alternative time series the user can switch between from
   * the existing "Metric" dropdown (e.g. GDP / CO2 / life expectancy, each
   * animated across the same years) -- any metric id that has a matching key
   * here automatically gets a Year dropdown next to it. `initialKey` picks
   * which one is shown first (defaults to the first key).
   */
  setTimeSeriesOptions(e, t) {
    if (this.isDestroyed) return;
    const i = Object.keys(e);
    if (i.length === 0) return;
    this.timelineSeriesOptions = Object.fromEntries(
      Object.entries(e).map(([n, o]) => [n, this.normalizeTimeSeries(o)])
    );
    const r = t && e[t] ? t : i[0];
    this.applyTimeSeries(this.timelineSeriesOptions[r], r);
  }
  normalizeTimeSeries(e) {
    return {
      definition: e.definition,
      frames: Object.fromEntries(
        Object.entries(e.frames).map(([t, i]) => [t, this.normalizeValues(i)])
      )
    };
  }
  /** Metric dropdown handler: route to time-series mode if this id has one, plain stat otherwise. */
  selectMetric(e) {
    const t = this.timelineSeriesOptions?.[e];
    t ? this.applyTimeSeries(t, e) : this.setStatistic(e);
  }
  applyTimeSeries(e, t = e.definition.id) {
    this.pauseTimeline(), this.timelineData = e, this.timelineSteps = Object.keys(e.frames).sort((i, r) => {
      const n = Number(i), o = Number(r);
      return !Number.isNaN(n) && !Number.isNaN(o) ? n - o : i.localeCompare(r);
    }), this.timelineIndex = 0, this.currentStatistic = t, this.timelineSteps.length === 0 && (this.currentPreviousValues = null, this.paintValues({}, e.definition), this.refreshCountryProfile(), this.refreshChart()), this.applyTimelineStep(0, !1), this.syncStatsGUI();
  }
  getTimelineFrameValues(e) {
    if (!this.timelineData) return {};
    const t = this.timelineData.frames[this.timelineSteps[e]];
    return this.normalizeValues(t ?? {});
  }
  applyTimelineStep(e, t) {
    if (!this.timelineData || this.timelineSteps.length === 0 || !Number.isFinite(e)) return;
    const i = Math.max(0, Math.min(this.timelineSteps.length - 1, Math.trunc(e))), r = this.getTimelineFrameValues(this.timelineIndex), n = this.getTimelineFrameValues(i), o = this.timelineData.definition;
    if (this.timelineIndex = i, this.currentPreviousValues = i > 0 ? this.getTimelineFrameValues(i - 1) : null, this.timelineConfig.onStep?.(this.timelineSteps[i], i), this.refreshCountryProfile(), this.refreshChart(), this.yearCtrl && this.yearState.year !== this.timelineSteps[i] && (this.yearState.year = this.timelineSteps[i], this.yearCtrl.updateDisplay()), this.timelineTween?.kill(), this.timelineTween = null, !t || !this.timelineConfig.interpolate) {
      this.paintValues(n, o);
      return;
    }
    const s = /* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(n)]), l = { t: 0 };
    this.timelineTween = L.to(l, {
      t: 1,
      duration: this.timelineConfig.transitionMs / 1e3,
      ease: "none",
      onUpdate: () => {
        const h = {};
        s.forEach((c) => {
          const d = r[c] ?? n[c] ?? 0, u = n[c] ?? r[c] ?? 0;
          h[c] = d + (u - d) * l.t;
        }), this.paintValues(h, o);
      },
      onComplete: () => this.paintValues(n, o)
    });
  }
  advanceTimeline() {
    if (!this.timelinePlaying || !this.timelineData) return;
    const e = this.timelineIndex + 1, t = e < this.timelineSteps.length;
    if (!t && !this.timelineConfig.loop) {
      this.pauseTimeline();
      return;
    }
    this.applyTimelineStep(t ? e : 0, !0), this.timelineStepHandle = setTimeout(() => {
      this.timelinePlaying && this.advanceTimeline();
    }, 1e3 / this.timelineConfig.fps);
  }
  playTimeline(e = {}) {
    this.isDestroyed || !this.timelineData || (this.pauseTimeline(), this.timelineConfig = { ...this.timelineConfig, ...e }, this.timelinePlaying = !0, this.advanceTimeline());
  }
  pauseTimeline() {
    this.timelinePlaying = !1;
    const e = this.timelineTween !== null;
    this.timelineTween?.kill(), this.timelineTween = null, e && this.timelineData && !this.isDestroyed && this.paintValues(
      this.getTimelineFrameValues(this.timelineIndex),
      this.timelineData.definition
    ), this.timelineStepHandle && (clearTimeout(this.timelineStepHandle), this.timelineStepHandle = null);
  }
  stopTimeline() {
    this.pauseTimeline(), this.applyTimelineStep(0, !1);
  }
  setTimelineStep(e) {
    this.pauseTimeline(), this.applyTimelineStep(e, !0);
  }
  getTimelineState() {
    return this.timelineData ? {
      steps: [...this.timelineSteps],
      currentIndex: this.timelineIndex,
      playing: this.timelinePlaying
    } : null;
  }
  /**
   * Reflect the current statistic/timeline state onto the "Data" GUI panel:
   * the Metric dropdown's displayed value, and whether/what the Year
   * dropdown next to it shows. No-op if the GUI hasn't been built (only
   * relevant when `showControls`/`showDebug` is on).
   */
  syncStatsGUI() {
    if (!this.metricCtrl) return;
    this.metricCtrl.destroy();
    const e = Object.fromEntries(
      Object.keys(st).map((t) => [t, t])
    );
    Object.entries(this.timelineSeriesOptions ?? {}).forEach(([t, i]) => {
      e[i.definition.name] = t;
    }), this.currentStatistic && !Object.values(e).includes(this.currentStatistic) && (e[this.currentDefinition?.name ?? this.currentStatistic] = this.currentStatistic), this.metricState.stat = this.currentStatistic ?? "lifeExpectancy", this.metricCtrl = this.statsGUIFolder.add(this.metricState, "stat", e).name("Metric").onChange((t) => this.selectMetric(t)), this.rebuildYearControl();
  }
  /** lil-gui's `.options()` replaces the controller, so a changed year list is
   * simplest handled by destroying and re-adding rather than mutating in place. */
  rebuildYearControl() {
    this.statsGUIFolder && (this.yearCtrl && (this.yearCtrl.destroy(), this.yearCtrl = null), !(!this.timelineData || this.timelineSteps.length === 0) && (this.yearState.year = this.timelineSteps[this.timelineIndex], this.yearCtrl = this.statsGUIFolder.add(this.yearState, "year", this.timelineSteps).name("Year").onChange((e) => {
      const t = this.timelineSteps.indexOf(e);
      t >= 0 && this.setTimelineStep(t);
    }), this.addTooltip(
      this.yearCtrl,
      "<b>Year</b><br><br>Jump this metric to a specific year. Only shown for metrics that have historical data loaded."
    )));
  }
  setLabels(e) {
    this.countryLabels?.setStyle(e);
  }
  /**
   * Add custom labels for cities, states, or any geographic points
   */
  addCustomLabels(e) {
    this.countryLabels?.addCustomLabels(e);
  }
  /**
   * Clear all custom labels (keeps country labels)
   */
  clearCustomLabels() {
    this.countryLabels?.clearCustomLabels();
  }
  async setTexture(e) {
    if (!(!this.renderer || !this.material)) {
      this.config.texture = e;
      try {
        const t = this.loadTextureSource(Fi[e]), i = new Promise(
          (n, o) => setTimeout(() => o(new Error("Texture load timed out after 10s")), 1e4)
        ), r = await Promise.race([t, i]);
        if (this.isDestroyed || !this.material || !this.material.uniforms.uTexture) return;
        r.anisotropy = this.renderer.capabilities.getMaxAnisotropy(), r.minFilter = T.LinearMipmapLinearFilter, r.magFilter = T.LinearFilter, this.material.uniforms.uTexture.value = r, this.invalidateFrame(), this.material.needsUpdate = !0;
      } catch (t) {
        console.error(`Failed to set texture ${e}:`, t);
      }
    }
  }
  async loadTextureSource(e) {
    return e.type === "svg" ? this.loadSvgTexture(e.url, e.width, e.height) : this.textureLoader.loadAsync(e.url);
  }
  async loadSvgTexture(e, t, i) {
    const r = await fetch(e);
    if (!r.ok)
      throw new Error(`Failed to fetch SVG texture (${r.status})`);
    const n = await r.text(), o = this.resizeSvgTexture(n, t, i), s = new Blob([o], { type: "image/svg+xml" }), l = URL.createObjectURL(s);
    try {
      return await this.textureLoader.loadAsync(l);
    } finally {
      URL.revokeObjectURL(l);
    }
  }
  resizeSvgTexture(e, t, i) {
    let r = e;
    return r.includes("width=") ? r = r.replace(/\bwidth="[^"]*"/i, `width="${t}"`) : r = r.replace("<svg", `<svg width="${t}"`), r.includes("height=") ? r = r.replace(/\bheight="[^"]*"/i, `height="${i}"`) : r = r.replace("<svg", `<svg height="${i}"`), r.includes("preserveAspectRatio=") ? r = r.replace(
      /\bpreserveAspectRatio="[^"]*"/i,
      'preserveAspectRatio="none"'
    ) : r = r.replace("<svg", '<svg preserveAspectRatio="none"'), r;
  }
  setAutoRotate(e) {
    this.config.autoRotate = e;
  }
  screenshot(e) {
    this.exporter?.screenshot(e);
  }
  async recordGif(e) {
    if (!this.exporter) return;
    const t = e?.duration || 5, i = e?.fps || 20, r = t * i;
    this.exporter.startGifCapture(e);
    for (let n = 0; n < r; n++) {
      if (this.isDestroyed) return;
      this.exporter.captureGifFrame(), await new Promise((o) => setTimeout(o, 1e3 / i));
    }
    await this.exporter.stopGifCapture({ ...e, fps: i });
  }
  async recordVideo(e) {
    if (!this.exporter) return;
    const t = e?.duration || 5;
    await this.exporter.startVideoRecording(e), await new Promise((i) => setTimeout(i, t * 1e3)), this.exporter.stopVideoRecording();
  }
  setEffects(e) {
    Object.assign(this.config.effects, e), this.material && (e.atmosphere !== void 0 && (e.atmosphere && !this.atmosphere ? this.createAtmosphere() : !e.atmosphere && this.atmosphere && (this.scene.remove(this.atmosphere), this.atmosphere.geometry.dispose(), this.atmosphere.material.dispose(), this.atmosphere = null)), e.clouds !== void 0 && (this.material.uniforms.uClouds.value = e.clouds ? 1 : 0), e.cloudSpeed !== void 0 && (this.material.uniforms.uCloudSpeed.value = e.cloudSpeed), e.cloudOpacity !== void 0 && (this.material.uniforms.uCloudOpacity.value = e.cloudOpacity), e.atmosphereIntensity !== void 0 && (this.material.uniforms.uAtmosphereIntensity.value = e.atmosphereIntensity), e.gridLines !== void 0 && (this.material.uniforms.uGridLines.value = e.gridLines ? 1 : 0), e.gridOpacity !== void 0 && (this.material.uniforms.uGridOpacity.value = e.gridOpacity), e.glowPulse !== void 0 && (this.material.uniforms.uGlowPulse.value = e.glowPulse ? 1 : 0), e.starTwinkle !== void 0 && this.stars && (this.stars.material.uniforms.uTwinkle.value = e.starTwinkle ? 1 : 0));
  }
  /**
   * Update hover configuration
   * @param hover - Partial hover configuration to merge
   */
  setHover(e) {
    this.config.hover || (this.config.hover = { enabled: !0, minZoom: 0, showValue: !0 }), Object.assign(this.config.hover, e), e.enabled === !1 && (this.hideHoverTooltip(), this.currentHoveredFeature = null);
  }
  setMarkers(e, t) {
    this.markerLayer ? t && this.markerLayer.setConfig(t) : (this.markerLayer = new Oa(t), this.globe?.add(this.markerLayer.getGroup()), this.markerLayer.setMorph(this.morph)), this.markerLayer.setMarkers(e);
  }
  async setUrbanData(e) {
    if (!this.choropleth) return;
    this.urbanPoints = e;
    const t = this.config.pointRadius || 140, i = await J.mapPointsToTopology(e, t, !0);
    this.choropleth.setFeatures(i.features), this.clearCustomLabels();
    const r = this.choropleth.getFeatureLabels();
    if (r.length > 0) {
      const c = r.map((d) => ({
        ...d,
        size: "medium"
        // Force medium visibility so they don't fade too early
      }));
      this.addCustomLabels(c);
    }
    let n = ["#ffffb2", "#fd8d3c", "#bd0026"];
    if (this.currentStatistic) {
      const c = this.getStatisticMetadata(this.currentStatistic);
      c && c.definition.colorScale && (n = c.definition.colorScale);
    }
    const o = Object.values(i.statistics), s = Math.max(...o, 1);
    this.choropleth.renderCustomTexture(i.statistics, n, [0, s]), this.material && this.material.uniforms.uDataTexture.value && (this.material.uniforms.uDataTexture.value.needsUpdate = !0, this.material.uniforms.uDataOverlay.value = 1);
    const l = {};
    let h = !1;
    e.forEach((c) => {
      if (c.name || c.label) {
        h = !0;
        const d = c.name || c.label || c.id || "Unknown";
        l[d] = c.value;
      }
    }), this.currentValues = h ? l : i.statistics, this.material && (this.material.uniforms.uCityLights.value = 1, this.config.effects.cityLights = !0), this.countryLabels && (this.countryLabels.getGroup().visible = !0);
  }
  resize(e, t) {
    this.config.width = e, this.config.height = t, this.handleResize();
  }
  toggleProjection() {
    (L.getTweensOf(this).find((t) => typeof t.vars.morph == "number")?.vars.morph ?? this.morph) > 0.5 ? this.toFlat() : this.toGlobe();
  }
  async toggleFullscreen() {
    await Ba(this.container), this.handleFullscreenChange();
  }
  isFullscreen() {
    return Ua(this.container);
  }
  getCurrentData() {
    if (this.currentStatistic) {
      if (this.currentValues) {
        if (this.choropleth) {
          const t = {}, i = Array.isArray(this.currentValues) ? this.currentValues : Object.entries(this.currentValues);
          for (const [r, n] of i) {
            const o = this.choropleth.getFeatureName(r) || r;
            t[o] = n;
          }
          return t;
        }
        return this.currentValues;
      }
      const e = ci.find((t) => t.id === this.currentStatistic);
      if (e) {
        const t = {}, i = this.choropleth?.getStatsMap();
        return i && i.size > 0 ? i.forEach((n, o) => {
          const s = e.accessor(n), l = n.name || o;
          s != null && (t[l] = s);
        }) : Ce.forEach((n) => {
          const o = e.accessor(n);
          o != null && (t[n.name || n.code] = o);
        }), t;
      }
    }
    return {};
  }
  destroy() {
    this.isDestroyed = !0, this.container.removeAttribute("data-gralobe-expanded"), this.visibilityObserver?.disconnect(), this.visibilityObserver = null, this.animationId && cancelAnimationFrame(this.animationId), this.pauseTimeline(), this.timelineTween?.kill(), L.killTweensOf(this), this.camera && L.killTweensOf([this.camera.position, this.camera.up]), this.controls && L.killTweensOf(this.controls.target), this.globe && L.killTweensOf([this.globe.rotation, this.globe.quaternion]), window.removeEventListener("resize", this.handleResize), window.removeEventListener("keydown", this.handleKeydown), document.removeEventListener("fullscreenchange", this.handleFullscreenChange), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null), this.categoryGUIs.forEach((t) => {
      t.destroy();
    }), this.categoryGUIs = [], this.legend?.dispose(), this.countryProfile?.dispose(), this.countryProfile = null, this.chartPanel?.dispose(), this.chartPanel = null, this.countryLabels?.dispose(), this.markerLayer?.dispose(), this.controls?.removeEventListener("change", this.invalidateFrame), this.controls?.dispose(), this.toolbar?.dispose(), this.dataGrid?.dispose(), this.trendPanel?.dispose(), this.helpManual?.dispose(), this.searchBar?.dispose(), this.watchlistStrip?.dispose(), this.hoverTooltip && this.hoverTooltip.parentNode && (this.hoverTooltip.parentNode.removeChild(this.hoverTooltip), this.hoverTooltip = null), document.querySelectorAll(".lil-gui-tooltip").forEach((t) => {
      t.remove();
    }), this.globe?.geometry.dispose(), this.globe?.material?.dispose(), this.atmosphere?.geometry.dispose(), this.atmosphere?.material?.dispose(), this.stars?.geometry.dispose(), this.stars?.material?.dispose();
    const e = this.material?.uniforms.uDataTexture.value;
    e && e !== this.dataTexture && e.dispose(), this.dataTexture?.dispose(), this.scene?.clear();
    try {
      this.renderer?.dispose(), this.renderer?.forceContextLoss(), this.renderer?.getContext()?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch (t) {
      console.warn("Error forcing context loss:", t);
    }
    this.renderer?.domElement && this.container?.contains(this.renderer.domElement) && this.container.removeChild(this.renderer.domElement), this.renderer = null, this.scene = null, this.camera = null;
  }
  addTooltip(e, t) {
    setTimeout(() => {
      const i = e.domElement;
      if (!i) return;
      const r = i.closest(".lil-controller") || i.closest(".controller");
      if (!r) return;
      const n = r.querySelector(".lil-name") || r.querySelector(".name");
      if (!n || n.querySelector(".gralobe-help-icon")) return;
      const o = document.createElement("div");
      Object.assign(o.style, {
        display: "inline-flex",
        marginLeft: "auto",
        // Push to right if flex
        paddingLeft: "8px",
        cursor: "help",
        pointerEvents: "auto"
      });
      const s = document.createElement("div");
      s.className = "gralobe-help-icon", s.innerText = "?", Object.assign(s.style, {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "10px",
        height: "10px",
        borderRadius: "50%",
        background: v.highlight,
        border: `1px solid ${v.line}`,
        color: v.text,
        fontSize: "8px",
        fontWeight: "bold",
        transition: "all 0.2s ease"
      }), s.onmouseenter = () => {
        s.style.background = v.accent, s.style.color = v.ink;
      }, s.onmouseleave = () => {
        s.style.background = v.highlight, s.style.color = v.text;
      }, o.appendChild(s), n.appendChild(o);
      const l = (h) => {
        const c = document.getElementById("gralobe-active-tooltip");
        c && c.remove();
        const d = document.createElement("div");
        d.id = "gralobe-active-tooltip", d.innerHTML = t, Object.assign(d.style, {
          position: "fixed",
          background: v.surface,
          color: v.text,
          padding: "10px 14px",
          borderRadius: "6px",
          fontSize: "12px",
          lineHeight: "1.5",
          maxWidth: "250px",
          zIndex: "99",
          border: `1px solid ${v.line}`,
          boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
          pointerEvents: "none",
          fontFamily: Y,
          backdropFilter: "blur(8px)",
          // Initial Position
          left: h.clientX + 15 + "px",
          top: h.clientY + 15 + "px"
        }), document.body.appendChild(d);
        const u = (m) => {
          d.style.left = m.clientX + 15 + "px", d.style.top = m.clientY + 15 + "px";
        }, f = () => {
          d.remove(), window.removeEventListener("mousemove", u), o.removeEventListener("mouseleave", f);
        };
        window.addEventListener("mousemove", u), o.addEventListener("mouseleave", f);
      };
      o.addEventListener("mouseenter", l);
    }, 500);
  }
  getStatisticMetadata(e) {
    if (st[e]) {
      const i = st[e], r = ci.find((s) => s.id === e), n = {};
      let o;
      return r && (Ce.forEach((s) => {
        const l = r.accessor(s);
        l != null && (n[s.id] = l);
      }), r.previousAccessor && (o = {}, Ce.forEach((s) => {
        const l = r.previousAccessor?.(s);
        l != null && (o[s.id] = l);
      }))), {
        definition: i,
        values: n,
        previousValues: o
      };
    }
    const t = ci.find((i) => i.id === e);
    if (t) {
      const i = {};
      Ce.forEach((n) => {
        const o = t.accessor(n);
        o != null && (i[n.id] = o);
      });
      let r;
      return t.previousAccessor && (r = {}, Ce.forEach((n) => {
        const o = t.previousAccessor?.(n);
        o != null && (r[n.id] = o);
      })), {
        definition: {
          id: t.id,
          name: t.name,
          unit: t.unit,
          description: t.description,
          colorScale: t.colorScale,
          domain: t.domain,
          format: t.format
        },
        values: i,
        previousValues: r
      };
    }
    return null;
  }
}
export {
  st as BUILT_IN_STATISTICS,
  Xa as GlobeViz,
  Ce as WORLD_STATISTICS,
  Et as createFormatter,
  Wa as formatValue,
  jr as normalizeCountryValues,
  nr as toNumericCode
};
//# sourceMappingURL=gralobe.js.map

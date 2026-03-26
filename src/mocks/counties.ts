export interface County {
  name: string;
  subCounties: string[];
}

export const counties: County[] = [
  {
    name: 'Nairobi',
    subCounties: ['Westlands', 'Dagoretti North', 'Dagoretti South', 'Langata', 'Kibra', 'Roysambu', 'Kasarani', 'Ruaraka', 'Embakasi South', 'Embakasi North', 'Embakasi Central', 'Embakasi East', 'Embakasi West', 'Makadara', 'Kamukunji', 'Starehe', 'Mathare'],
  },
  {
    name: 'Kiambu',
    subCounties: ['Gatundu South', 'Gatundu North', 'Juja', 'Thika Town', 'Ruiru', 'Githunguri', 'Kiambu', 'Kiambaa', 'Kabete', 'Kikuyu', 'Limuru', 'Lari'],
  },
  {
    name: 'Nakuru',
    subCounties: ['Nakuru Town East', 'Nakuru Town West', 'Naivasha', 'Gilgil', 'Subukia', 'Rongai', 'Bahati', 'Molo', 'Njoro', 'Kuresoi South', 'Kuresoi North'],
  },
  {
    name: 'Uasin Gishu',
    subCounties: ['Soy', 'Turbo', 'Moiben', 'Ainabkoi', 'Kapseret', 'Kesses'],
  },
  {
    name: 'Meru',
    subCounties: ['Imenti North', 'Imenti South', 'Imenti Central', 'Tigania West', 'Tigania East', 'Igembe South', 'Igembe Central', 'Igembe North', 'Buuri'],
  },
  {
    name: 'Machakos',
    subCounties: ['Machakos Town', 'Mavoko', 'Kathiani', 'Matungulu', 'Kangundo', 'Masinga', 'Yatta', 'Mwala'],
  },
  {
    name: 'Kisumu',
    subCounties: ['Kisumu East', 'Kisumu West', 'Kisumu Central', 'Seme', 'Nyando', 'Muhoroni', 'Nyakach'],
  },
  {
    name: 'Muranga',
    subCounties: ['Kangema', 'Mathioya', 'Kiharu', 'Kigumo', 'Maragwa', 'Kandara', 'Gatanga'],
  },
  {
    name: 'Nyeri',
    subCounties: ['Tetu', 'Kieni', 'Mathira', 'Othaya', 'Mukurweini', 'Nyeri Town', 'Kieni East', 'Kieni West'],
  },
  {
    name: 'Kakamega',
    subCounties: ['Lugari', 'Likuyani', 'Malava', 'Lurambi', 'Navakholo', 'Mumias West', 'Mumias East', 'Matungu', 'Butere', 'Khwisero', 'Shinyalu', 'Ikolomani'],
  },
  {
    name: 'Kisii',
    subCounties: ['Bonchari', 'South Mugirango', 'Bomachoge Borabu', 'Bobasi', 'Bomachoge Chache', 'Nyaribari Masaba', 'Nyaribari Chache', 'Kitutu Chache North', 'Kitutu Chache South'],
  },
  {
    name: 'Mombasa',
    subCounties: [],
  },
  {
    name: 'Bomet',
    subCounties: ['Sotik', 'Chepalungu', 'Konoin', 'Bomet Central', 'Bomet East'],
  },
  {
    name: 'Bungoma',
    subCounties: ['Mt Elgon', 'Sirisia', 'Kabuchai', 'Bumula', 'Kanduyi', 'Webuye East', 'Webuye West', 'Kimilili', 'Tongaren'],
  },
  {
    name: 'Busia',
    subCounties: ['Teso North', 'Teso South', 'Nambale', 'Matayos', 'Butula', 'Funyula', 'Budalangi'],
  },
  {
    name: 'Elgeyo Marakwet',
    subCounties: ['Keiyo North', 'Keiyo South', 'Marakwet East', 'Marakwet West'],
  },
  {
    name: 'Embu',
    subCounties: ['Manyatta', 'Runyenjes', 'Mbeere South', 'Mbeere North'],
  },
  {
    name: 'Garissa',
    subCounties: ['Garissa Township', 'Balambala', 'Lagdera', 'Dadaab', 'Fafi', 'Ijara'],
  },
  {
    name: 'Homa Bay',
    subCounties: ['Kasipul', 'Kabondo Kasipul', 'Karachuonyo', 'Rangwe', 'Homa Bay Town', 'Ndhiwa', 'Suba North', 'Suba South'],
  },
  {
    name: 'Isiolo',
    subCounties: ['Isiolo North', 'Isiolo South', 'Merti', 'Garbatulla'],
  },
  {
    name: 'Kajiado',
    subCounties: ['Kajiado North', 'Kajiado Central', 'Kajiado East', 'Kajiado West', 'Kajiado South'],
  },
  {
    name: 'Kericho',
    subCounties: ['Ainamoi', 'Belgut', 'Kipkelion East', 'Kipkelion West', 'Soin/Sigowet', 'Bureti'],
  },
  {
    name: 'Kirinyaga',
    subCounties: ['Mwea East', 'Mwea West', 'Gichugu', 'Ndia', 'Kirinyaga Central'],
  },
  {
    name: 'Kitui',
    subCounties: ['Mwingi North', 'Mwingi West', 'Mwingi Central', 'Kitui West', 'Kitui Rural', 'Kitui Central', 'Kitui East', 'Kitui South'],
  },
  {
    name: 'Laikipia',
    subCounties: ['Laikipia West', 'Laikipia East', 'Laikipia North'],
  },
  {
    name: 'Makueni',
    subCounties: ['Mbooni', 'Kilome', 'Kaiti', 'Makueni', 'Kibwezi West', 'Kibwezi East'],
  },
  {
    name: 'Mandera',
    subCounties: ['Mandera West', 'Banissa', 'Mandera North', 'Mandera South', 'Mandera East', 'Lafey'],
  },
  {
    name: 'Marsabit',
    subCounties: ['Moyale', 'North Horr', 'Saku', 'Laisamis'],
  },
  {
    name: 'Migori',
    subCounties: ['Rongo', 'Awendo', 'Suna East', 'Suna West', 'Uriri', 'Nyatike', 'Kuria West', 'Kuria East'],
  },
  {
    name: 'Nandi',
    subCounties: ['Tinderet', 'Aldai', 'Nandi Hills', 'Chesumei', 'Emgwen', 'Mosop'],
  },
  {
    name: 'Narok',
    subCounties: ['Kilgoris', 'Emurua Dikirr', 'Narok North', 'Narok East', 'Narok South', 'Narok West'],
  },
  {
    name: 'Nyamira',
    subCounties: ['Masaba North', 'Borabu', 'West Mugirango', 'North Mugirango', 'Kitutu Masaba'],
  },
  {
    name: 'Nyandarua',
    subCounties: ['Kinangop', 'Kipipiri', 'Ol Kalou', 'Ol Joro Orok', 'Ndaragwa'],
  },
  {
    name: 'Samburu',
    subCounties: ['Samburu West', 'Samburu North', 'Samburu East'],
  },
  {
    name: 'Siaya',
    subCounties: ['Gem', 'Ugenya', 'Ugunja', 'Alego Usonga', 'Bondo', 'Rarieda'],
  },
  {
    name: 'Tharaka Nithi',
    subCounties: ['Maara', 'Chuka/Igambang\'ombe', 'Tharaka North', 'Tharaka South'],
  },
  {
    name: 'Trans Nzoia',
    subCounties: ['Kwanza', 'Endebess', 'Saboti', 'Kiminini', 'Cherangany'],
  },
  {
    name: 'Turkana',
    subCounties: ['Turkana North', 'Turkana West', 'Turkana Central', 'Loima', 'Turkana South', 'Turkana East'],
  },
  {
    name: 'Vihiga',
    subCounties: ['Vihiga', 'Sabatia', 'Hamisi', 'Luanda', 'Emuhaya'],
  },
  {
    name: 'Wajir',
    subCounties: ['Wajir North', 'Wajir East', 'Tarbaj', 'Wajir West', 'Eldas', 'Wajir South'],
  },
  {
    name: 'West Pokot',
    subCounties: ['West Pokot', 'North Pokot', 'Pokot South', 'Kacheliba'],
  },
];

// Filter out coastal counties
const coastalCounties = ['Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita Taveta'];
export const availableCounties = counties.filter(c => !coastalCounties.includes(c.name));

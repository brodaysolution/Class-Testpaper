// Data kelas. Tukar harga, tarikh atau jadual di sini sahaja.
// asal/harga: RM. tamat: tarikh akhir promosi (YYYY-MM-DD); lepas tarikh ini harga promosi disembunyikan sendiri.
// url: laluan produk di shop.testpaper.com.my; kosong = butang pergi ke WhatsApp.
const KOD = 'DIGI002'; // kod untuk pelanggan yang datang tanpa kod agent
const SENARAI_AGENT = 'https://go.testpaper.com.my/data/agents.json';
const WA = '601154026184'; // Cikgu Amirul: hal teknikal, dan semua soalan bila tiada agent
const SHOP = 'https://shop.testpaper.com.my/activity/';

const KELAS = {
  'tahun-4': { nama: 'Tahun 4', kelas: [
    { kod: 'AL3595', tajuk: 'Kelas Cemerlang MPT4', fokus: 'Persediaan pentaksiran MPT4', asal: 900, harga: 320, unit: 'pakej tahunan', tamat: '2027-01-14', nota: '100 pendaftar terawal, sah hingga 14 Jan 2027',
      url: 'AL3595/details/pre-launch-langganan-kelas-cemerlang-mpt4-2027',
      info: [['Tempoh', 'Jan – Sep 2027 (9 bulan)'], ['Masa', '8:30 – 9:30 malam, Zoom'], ['Subjek', 'BM, BI, Matematik, Sains, Sejarah'], ['Januari', '10 kelas + 4 exam']],
      dapat: ['5 cikgu, seorang untuk setiap subjek', 'Bahan pembelajaran setiap kelas', 'Rakaman kelas sehingga 31 Dis 2027'],
      jadual: [['1 Jum', 'Matematik'], ['2 Sab', 'Sains'], ['5 Sel', 'Bahasa Melayu'], ['6 Rab', 'Bahasa Inggeris'], ['7 Kha', 'Sejarah'], ['13 Rab', 'Matematik'], ['16 Sab', 'Sains'], ['19 Sel', 'Bahasa Melayu'], ['20 Rab', 'Bahasa Inggeris'], ['21 Kha', 'Sejarah'], ['25 Isn', 'Exam Sains'], ['27 Rab', 'Exam Matematik'], ['30 Sab', 'Exam Bahasa Melayu', '8:00 – 9:00 pagi'], ['30 Sab', 'Exam Bahasa Inggeris', '9:30 – 10:30 pagi']], masa: '8:30 – 9:30 malam' },
    { kod: 'AL3600', tajuk: 'AIP Academic Phase Tahun 4', fokus: 'Asas awal ke sekolah idaman', harga: 295, unit: 'Fasa 1: Foundation',
      url: 'AL3600/details/langganan-aip-academic-phase-tahun-4-2027-edisi-1',
      info: [['Tempoh', '23 Dis 2026 – 13 Feb 2027'], ['Masa', 'Jumaat 7:45 – 9:45 malam, Sabtu 10:00 pagi – 12:00 tengah hari'], ['Jumlah', '56 jam (38 jam live di Zoom)'], ['Cikgu', 'Cikgu Mazlina']],
      dapat: ['8 modul: IQ, sahsiah, akademik dan pengetahuan am', '17 jam latihan portal, termasuk 5 jam KAFA', 'Rakaman Zoom, modul dan latihan PDF'] } ] },
  'tahun-5': { nama: 'Tahun 5', kelas: [
    { kod: 'AL3596', tajuk: 'Kelas Cemerlang UASA Tahun 5', fokus: 'Persediaan peperiksaan UASA', asal: 900, harga: 320, unit: 'pakej tahunan', tamat: '2027-01-14', nota: '100 pendaftar terawal, sah hingga 14 Jan 2027',
      url: 'AL3596/details/pre-launch-langganan-kelas-cemerlang-uasa-tahun-5-2027',
      info: [['Tempoh', 'Jan – Sep 2027 (9 bulan)'], ['Masa', '8:30 – 9:30 malam, Zoom'], ['Subjek', 'BM, BI, Matematik, Sains, Sejarah'], ['Januari', '10 kelas + 4 exam']],
      dapat: ['5 cikgu, seorang untuk setiap subjek', 'Bahan pembelajaran setiap kelas', 'Rakaman kelas sehingga 31 Dis 2027'],
      jadual: [['8 Jum', 'Matematik'], ['9 Sab', 'Sains'], ['12 Sel', 'Bahasa Inggeris'], ['13 Rab', 'Bahasa Melayu'], ['14 Kha', 'Sejarah'], ['15 Jum', 'Matematik'], ['22 Jum', 'Exam Matematik'], ['23 Sab', 'Sains'], ['26 Sel', 'Bahasa Inggeris'], ['27 Rab', 'Bahasa Melayu'], ['28 Kha', 'Sejarah'], ['30 Sab', 'Exam Sains', '11:00 pagi – 12:00 tengah hari'], ['31 Ahd', 'Exam Bahasa Melayu', '8:00 – 9:00 pagi'], ['31 Ahd', 'Exam Bahasa Inggeris', '9:30 – 10:30 pagi']], masa: '8:30 – 9:30 malam' },
    { kod: 'AL3601', tajuk: 'AIP Academic Phase Tahun 5', fokus: 'Asas UKPC dan sekolah idaman', harga: 315, unit: 'Fasa 1: Foundation', url: '',
      info: [['Tempoh', '23 Dis 2026 – 13 Feb 2027'], ['Masa', 'Khamis 7:45 – 9:45 malam, Sabtu 7:45 – 9:45 pagi'], ['Jumlah', '59 jam (38 jam live di Zoom)'], ['Cikgu', 'Cikgu Mazlina']],
      dapat: ['8 modul: IQ, sahsiah, akademik dan pengetahuan am', '20 jam latihan portal, termasuk 7 jam UPKK', 'Simulasi ujian dan grup WhatsApp waris'] } ] },
  'tahun-6': { nama: 'Tahun 6', kelas: [
    { kod: 'AL3594', tajuk: 'Kelas Fast-Track PKSK', fokus: 'Persediaan masuk SBP, MRSM dan SMKA', asal: 790, harga: 440, unit: 'pakej tahunan', tamat: '2027-01-14', nota: '100 pendaftar terawal, sah hingga 14 Jan 2027',
      url: 'AL3594/details/pre-launch-pakej-langganan-kelas-fast-track-pksk-tahun-6-2027',
      info: [['Tempoh', 'Jan – Sep 2027 (9 bulan)'], ['Masa', '8:30 – 9:30 malam, Zoom'], ['Setiap bulan', '7 sesi kelas'], ['Cikgu', 'Cikgu Nurul']],
      dapat: ['BM, BI, Sains, Matematik, IQ, Pengetahuan Am dan Artikulasi Penulisan', 'Latihan online pra PKSK, soalan perangkap dan KBAT', 'Group support bersama Cikgu Nurul', 'Rakaman kelas dan nota ringkas'],
      jadual: [['1 Jum', 'PKSK'], ['2 Sab', 'PKSK'], ['3 Ahd', 'PKSK'], ['8 Jum', 'PKSK'], ['9 Sab', 'PKSK'], ['10 Ahd', 'PKSK'], ['15 Jum', 'PKSK'], ['17 Ahd', 'Simulasi PKSK Online']], masa: '8:30 – 9:30 malam' },
    { kod: 'AL3602', tajuk: 'AIP Academic Phase Tahun 6', fokus: 'Asas menyeluruh untuk PKSK dan UKKM', harga: 335, unit: 'Fasa 1: Foundation',
      url: 'AL3602/details/langganan-aip-academic-phase-tahun-6-2027-edisi-1',
      info: [['Tempoh', '21 Dis 2026 – 2 Feb 2027'], ['Masa', 'Ahad, Isnin dan Selasa, slot pagi (8:00 – 10:00) atau malam (7:45 – 9:45) ikut jadual'], ['Jumlah', '50 jam (38 jam live di Zoom)'], ['Cikgu', 'Cikgu Mazlina']],
      dapat: ['8 modul: IQ, sahsiah, akademik dan pengetahuan am', '8 jam simulasi Kognitif, Psikometrik dan PKSK', 'Rakaman setiap kelas, modul dan latihan PDF'] } ] },
  'tingkatan-1': { nama: 'Tingkatan 1', kelas: [
    { kod: 'AL3597', tajuk: 'Kelas Intelek UASA Tingkatan 1', fokus: 'Persediaan awal UASA', asal: 60, harga: 48, unit: 'edisi Januari', tamat: '2027-01-11', nota: 'Promosi hingga 11 Jan 2027',
      url: 'AL3597/details/langganan-kelas-cemerlang-uasa-tingkatan-1-2027',
      info: [['Tempoh', '2 – 21 Januari 2027'], ['Masa', '8:00 – 9:00 malam, Zoom'], ['Subjek', 'Bahasa Melayu, Bahasa Inggeris'], ['Cikgu', 'Cikgu Hafiza, Cikgu Adylla']],
      dapat: ['4 sesi kelas live', 'Bahan pembelajaran setiap kelas', 'Rakaman kelas sehingga 31 Dis 2027'],
      jadual: [['2 Sab', 'Bahasa Inggeris'], ['7 Kha', 'Bahasa Melayu'], ['16 Sab', 'Bahasa Inggeris'], ['21 Kha', 'Bahasa Melayu']], masa: '8:00 – 9:00 malam' } ] },
  'tingkatan-2': { nama: 'Tingkatan 2', kelas: [
    { kod: 'AL3598', tajuk: 'Kelas Intelek UASA Tingkatan 2', fokus: 'Persediaan awal UASA', asal: 60, harga: 48, unit: 'edisi Januari', tamat: '2027-01-11', nota: 'Promosi hingga 11 Jan 2027',
      url: 'AL3598/details/langganan-kelas-intelek-uasa-tingkatan-2-2027',
      info: [['Tempoh', '6 – 21 Januari 2027'], ['Masa', '8:00 – 9:00 malam, Zoom'], ['Subjek', 'Bahasa Melayu, Bahasa Inggeris'], ['Cikgu', 'Cikgu Hafiza, Cikgu Adylla']],
      dapat: ['4 sesi kelas live', 'Bahan pembelajaran setiap kelas', 'Rakaman kelas sehingga 31 Dis 2027'],
      jadual: [['6 Rab', 'Bahasa Melayu'], ['7 Kha', 'Bahasa Inggeris'], ['20 Rab', 'Bahasa Melayu'], ['21 Kha', 'Bahasa Inggeris']], masa: '8:00 – 9:00 malam' } ] },
  'tingkatan-3': { nama: 'Tingkatan 3', kelas: [
    { kod: 'AL3599', tajuk: 'Kelas Cemerlang MPTg3', fokus: 'Persediaan pentaksiran MPTg3', asal: 60, harga: 48, unit: 'edisi Januari', tamat: '2027-01-11', nota: 'Promosi hingga 11 Jan 2027',
      url: 'AL3599/details/langganan-kelas-cemerlang-mptg3-2027',
      info: [['Tempoh', '4 – 19 Januari 2027'], ['Masa', '8:00 – 9:00 malam, Zoom'], ['Subjek', 'Bahasa Melayu, Bahasa Inggeris'], ['Cikgu', 'Cikgu Hafiza, Cikgu Adylla']],
      dapat: ['4 sesi kelas live', 'Bahan pembelajaran setiap kelas', 'Rakaman kelas sehingga 31 Dis 2027'],
      jadual: [['4 Isn', 'Bahasa Inggeris'], ['5 Sel', 'Bahasa Melayu'], ['18 Isn', 'Bahasa Inggeris'], ['19 Sel', 'Bahasa Melayu']], masa: '8:00 – 9:00 malam' } ] },
};

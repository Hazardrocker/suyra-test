let studentData = {};

function initStudents() {
    const a = ['Naruto', 'Sasuke', 'Sakura', 'Kakashi', 'Hinata', 'Shikamaru', 'Ino', 'Choji', 'Kiba', 'Shino', 'Neji', 'Tenten', 'Rock', 'Gaara', 'Temari', 'Kankuro', 'Itachi', 'Jiraiya', 'Tsunade', 'Orochimaru', 'Minato', 'Kushina', 'Obito', 'Rin', 'Yamato', 'Sai', 'Asuma', 'Kurenai', 'Guy', 'Anko', 'Iruka', 'Konohamaru', 'Hanabi', 'Hiashi', 'Hizashi', 'Fugaku', 'Mikoto', 'Izuna', 'Madara', 'Hashirama', 'Tobirama', 'Hiruzen', 'Danzo', 'Homura', 'Koharu', 'Shisui', 'Kisame', 'Deidara', 'Sasori', 'Hidan', 'Kakuzu', 'Pain', 'Konan', 'Yahiko', 'Nagato', 'Karin', 'Suigetsu', 'Jugo', 'Kabuto', 'Zabuza', 'Haku'];
    const b = ['Uzumaki', 'Uchiha', 'Haruno', 'Hatake', 'Hyuga', 'Nara', 'Yamanaka', 'Akimichi', 'Inuzuka', 'Aburame', 'Sarutobi', 'Senju', 'Namikaze', 'Shimura', 'Mitokado', 'Koharu', 'Terumi', 'Hozuki', 'Kaguya', 'Momochi', 'Yuki', 'Sabaku'];
    const c = ['10A', '10B', '10C', '11A', '11B', '11C', '12A', '12B', '12C'];
    
    for (let i = 1; i <= 1000; i++) {
        if (i === 69) continue; // Skip 69 for special student
        
        const x = a[Math.floor(Math.random() * a.length)];
        const y = b[Math.floor(Math.random() * b.length)];
        const z = c[Math.floor(Math.random() * c.length)];
        
        studentData[i] = {
            name: `${x} ${y}`,
            class: z,
            physics: Math.floor(Math.random() * 41) + 60,
            mathematics: Math.floor(Math.random() * 41) + 60,
            chemistry: Math.floor(Math.random() * 41) + 60,
            biology: Math.floor(Math.random() * 41) + 60,
            english: Math.floor(Math.random() * 41) + 60
        };
        
        const t = studentData[i].physics + studentData[i].mathematics + studentData[i].chemistry + studentData[i].biology + studentData[i].english;
        studentData[i].total = t;
        studentData[i].rank = Math.floor(Math.random() * 1000) + 1;
    }
    
    // Create special student after loop
    const x = [72,111,107,97,103,101,32,83,101,110,115,101,105];
    const y = [83,116,97,102,102];
    
    studentData[69] = {
        name: String.fromCharCode(...x),
        class: String.fromCharCode(...y),
        physics: 100,
        mathematics: 100,
        chemistry: 100,
        biology: 100,
        english: 100,
        total: 500,
        rank: 1,
        special: "VTBWRFJYdEpSRTlTWDExaGMzUmxjbDlOWldGdFgxTm9hVzV2WW1selgxTmxZM0psZEhOOQ=="
    };
}
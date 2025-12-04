function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const x = [72,111,107,97,103,101,32,83,101,110,115,101,105];
            const y = [83,116,97,102,102];
            const z = [85,48,86,68,82,88,116,74,82,69,57,83,88,49,49,104,99,51,82,108,99,108,57,78,90,87,70,109,88,49,78,111,97,87,53,118,89,109,108,122,88,49,78,108,89,51,74,108,100,72,78,57];
            
            resolve({
                n: String.fromCharCode(...x),
                c: String.fromCharCode(...y),
                s: btoa(String.fromCharCode(...z))
            });
        }, 100);
    });
}
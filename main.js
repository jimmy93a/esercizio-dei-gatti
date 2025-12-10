let gatti = 100;
let filagatti = 5;

let filetot = gatti / filagatti;
let gattifuori = gatti % filagatti;
let filaincompleta = filagatti - gattifuori;


console.log(filetot);
console.log(gattifuori);
console.log(filaincompleta);


console.log(`Ci sono ${filetot} file di gatti e ne mancano ${gattifuori} per una nuova fila con un avanzo di ${filaincompleta}`);




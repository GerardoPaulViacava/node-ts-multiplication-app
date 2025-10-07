
import { yarg } from "./config/plugins/args.plugin"; 
import { ServerApp } from "./presentation/server-app";

//console.log(process.argv);
//console.log(yarg);
(async() => {
    await main();
    //console.log('Fin del programa');
})
(); // funcion anonima autoinvocada

async function main () {
//    console.log ( yarg );
    const {b:base, l:limit, s:showTable, n:fileName, d:fileDestination } = yarg;

    ServerApp.run({ base, limit, showTable, fileDestination, fileName });
}
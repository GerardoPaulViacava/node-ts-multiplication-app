//casos de uso o reglas de negocio
export interface CreateTableUseCase {
    execute: ( options: CreateTableOptions ) => string;
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
}

export class CreateTable {
constructor (
/**
 * DI- Dependency Injection
 */
){}

execute ({base, limit=10}: CreateTableOptions){
    let outputMessage = '';
    for ( let multiplicando = 1; multiplicando <= limit; multiplicando++ ) {
    outputMessage += `${base} x ${multiplicando}  = ${base * multiplicando}\n`;
}
return outputMessage;
}

}